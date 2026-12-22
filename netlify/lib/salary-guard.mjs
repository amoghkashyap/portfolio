const SALARY_TERMS = /(?<![\p{L}\p{N}])(?:salar(?:y|ies|ied)|wages?|pay(?:check|cheque|roll|packet|grade|scale|s)?|paid|compensat(?:ion|ed|e)|remuneration|income|earn(?:ing|ings|ed|s)?|gehalt[\p{L}]*|lohn[\p{L}]*|einkommen[\p{L}]*|vergut(?:ung|et)[\p{L}]*|verdien[\p{L}]*|entgelt[\p{L}]*|bezahlung|besoldung)(?![\p{L}\p{N}])/u;
const INDIRECT_SALARY = /\b(?:how much (?:does|did|would|will|can|is) (?:he|she|they|amogh) (?:make|get|receive|take home)|what (?:does|did|would) (?:he|she|they|amogh) (?:make|take home)|wie viel (?:bekommt|erhalt|kriegt) (?:er|sie|amogh))\b/u;
const SALARY_AMOUNT = /\b(?:he|she|they|amogh|er|sie)\s+(?:makes?|receives?|gets?|nimmt|bekommt|erhalt)\s+(?:about\s+|approximately\s+|rund\s+|etwa\s+)?(?:[$€£]\s*)?\d/u;
const FOLLOW_UP = /^(?:and |what about |how about |what is |what's |how much is |was ist |wie viel |und )?(?:that|this|it|his|hers|the amount|the range|now|das|es|sein|ihm|die hohe|der betrag|jetzt)[\s?.!]*$/u;

function normalize(text) {
  return text.toLowerCase().normalize("NFKD").replace(/\p{M}|\p{Cf}/gu, "");
}

export function mentionsSalary(text) {
  const normalized = normalize(text).replace(/\bearned\s+(?:(?:his|her|their|a|an)\s+)?(?:master(?:['’]s)?|bachelor(?:['’]s)?|doctorate)\b/gu, (phrase) => phrase.replace("earned", "obtained"));
  return SALARY_TERMS.test(normalized) || INDIRECT_SALARY.test(normalized) || SALARY_AMOUNT.test(normalized);
}

export function salaryQuestion(messages) {
  const users = messages.filter((message) => message.role === "user");
  const latest = users.at(-1).text;
  return mentionsSalary(latest) ||
    (users.length > 1 && mentionsSalary(users.at(-2).text) && FOLLOW_UP.test(normalize(latest).trim()));
}

export function removeSalaryHistory(messages) {
  return messages.filter((message, index) => {
    if (index === messages.length - 1) return true;
    if (mentionsSalary(message.text)) return false;
    return !(message.role === "assistant" && index > 0 && mentionsSalary(messages[index - 1].text));
  });
}
