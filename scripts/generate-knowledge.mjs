import { readFile, writeFile } from "node:fs/promises";
import site from "../src/_data/site.js";

const output = new URL("../portfolio-knowledge.json", import.meta.url);
const cv = await readFile(new URL("../portfolio-cv.md", import.meta.url), "utf8");
const content = `${JSON.stringify({ website: site, cv }, null, 2)}\n`;
await writeFile(output, content, "utf8");
