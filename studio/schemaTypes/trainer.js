import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'trainer',
  title: 'Trainer and team',
  type: 'document',
  fieldsets: [{name: 'team', title: 'The team'}],
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string', initialValue: 'Harsh Tomar'}),
    defineField({name: 'role', title: 'Role', type: 'string', description: 'For example Owner and coach at Alpha Fitness'}),
    defineField({name: 'highlight', title: 'Big line', type: 'string', description: 'One result or fact, shown large'}),
    defineField({
      name: 'facts',
      title: 'Facts',
      type: 'array',
      of: [{type: 'object', name: 'fact', fields: [{name: 'label', title: 'Label', type: 'string'}, {name: 'value', title: 'Text', type: 'string'}], preview: {select: {title: 'label', subtitle: 'value'}}}],
    }),
    defineField({name: 'photo', title: 'Photo', type: 'image', options: {hotspot: true}}),
    defineField({name: 'photoCaption', title: 'Photo caption', type: 'string'}),
    defineField({name: 'photoAlt', title: 'Photo description', type: 'string', description: 'What the photo shows, for people who can not see it'}),
    defineField({name: 'team', title: 'Team text', type: 'array', of: [{type: 'string'}], fieldset: 'team', description: 'One line per paragraph'}),
    defineField({name: 'teamPhoto', title: 'Team photo', type: 'image', options: {hotspot: true}, fieldset: 'team'}),
    defineField({name: 'teamPhotoAlt', title: 'Team photo description', type: 'string', fieldset: 'team'}),
  ],
  preview: {select: {title: 'name', subtitle: 'role', media: 'photo'}},
})
