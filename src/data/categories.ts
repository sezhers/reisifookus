/**
 * Blog categories. This list drives the header menu, the footer, the home page
 * cards and the `/kategooria/…` pages, and post frontmatter must use one of the
 * titles below. `slug` must match what `cleanSlug(title)` produces.
 */
export const CATEGORIES = [
  {
    title: 'Sihtkohad',
    slug: 'sihtkohad',
    icon: 'tabler:map-2',
    description: 'Linnad, rannad ja maad: mida vaadata, millal minna ja kus peatuda.',
  },
  {
    title: 'Eestis',
    slug: 'eestis',
    icon: 'tabler:trees',
    description: 'Puhkus kodumaal: saared, spaad, matkarajad ja nädalalõpu ideed.',
  },
  {
    title: 'Majutus',
    slug: 'majutus',
    icon: 'tabler:bed',
    description: 'Hotellid, korterid ja külalistemajad ning kuidas nende seast valida.',
  },
  {
    title: 'Lennud',
    slug: 'lennud',
    icon: 'tabler:plane',
    description: 'Lennupiletid, pagas, ümberistumised ja kõik, mis jääb kodu ja sihtkoha vahele.',
  },
  {
    title: 'Perereisid',
    slug: 'perereisid',
    icon: 'tabler:beach',
    description: 'Reisimine lastega: sobivad sihtkohad, majutus ja päevaplaan.',
  },
  {
    title: 'Reisinipid',
    slug: 'reisinipid',
    icon: 'tabler:backpack',
    description: 'Pakkimine, eelarve, kindlustus ja dokumendid lihtsas keeles.',
  },
] as const;

export type CategoryTitle = (typeof CATEGORIES)[number]['title'];

export const CATEGORY_TITLES = CATEGORIES.map(({ title }) => title) as [CategoryTitle, ...CategoryTitle[]];
