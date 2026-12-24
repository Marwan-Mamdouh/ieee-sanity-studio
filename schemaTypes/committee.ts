import {defineField, defineType} from 'sanity'

export const committee = defineType({
  name: 'committee',
  title: 'Committee',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Committee Name',
      type: 'string',
      validation: (Rule) => Rule.required().max(55),
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'number',
      description:
        'Calendar year this committee belongs to. Committees repeat each year as separate documents.',
      initialValue: () => new Date().getFullYear(),
      validation: (Rule) => Rule.required().integer().min(2010).max(2100),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description:
        'Existing 2026 documents keep their old slug; new documents get name-year (e.g. ai-2027).',
      options: {
        source: (doc: Record<string, unknown>) => {
          const name = typeof doc.name === 'string' ? doc.name : ''
          const year = typeof doc.year === 'number' ? doc.year : undefined
          return year ? `${name} ${year}` : name
        },
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'type',
      title: 'Committee Type',
      type: 'string',
      options: {
        list: [
          {title: 'Technical', value: 'technical'},
          {title: 'Operation', value: 'operation'},
          {title: 'Branding', value: 'branding'},
        ],
        layout: 'dropdown',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(255),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'year',
    },
  },
  orderings: [
    {
      title: 'Year, Desc',
      name: 'yearDesc',
      by: [
        {field: 'year', direction: 'desc'},
        {field: 'name', direction: 'asc'},
      ],
    },
    {
      title: 'Name, Asc',
      name: 'nameAsc',
      by: [{field: 'name', direction: 'asc'}],
    },
  ],
})
