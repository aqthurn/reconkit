import { fetchSubdomains } from "./clients/crtsh.js";

const domain = process.argv[2] ?? "aqthurn.dev";

console.log(`Buscando subdominios de ${domain}...\n`);
const subs = await fetchSubdomains(domain);
console.log(subs.join("\n"));
console.log(`\n${subs.length} subdominios encontrados.`);
