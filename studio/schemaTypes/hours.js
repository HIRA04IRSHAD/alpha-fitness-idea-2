import {defineField, defineType} from 'sanity'

const time = (name, title, initialValue) =>
  defineField({
    name,
    title,
    type: 'string',
    initialValue,
    description: '24-hour clock, for example 17:30',
    validation: (r) => r.required().regex(/^([01]?\d|2[0-3]):[0-5]\d$/, {name: 'time like 17:30'}),
  })

export default defineType({
  name: 'hours',
  title: 'Opening hours',
  type: 'document',
  description: 'Monday to Saturday. The site shows Open now or Closed now from these times, on Pilibhit time.',
  fields: [
    time('morningOpen', 'Morning opens', '6:00'),
    time('morningClose', 'Morning closes', '11:00'),
    time('eveningOpen', 'Evening opens', '17:30'),
    time('eveningClose', 'Evening closes', '22:00'),
    defineField({name: 'note', title: 'Note under the hours', type: 'string', initialValue: 'On festival days, call before you come'}),
  ],
  preview: {prepare: () => ({title: 'Opening hours'})},
})
