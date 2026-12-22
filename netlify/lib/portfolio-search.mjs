import site from "../../src/_data/site.js";
import { workEligibility } from "./assistant-facts.mjs";

const OMIT = new Set(["image", "detailImage", "photos", "gallery", "alt", "imageAlt", "portraitAlt", "href", "verify", "id", "category"]);
const ELIGIBILITY_TITLE = "Citizenship, nationality, work permit, visa, sponsorship, work authorization, right to work, Staatsangehörigkeit, Arbeitserlaubnis";
const STOP = new Set("a an and are as at be can do does for from has have he his how i in is it know knows me of on or tell that the this to was what when where which who with you about amogh kashyap der die das ein eine einer und ist sind wie was wer wo von im in mit für über er seine seinen hat haben kennt mir mich kann".split(" "));
const GROUPS = [
  ["overview", "background", "experience", "erfahrung", "werdegang"],
  ["ai", "ki", "artificial", "intelligence"],
  ["leadership", "lead", "led", "leading", "führung", "fuhrung", "team", "teams", "geleitet"],
  ["certification", "certifications", "certified", "zertifizierung", "zertifizierungen"],
  ["hobbies", "hobby", "interests", "freizeit", "hobbys", "sports", "sport"],
  ["education", "study", "studied", "studies", "studiert", "studieren", "ausbildung"],
  ["languages", "sprachen", "spricht", "sprechen"],
  ["achievements", "awards", "award", "auszeichnungen", "auszeichnung"],
  ["publication", "publications", "published", "paper", "papers", "article", "articles", "doi", "dois", "publikation", "publikationen", "veröffentlichung", "veröffentlichungen", "veroeffentlichung", "veroeffentlichungen"],
  ["impact", "value", "measurable", "business", "erfolg", "geschäftswert"],
  ["speaking", "talks", "speaker", "vorträge", "vortrag", "sprecher"],
  ["database", "databases", "datenbank", "datenbanken"],
  ["vw", "volkswagen"],
  ["citizen", "citizenship", "nationality", "nationalität", "staatsangehörigkeit", "staatsangehoerigkeit", "staatsbürger", "staatsbuerger", "visa", "visum", "sponsorship", "sponsor", "permit", "permits", "arbeitserlaubnis", "arbeitsgenehmigung"],
];

function text(value, lang) {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map((v) => text(v, lang)).filter(Boolean).join("\n");
  if (!value || typeof value !== "object") return "";
  if ("en" in value && "de" in value) return text(value[lang], lang);
  return Object.entries(value).filter(([key]) => !OMIT.has(key))
    .map(([key, v]) => `${key}: ${text(v, lang)}`).join("\n");
}

