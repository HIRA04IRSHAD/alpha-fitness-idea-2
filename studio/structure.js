export const singletonTypes = new Set(['siteSettings', 'prices', 'hours', 'trainer', 'contact'])

const single = (S, type, title) =>
  S.listItem().title(title).id(type).child(S.document().schemaType(type).documentId(type).title(title))

export const structure = (S) =>
  S.list()
    .title('Content')
    .items([
      single(S, 'siteSettings', 'Home page and reviews heading'),
      S.documentTypeListItem('program').title('Programs'),
      single(S, 'prices', 'Prices and offer'),
      single(S, 'hours', 'Opening hours'),
      single(S, 'trainer', 'Trainer and team'),
      S.documentTypeListItem('galleryPhoto').title('Gym photos'),
      S.documentTypeListItem('review').title('Google reviews'),
      S.documentTypeListItem('result').title('Member results'),
      single(S, 'contact', 'Contact'),
      S.documentTypeListItem('faq').title('FAQ for the helper'),
    ])
