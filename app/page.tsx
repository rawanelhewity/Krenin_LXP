import KreninApp from '@/components/krenin-app'
import { cms } from '@/lib/cms'

export default async function Page() {
  const entries = await cms.getEntries('weeks')
  const weeks = entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.week - b.data.week)
    .map((entry) => ({
      slug: entry.slug,
      week: entry.data.week,
      title: entry.title,
      subtitle: entry.data.subtitle,
      activityMode: entry.data.activityMode,
      body: entry.body,
    }))

  return <KreninApp weeks={weeks} />
}
