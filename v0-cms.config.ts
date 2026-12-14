import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    weeks: defineCollection({
      label: 'Course weeks',
      schema: z.object({
        week: z.number().int().min(1).max(4),
        title: z.string().min(1),
        subtitle: z.string(),
        status: z.enum(['draft', 'published']).default('published'),
        publishAt: fields.datetime().optional(),
        activityMode: z.enum(['case-study', 'debate']).default('case-study'),
      }),
    }),
  },
})
