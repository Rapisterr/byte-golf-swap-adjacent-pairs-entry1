import { readFileSync, readdirSync, writeFileSync } from "fs";

const fileName = readdirSync("/input")[0];
const text = readFileSync(`/input/${fileName}`, "utf-8");
const swapped = text.replace(/([^\n])([^\n])/gu, "$2$1");
writeFileSync(`/output/${fileName.replace(".in", ".out")}`, swapped);
