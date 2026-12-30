import { getCanonical, getPermalink } from '~/utils/permalinks';

/**
 * Post authors. `slug` is the id of the author's section on the about page
 * (src/pages/meist.mdx), which bylines link to. Posts without an `author` in
 * their frontmatter get the default set in src/content.config.ts.
 */
const AUTHORS = [{ name: 'Sergei Ivanov', slug: 'sergei-ivanov', jobTitle: 'SEO-spetsialist' }];

const findAuthor = (name?: string) => AUTHORS.find((author) => author.name === name);

/** Link to the author's section on the about page, if the author has one. */
export const getAuthorUrl = (name?: string): string | undefined => {
  const author = findAuthor(name);
  return author && `${getPermalink('/meist')}#${author.slug}`;
};

/** Schema.org Person; the shared `@id` ties posts to the about page. */
export const getAuthorSchema = (name: string) => {
  const author = findAuthor(name);
  if (!author) return { '@type': 'Person', name };
  const url = String(getCanonical(getAuthorUrl(name)));
  return {
    '@type': 'Person',
    '@id': url,
    name,
    url,
    jobTitle: author.jobTitle,
    worksFor: { '@type': 'Organization', name: 'Red Hornet OÜ', url: 'https://hornet.ee' },
  };
};
