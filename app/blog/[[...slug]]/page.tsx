import { permanentRedirect } from 'next/navigation'

export default async function LegacyBlogRedirect({
  params,
}: {
  params: Promise<{ slug?: string[] }>
}) {
  const { slug = [] } = await params
  const destination = slug.length ? `/case-studies/${slug.join('/')}` : '/case-studies'

  permanentRedirect(destination)
}
