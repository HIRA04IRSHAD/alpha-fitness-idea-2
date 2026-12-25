import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'galleryPhoto',
  title: 'Gym photo',
  type: 'document',
  description: 'The row of photos under the floor plan. Three look best.',
  fields: [
    defineField({name: 'image', title: 'Photo', type: 'image', options: {hotspot: true}, validation: (r) => r.required()}),
    defineField({name: 'caption', title: 'Caption', type: 'string', description: 'For example Two full sets of dumbbells, up to 50 kg'}),
    defineField({name: 'alt', title: 'Photo description', type: 'string', description: 'What the photo shows, for people who can not see it'}),
    defineField({name: 'order', title: 'Order on the page', type: 'number', initialValue: 1}),
  ],
  orderings: [{title: 'Order on the page', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'caption', media: 'image'}},
})
