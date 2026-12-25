import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'review',
  title: 'Google review',
  type: 'document',
  description: 'A short summary of a real Google review, in your own words.',
  fields: [
    defineField({name: 'name', title: 'Reviewer name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'summary', title: 'What they said, in short', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'order', title: 'Order on the page', type: 'number', initialValue: 1}),
  ],
  orderings: [{title: 'Order on the page', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'summary'}},
})
