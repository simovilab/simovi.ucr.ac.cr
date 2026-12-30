import { defineCollection, z } from '@nuxt/content'

const locales = ['es', 'en', 'pt'] as const

const variantEnum = z.enum(['solid', 'outline', 'subtle', 'soft', 'ghost', 'link'])
const colorEnum = z.enum(['primary', 'secondary', 'neutral', 'error', 'warning', 'success', 'info'])
const sizeEnum = z.enum(['xs', 'sm', 'md', 'lg', 'xl'])

const imageSchema = z.object({
  src: z.string().nonempty().editor({ input: 'media' }),
  alt: z.string().optional()
})

// `page` is a route name resolved with localePath (e.g. `research`); `to` is a literal URL
const linkSchema = z.object({
  label: z.string().nonempty(),
  page: z.string().optional(),
  to: z.string().optional(),
  icon: z.string().optional().editor({ input: 'icon' }),
  trailingIcon: z.string().optional().editor({ input: 'icon' }),
  size: sizeEnum.optional(),
  target: z.string().optional(),
  color: colorEnum.optional(),
  variant: variantEnum.optional()
})

const featureSchema = z.object({
  title: z.string().nonempty(),
  description: z.string().optional(),
  icon: z.string().optional().editor({ input: 'icon' })
})

const cardSchema = z.object({
  title: z.string().nonempty(),
  description: z.string().optional(),
  icon: z.string().optional().editor({ input: 'icon' }),
  page: z.string().optional(),
  to: z.string().optional(),
  target: z.string().optional(),
  badges: z.array(z.string()).optional()
})

const memberSchema = z.object({
  name: z.string().nonempty(),
  role: z.string().nonempty(),
  description: z.string().optional(),
  avatar: imageSchema.optional(),
  links: z.array(linkSchema).optional()
})

const sectionSchema = z.object({
  id: z.string().optional(),
  headline: z.string().optional(),
  title: z.string().nonempty(),
  description: z.string().optional(),
  features: z.array(featureSchema).optional(),
  cards: z.array(cardSchema).optional(),
  members: z.array(memberSchema).optional(),
  links: z.array(linkSchema).optional()
})

const pageSchema = z.object({
  hero: z.object({
    headline: z.string().optional(),
    links: z.array(linkSchema).optional()
  }).optional(),
  sections: z.array(sectionSchema).optional(),
  latest: z.object({
    title: z.string().nonempty(),
    description: z.string().optional(),
    links: z.array(linkSchema).optional()
  }).optional(),
  cta: z.object({
    title: z.string().nonempty(),
    description: z.string().optional(),
    links: z.array(linkSchema).optional()
  }).optional()
})

const postSchema = z.object({
  image: imageSchema.optional(),
  authors: z.array(z.object({
    name: z.string().nonempty(),
    to: z.string().optional(),
    avatar: imageSchema.optional()
  })).optional(),
  date: z.date(),
  badge: z.object({ label: z.string().nonempty() }).optional()
})

// External coverage: each item links out to the original article
const pressSchema = z.object({
  image: imageSchema.optional(),
  date: z.date(),
  source: z.string().nonempty(),
  url: z.string().url()
})

function localized(name: string, include: string, prefix: string, schema: z.ZodObject) {
  return Object.fromEntries(locales.map(locale => [
    `${name}_${locale}`,
    defineCollection({
      type: 'page',
      source: { include: `${locale}/${include}`, prefix },
      schema
    })
  ]))
}

// Each locale has its own collections: pages_{locale}, news_{locale}, blog_{locale}, press_{locale}
export const collections = {
  ...localized('pages', '*.{md,yml}', '/', pageSchema),
  ...localized('news', '7.news/*.md', '/news', postSchema),
  ...localized('blog', '8.blog/*.md', '/blog', postSchema),
  ...localized('press', '11.press/*.md', '/press', pressSchema)
}
