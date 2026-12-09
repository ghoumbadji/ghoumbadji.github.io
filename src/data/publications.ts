export interface PublicationMock {
  title: string;
  authors: string;
  venue: string;
  status: string;
}

export const PUBLICATION_MOCKS: PublicationMock[] = [
  {
    title: '[Placeholder] Upcoming Research Paper or Technical Preprint',
    authors: 'Georges Houmbadji, Co-authors',
    venue: 'Target Conference / arXiv (TBD)',
    status: 'Mock entry',
  },
];
