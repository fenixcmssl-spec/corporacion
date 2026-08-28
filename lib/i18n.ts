const dictionaries = {
  es: () => import('../dictionaries/es.json').then((module) => module.default),
  en: () => import('../dictionaries/en.json').then((module) => module.default),
  it: () => import('../dictionaries/it.json').then((module) => module.default),
  fr: () => import('../dictionaries/fr.json').then((module) => module.default),
  de: () => import('../dictionaries/de.json').then((module) => module.default),
  pt: () => import('../dictionaries/pt.json').then((module) => module.default),
};

export const getDictionary = async (locale: string) => {
  const dict = dictionaries[locale as keyof typeof dictionaries];
  return dict ? dict() : dictionaries.es();
};
