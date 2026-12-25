import {defineArrayMember, defineField, defineType} from 'sanity'

export default defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  description:
    'Questions the Ask us helper on the website can answer. It already knows fees, timings, the trainer and the rest of the page, so add what the page does not say, like parking or lockers.',
  fields: [
    defineField({
      name: 'question',
      title: 'Question',
      type: 'string',
      description: 'As a member would ask it, for example: Is there parking?',
      validation: (r) => r.required().max(80),
    }),
    defineField({
      name: 'keywords',
      title: 'Words people might type',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {layout: 'tags'},
      description:
        'One word or short phrase each, English or Hinglish, for example: parking, bike, gaadi, scooty. Add * at the end to match the start of a word: park* matches parking and parked. Leave empty to use the words of the question.',
    }),
    defineField({
      name: 'answer',
      title: 'Answer',
      type: 'text',
      rows: 4,
      description: 'Plain text. Leave an empty line to start a new paragraph.',
      validation: (r) => r.required().max(600),
    }),
    defineField({
      name: 'quick',
      title: 'Show as a quick question button',
      type: 'boolean',
      description: 'The helper shows up to 3 of these buttons, in the order below.',
      initialValue: false,
    }),
    defineField({name: 'order', title: 'Order', type: 'number', initialValue: 1}),
  ],
  orderings: [{title: 'Order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'question', subtitle: 'answer'}},
})
