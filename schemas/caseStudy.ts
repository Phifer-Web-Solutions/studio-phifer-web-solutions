import { defineType, defineField } from 'sanity';
import { HiRocketLaunch } from 'react-icons/hi2';

export default defineType({
  name: 'caseStudy',
  title: 'Projects',
  type: 'document',
  icon: HiRocketLaunch,
  fields: [
    defineField({
      name: 'title',
      title: 'Project title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Project logo',
      description: 'Shown as the icon in the project list',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'category',
      title: 'Project category',
      type: 'string',
    }),
    defineField({
      name: 'clientStatus',
      title: 'Client status',
      description: 'Past clients move to the end of the portfolio, get a "Past project" label, and never show a website link.',
      type: 'string',
      options: {
        list: [
          { title: 'Current client', value: 'current' },
          { title: 'Past client', value: 'past' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'current',
    }),
    defineField({
      name: 'websiteUrl',
      title: 'Website',
      description: 'Shown as "Visit site" on the project page for current clients. Ask the client before adding it.',
      type: 'url',
      validation: (Rule) => Rule.uri({ scheme: ['https', 'http'] }),
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      description: 'Featured projects appear first in the grid',
      type: 'boolean',
    }),
    defineField({
      name: 'description',
      title: 'Short project description',
      type: 'text',
    }),
    defineField({
      name: 'image',
      title: 'Project cover image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'imageAlt',
      title: 'Cover image alt text',
      description: 'Describe the image for screen readers (e.g. "Screenshot of church website homepage")',
      type: 'string',
    }),
    defineField({
      name: 'body',
      title: 'Full project write-up (portable text)',
      type: 'array',
      of: [{ type: 'block' }],
    }),
  ],
  preview: {
    select: { title: 'title', category: 'category', logo: 'logo', clientStatus: 'clientStatus' },
    prepare({ title, category, logo, clientStatus }) {
      return {
        title: title || 'Untitled',
        subtitle: [clientStatus === 'past' ? 'Past client' : null, category].filter(Boolean).join(' · ') || undefined,
        media: logo || HiRocketLaunch,
      };
    },
  },
});
