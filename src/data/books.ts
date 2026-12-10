export interface Book {
  title: string;
  author: string;
  isbn: string;
  status: 'Reading' | 'Read' | 'Queue';
  cover?: string; // Optional cover image URL
  note: string;
  essaySlug?: string; // Will link to /writing/<slug> in Step 4
}

export const books: Book[] = [
  {
    title: 'Half of a Yellow Sun',
    author: 'Chimamanda Ngozi Adichie',
    isbn: '9781400095209',
    status: 'Reading',
    note: 'How idealism, class, and love fracture under the weight of the Biafran War.',
  },
  {
    title: 'Why Nations Fail',
    author: 'Daron Acemoglu & James A. Robinson',
    isbn: '9780307719225',
    status: 'Reading',
    note: 'Why inclusive vs. extractive institutions matter more than geography.',
    essaySlug: 'why-nations-fail',
  },
  {
    title: 'From Third World to First',
    author: 'Lee Kuan Yew',
    isbn: '9780060197766',
    status: 'Reading',
    note: 'Pragmatic state-building, anti-corruption, and turning a resource-poor port into a global hub.',
  },
  {
    title: 'How Asia Works',
    author: 'Joe Studwell',
    isbn: '9780802119599',
    status: 'Reading',
    note: 'Why land reform, export-disciplined manufacturing, and state-directed credit separate East Asian winners from the rest.',
  },
  {
    title: 'How Europe Underdeveloped Africa',
    author: 'Walter Rodney',
    isbn: '9781788731188',
    status: 'Reading',
    note: 'How colonial trade structures actively engineered African underdevelopment rather than simply leaving it behind.',
  },
  {
    title: 'More Money Than God',
    author: 'Sebastian Mallaby',
    isbn: '9781408809754',
    status: 'Reading',
    note: 'The evolution of hedge funds, macro bets, and financial crises from Alfred Winslow Jones to 2008.',
  },
  {
    title: 'Dictatorland',
    author: 'Paul Kenyon',
    isbn: '9781784972141',
    cover: '/covers/dictatorland.jpg',
    status: 'Read',
    note: 'Greedy men with greedier pockets.',
  },
];