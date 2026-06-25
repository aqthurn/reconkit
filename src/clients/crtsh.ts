import { z } from "zod";

const CrtShEntry = z.object({
  common_name: z.string(),
  name_value: z.string(),
  not_before: z.string(),
  not_after: z.string(),
});
const CrtShResponse = z.array(CrtShEntry);

export async function fetchSubdomains(domain: string): Promise<string[]> {
  const url = `https://crt.sh/?q=${encodeURIComponent("%." + domain)}&output=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`crt.sh respondeu ${res.status}`);

  const parsed = CrtShResponse.safeParse(await res.json());
  if (!parsed.success) {
    throw new Error(`Formato inesperado do crt.sh: ${parsed.error.message}`);
  }

  const subs = new Set<string>();
  for (const entry of parsed.data) {
    for (const name of entry.name_value.split("\n")) {
      subs.add(name.trim().toLowerCase());
    }
  }
  return [...subs].sort();
}
