const THINGS_FILES = "https://tomimoreno.github.io/things";
const THINGS_SITE = "https://things.tomimoreno.com";

// The list lives in the TomiMoreno/things repo, next to the projects.
export async function getThings(locale) {
  const response = await fetch(`${THINGS_FILES}/things.json`);
  if (!response.ok) {
    throw new Error(`things.json answered ${response.status}`);
  }
  const things = await response.json();
  return things.map(({ id, title, type, date, path, url, cover, code, description }) => ({
    id,
    title,
    type,
    year: date.slice(0, 4),
    href: url ?? `${THINGS_SITE}/${path}`,
    cover: `${THINGS_FILES}/${cover}`,
    code: code ?? null,
    description: description[locale],
  }));
}
