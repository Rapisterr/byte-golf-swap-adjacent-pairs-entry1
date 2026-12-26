import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const files = readdirSync("/input");
const input = readFileSync("/input/" + files[0], "utf8");
const output = input.replace(/([^\n])([^\n])/gu, "$2$1");
writeFileSync("/output/" + files[0].replace(".in", ".out"), output);
