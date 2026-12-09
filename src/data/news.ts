export interface NewsItem {
  date: string;
  lead: string;
  highlight?: string;
  tail?: string;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    date: 'Nov 2026',
    lead: 'Joined ',
    highlight: 'Onepoint',
    tail: ' in Paris as an AI Engineer.',
  },
  {
    date: 'Sep 2026',
    lead: "Graduated with a Master's degree in Computer Science (Data & AI) from ",
    highlight: 'ECE Paris',
    tail: '.',
  },
  {
    date: 'Aug 2026',
    lead: 'Completed my AI Solutions Architect internship at ',
    highlight: 'Onepoint',
    tail: ' on an agentic GraphRAG system for legacy code documentation.',
  },
  {
    date: 'Aug 2025',
    lead: 'Wrapped up my Data Scientist internship at ',
    highlight: 'Pyl.Tech',
    tail: ' building automated cloud security analytics for Google Workspace.',
  },
];
