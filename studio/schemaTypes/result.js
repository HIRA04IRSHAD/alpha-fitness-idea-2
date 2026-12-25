import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'result',
  title: 'Member result',
  type: 'document',
  description: 'A before and after, shared with the member\'s permission. Blur faces if they asked.',
  fields: [
    defineField({name: 'title', title: 'Headline', type: 'string', description: 'For example 12 kg lighter in 5 months', validation: (r) => r.required()}),
    defineField({name: 'text', title: 'Short line', type: 'string', description: 'For example Personal training with Harsh.'}),
    defineField({name: 'before', title: 'Before photo', type: 'image', validation: (r) => r.required()}),
    defineField({name: 'beforeKg', title: 'Before weight', type: 'string', description: 'For example 107 kg'}),
    defineField({name: 'after', title: 'After photo', type: 'image', validation: (r) => r.required()}),
    defineField({name: 'afterKg', title: 'After weight', type: 'string', description: 'For example 95 kg'}),
    defineField({name: 'postUrl', title: 'Instagram post link', type: 'url', validation: (r) => r.uri({scheme: ['https']})}),
    defineField({name: 'order', title: 'Order on the page', type: 'number', initialValue: 1}),
  ],
  orderings: [{title: 'Order on the page', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'title', subtitle: 'text', media: 'after'}},
})