function tokens(value) {
  return value.toLocaleLowerCase().normalize("NFKC").match(/[\p{L}\p{N}+#]+/gu)?.filter((word) => !STOP.has(word)) ?? [];
}

const documents = [];
function add(title, value) {
  const en = text(value, "en");
  const de = text(value, "de");
  // Split long stories on paragraph boundaries, keeping their section title.
  let chunk = "";
  const chunks = [];
  for (const paragraph of en.split("\n")) {
    if (chunk.length + paragraph.length > 1500 && chunk) {
      chunks.push(chunk);
      chunk = "";
    }
    chunk += `${paragraph}\n`;
  }
  if (chunk) chunks.push(chunk);
  for (const body of chunks) {
    const terms = tokens(`${title}\n${body}\n${de}`);
    documents.push({ title, body: body.trim(), terms });
  }
}

add("Overview: current work, experience, background, career, beruflicher Werdegang", { currentRole: site.hero.eyebrow, description: site.meta.description, introduction: site.hero.lede });
add(ELIGIBILITY_TITLE, workEligibility);
site.about.paragraphs.en.forEach((paragraph, i) => add("About: architecture, AI delivery", { en: paragraph, de: site.about.paragraphs.de[i] }));
site.experience.items.forEach((job) => add(`Career: ${job.org}`, job));
site.projects.items.forEach((project) => add(`Project: ${text(project.title, "en")}`, project));
site.expertise.areas.forEach((area) => add(`Expertise: ${text(area.title, "en")}`, area));
site.expertise.skills.forEach((group) => add(`Skills: ${text(group.group, "en")}`, group));
add("Public speaking: India@75, consulate, Frankfurt", site.speaking.featured);
site.speaking.talks.forEach((talk) => add(`Speaking: ${text(talk.title, "en")}`, talk));
for (const key of ["education", "achievements", "certifications", "publications", "languages"]) {
  add(key, site.credentials[key]);
}
add("Hobbies, interests, life outside work, Freizeit", { intro: site.life.intro, caption: site.life.feature.caption });
site.testimonials.items.forEach((item) => add(`Testimonial: ${item.name}`, item));

const averageLength = documents.reduce((sum, doc) => sum + doc.terms.length, 0) / documents.length;
const employmentHistory = `Employment history, most recent first:\n${site.experience.items
  .map((job) => `${job.org}: ${text(job.role, "en")} (${text(job.dates, "en")})`)
  .join("\n")}`;

function overallExperienceQuestion(question) {
  return /\bhow (?:many years|much) (?:of )?(?:professional |work |engineering )?experience\b/i.test(question)
    || /\b(?:wie viele|wie viel|wieviel)\b.*\b(?:berufserfahrung|arbeitserfahrung|erfahrung)\b/i.test(question);
}

function correctionQuestion(question) {
  return /\b(?:you said|you mentioned|you wrote|du hast|sie haben)\b.*\b(?:earlier|before|zuvor|vorher|gesagt|erwähnt)\b/i.test(question);
}

export function retrievePortfolio(messages) {
  const users = messages.filter((message) => message.role === "user");
  const latest = users.at(-1)?.text ?? "";
  const topic = correctionQuestion(latest) ? users.findLast(({ text }) => !correctionQuestion(text))?.text : latest;
  if (overallExperienceQuestion(topic ?? "")) {
    const overview = documents.find((doc) => doc.title.startsWith("Overview:"));
    return [`${overview.title}\n${overview.body}`, employmentHistory];
  }
  const query = new Set(tokens(latest));
  const shortFollowUp = query.size < 3 && users.length > 1;
  const employmentQuestion = /\b(?:jobs?|employment|employer|career|work history|stelle|stellen|arbeitgeber|werdegang)\b/i.test(latest)
    || (/\b(?:last|previous|current|latest|now|currently|before|previously|letzte|letzter|letzten|aktuelle|aktueller|derzeit|jetzt|vorher|zuvor)\b/i.test(latest)
      && /\b(?:role|position|work|worked|works|rolle|arbeit|arbeitet|arbeitete|gearbeitet|tätigkeit)\b/i.test(latest));
  // Short follow-ups need the previous user's subject, never model-generated facts.
  if (!employmentQuestion && shortFollowUp) {
    tokens(users.at(-2).text).forEach((term) => query.add(term));
  }
  if (/\b(what does|who is|wer ist|was macht)\b/i.test(latest)) query.add("overview");
  for (const group of GROUPS) {
    if (group.some((term) => query.has(term))) group.forEach((term) => query.add(term));
  }

  const isLeadershipQuestion = ["leadership", "lead", "led", "leading", "führung", "fuhrung", "geleitet"]
    .some((term) => query.has(term));
  const subject = `${latest} ${shortFollowUp ? users.at(-2).text : ""}`.toLocaleLowerCase();
  const eligibilityQuestion = /\b(?:citizen|citizenship|nationality|visa|visum|permit|permits|sponsorship|sponsor|work authorization|work authorisation|right to work|eligible to work|arbeitserlaubnis|arbeitsgenehmigung|staatsangehörigkeit|staatsangehoerigkeit|staatsbürger|staatsbuerger)\b/i.test(subject)
    || /\b(?:is he|is amogh)\s+(?:a\s+)?german\b/i.test(subject)
    || (/\b(?:work|arbeiten|arbeitet)\b/i.test(subject) && /\b(?:germany|deutschland|eu|european union)\b/i.test(subject));
  const specifiedEmployer = site.experience.items.find((job) =>
    subject.includes(job.org.toLocaleLowerCase()) ||
    (job.org === "Volkswagen AG" && /\b(?:vw|volkswagen)\b/i.test(subject)));
  const leadershipCareer = isLeadershipQuestion && !/\b(?:dbt|scb)\b/i.test(subject)
    ? documents.find((doc) => doc.title === `Career: ${(specifiedEmployer ?? site.experience.items[0]).org}`)
    : undefined;
  const followUpEmployer = shortFollowUp && /\b(?:vw|volkswagen)\b/i.test(latest)
    ? documents.find((doc) => doc.title === "Career: Volkswagen AG")
    : undefined;
  const selectedCareer = leadershipCareer ?? followUpEmployer;

  const ranked = documents.filter((doc) => doc.title !== ELIGIBILITY_TITLE || eligibilityQuestion).map((doc) => {
    let score = 0;
    for (const term of query) {
      const frequency = doc.terms.filter((word) => word === term).length;
      if (!frequency) continue;
      const count = documents.filter((candidate) => candidate.terms.includes(term)).length;
      const idf = Math.log(1 + (documents.length - count + 0.5) / (count + 0.5));
      score += idf * frequency * 2.2 / (frequency + 1.2 * (0.25 + 0.75 * doc.terms.length / averageLength));
    }
    return { doc, score };
  }).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score);

  const selected = employmentQuestion ? [employmentHistory] : [];
  let length = employmentQuestion ? employmentHistory.length : 0;
  if (selectedCareer) {
    const excerpt = `${selectedCareer.title}\n${selectedCareer.body}`;
    if (length + excerpt.length <= 5000) {
      selected.push(excerpt);
      length += excerpt.length;
    }
  }
  for (const { doc } of ranked) {
    if (doc === selectedCareer) continue;
    const excerpt = `${doc.title}\n${doc.body}`;
    if (length + excerpt.length > 5000) continue;
    selected.push(excerpt);
    length += excerpt.length;
    if (selected.length === 3) break;
  }
  return selected;
}
