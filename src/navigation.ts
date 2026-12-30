import { CATEGORIES } from './data/categories';
import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

const categoryLinks = CATEGORIES.map(({ title, slug }) => ({ text: title, href: getPermalink(slug, 'category') }));

export const headerData = {
  links: [...categoryLinks, { text: 'Blogi', href: getBlogPermalink() }],
};

export const footerData = {
  links: [
    { title: 'Teemad', links: categoryLinks.slice(0, 3) },
    { title: 'Veel teemasid', links: categoryLinks.slice(3) },
    {
      title: 'Reisifookus',
      links: [
        { text: 'Blogi', href: getBlogPermalink() },
        { text: 'Meist', href: getPermalink('/meist') },
        { text: 'Partnerlingid', href: getPermalink('/partnerlingid') },
        { text: 'Privaatsus', href: getPermalink('/privaatsus') },
      ],
    },
    {
      title: 'Samast perest',
      links: [
        { text: 'Rahafookus', href: 'https://rahafookus.ee' },
        { text: 'Digifookus', href: 'https://digifookus.ee' },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [{ ariaLabel: 'RSS-voog', icon: 'tabler:rss', href: getAsset('/rss.xml') }],
  footNote: `© ${new Date().getFullYear()} Red Hornet OÜ. Leht sisaldab partnerlinke, mis on märgitud sõnaga „Reklaam“.`,
};
