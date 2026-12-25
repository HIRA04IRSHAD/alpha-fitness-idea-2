import {defineField, defineType} from 'sanity'

const rupees = (name, title) =>
  defineField({name, title, type: 'number', description: 'In rupees, digits only', validation: (r) => r.required().min(0)})
const percent = (name, title) =>
  defineField({name, title, type: 'number', validation: (r) => r.min(0).max(90)})

export default defineType({
  name: 'prices',
  title: 'Prices and offer',
  type: 'document',
  fields: [
    defineField({
      name: 'tiers',
      title: 'Membership plans',
      type: 'array',
      description: 'In order, cheapest first. The plan quiz suggests the first plan for strength, the second for fat loss and the last for training and eating right.',
      of: [
        {
          type: 'object',
          name: 'tier',
          fields: [
            defineField({name: 'name', title: 'Plan name', type: 'string', description: 'For example Silver', validation: (r) => r.required()}),
            defineField({name: 'includes', title: 'What it opens', type: 'string', description: 'For example Strength floor and cardio'}),
            rupees('month1', '1 month'),
            rupees('month3', '3 months'),
            rupees('month6', '6 months'),
            rupees('month12', '12 months'),
          ],
          preview: {select: {title: 'name', subtitle: 'includes'}},
        },
      ],
      validation: (r) => r.min(1),
    }),
    defineField({name: 'pt4', title: 'Personal training, 4 weeks', type: 'number', description: 'In rupees'}),
    defineField({name: 'pt12', title: 'Personal training, 12 weeks', type: 'number', description: 'In rupees'}),
    defineField({name: 'extras', title: 'Lines under the price list', type: 'array', of: [{type: 'string'}], description: 'For example You can freeze your plan when you need a break'}),
    defineField({
      name: 'offer',
      title: 'Offer',
      type: 'object',
      description: 'Leave the last day empty for no offer. The offer hides itself after its last day.',
      fields: [
        defineField({name: 'name', title: 'Offer name', type: 'string', description: 'For example New Year offer'}),
        defineField({name: 'until', title: 'Last day', type: 'date'}),
        percent('off3', '% off 3 months'),
        percent('off6', '% off 6 months'),
        percent('off12', '% off 12 months'),
        defineField({name: 'extraWeeks', title: 'Extra weeks on 12 weeks of personal training', type: 'number'}),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Prices and offer'})},
})
