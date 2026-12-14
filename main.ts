import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const { MAKEFUN_INPUT_DIR: input = '/input', MAKEFUN_OUTPUT_DIR: output = '/output' } = process.env;
const [value] = readdirSync(input);
writeFileSync(output + '/' + value.slice(0, -2) + 'out', readFileSync(input + '/' + value, 'utf8').split('\n').slice(1).map((line) => line.replace(/(.)\1*/g, (file, result) => file.length + result)).join('\n'));