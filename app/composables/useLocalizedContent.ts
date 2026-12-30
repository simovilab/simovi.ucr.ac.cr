import type { PageCollections } from '@nuxt/content'

type PostKind = 'news' | 'blog'

const defaultLocale = 'es'

function collectionFor<K extends 'pages' | PostKind | 'press'>(kind: K, locale: string) {
  return `${kind}_${locale}` as `${K}_es` & keyof PageCollections
}

function useSeo(page: Ref<{ title?: string, description?: string, seo?: { title?: string, description?: string } } | null | undefined>) {
  const title = computed(() => page.value?.seo?.title || page.value?.title)
  const description = computed(() => page.value?.seo?.description || page.value?.description)

  useSeoMeta({
    title,
    ogTitle: title,
    description,
    ogDescription: description
  })
}

/** Fetches a single page (e.g. `/research`) for the current locale, falling back to Spanish. */
export function useLocalizedPage(path: string) {
  const { locale } = useI18n()

  const result = useAsyncData(() => `page-${path}-${locale.value}`, async () => {
    const content = await queryCollection(collectionFor('pages', locale.value)).path(path).first()
    if (!content && locale.value !== defaultLocale) {
      return await queryCollection(collectionFor('pages', defaultLocale)).path(path).first()
    }
    return content
  })

  useSeo(result.data)

  return result
}

/** Lists news articles or blog posts for the current locale, newest first. */
export function useLocalizedPosts(kind: PostKind, limit?: number) {
  const { locale } = useI18n()

  return useAsyncData(() => `${kind}-list-${locale.value}-${limit ?? 'all'}`, () => {
    const query = queryCollection(collectionFor(kind, locale.value)).order('date', 'DESC')
    return limit ? query.limit(limit).all() : query.all()
  })
}

/** Lists external press coverage for the current locale, newest first. */
export function useLocalizedPress() {
  const { locale } = useI18n()

  return useAsyncData(() => `press-list-${locale.value}`, () =>
    queryCollection(collectionFor('press', locale.value)).order('date', 'DESC').all()
  )
}

/** Fetches the news article or blog post matching the `slug` route param, plus its neighbours. */
export function useLocalizedPost(kind: PostKind) {
  const route = useRoute()
  const { locale } = useI18n()
  const path = computed(() => `/${kind}/${route.params.slug}`)

  const post = useAsyncData(() => `${kind}-${route.params.slug}-${locale.value}`, () =>
    queryCollection(collectionFor(kind, locale.value)).path(path.value).first()
  )

  const surround = useAsyncData(() => `${kind}-${route.params.slug}-${locale.value}-surround`, () =>
    queryCollectionItemSurroundings(collectionFor(kind, locale.value), path.value, {
      fields: ['description']
    }).order('date', 'DESC')
  )

  useSeo(post.data)
  useSeoMeta({
    ogImage: () => post.data.value?.image?.src,
    twitterImage: () => post.data.value?.image?.src
  })

  return { post, surround }
}

/** Resolves content links: `page` is a localized route name, `to` a literal URL. */
export function useContentLinks() {
  const localePath = useLocalePath()
  const { locale } = useI18n()

  function resolve<T extends { page?: string, to?: string }>(link: T) {
    const { page, ...rest } = link
    return { ...rest, to: page ? localePath(page) : rest.to }
  }

  function postPath(kind: PostKind, contentPath: string) {
    return localePath({ name: `${kind}-slug`, params: { slug: contentPath.split('/').pop() } })
  }

  function formatDate(date: string | Date) {
    return new Date(date).toLocaleDateString(locale.value, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })
  }

  return { resolve, postPath, formatDate }
}
