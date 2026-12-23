/** For indexable pages with an equivalent route in both translated catalogs. */
export function coreAlternates(path: string) {
  const suffix = path === "/" ? "" : path;
  return {
    canonical: path,
    languages: { en: path, de: "/de" + suffix, it: "/it" + suffix, "x-default": path },
  };
}
