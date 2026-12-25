import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'contact',
  title: 'Contact',
  type: 'document',
  fields: [
    defineField({name: 'address', title: 'Full address', type: 'string'}),
    defineField({name: 'shortAddress', title: 'Short address, for the footer', type: 'string', description: 'For example S Tower, Pilibhit City Center, Pilibhit'}),
    defineField({name: 'mapsUrl', title: 'Google Maps link', type: 'url', validation: (r) => r.uri({scheme: ['https']})}),
    defineField({
      name: 'phones',
      title: 'Phone numbers',
      type: 'array',
      of: [{type: 'object', name: 'phone', fields: [
        {name: 'number', title: 'Number', type: 'string', description: '10 digits, for example 91190 90679'},
        {name: 'whatsapp', title: 'Also on WhatsApp', type: 'boolean', initialValue: true},
      ], preview: {select: {title: 'number'}}}],
    }),
    defineField({name: 'whatsapp', title: 'Main WhatsApp number', type: 'string', description: 'Booking requests go here. 10 digits, for example 91190 90679'}),
    defineField({name: 'instagram', title: 'Instagram handle', type: 'string', description: 'Without the @'}),
    defineField({name: 'facebookUrl', title: 'Facebook page link', type: 'url', validation: (r) => r.uri({scheme: ['https']})}),
    defineField({name: 'email', title: 'Email', type: 'string'}),
  ],
  preview: {prepare: () => ({title: 'Contact'})},
})
