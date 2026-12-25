import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Home page and reviews heading',
  type: 'document',
  fieldsets: [{name: 'reviews', title: 'Reviews section'}],
  fields: [
    defineField({name: 'headlineTop', title: 'Headline, first line', type: 'string', initialValue: 'Get strong'}),
    defineField({name: 'headlineBottom', title: 'Headline, second line', type: 'string', initialValue: 'in Pilibhit'}),
    defineField({name: 'lead', title: 'Line under the headline', type: 'string', initialValue: 'Strength, cardio and personal training at Alpha Fitness by Harsh Tomar'}),
    defineField({name: 'reviewsHeadline', title: 'Big quote', type: 'string', fieldset: 'reviews', description: 'Shown in quote marks, for example Best gym in Pilibhit'}),
    defineField({name: 'reviewsLead', title: 'Line under the quote', type: 'string', fieldset: 'reviews', description: 'Who said it and the Google score'}),
    defineField({name: 'googleRating', title: 'Google rating link text', type: 'string', fieldset: 'reviews', description: 'For example 4.8 on Google from 64 reviews'}),
  ],
  preview: {prepare: () => ({title: 'Home page and reviews heading'})},
})
