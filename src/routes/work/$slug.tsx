import { createFileRoute, notFound } from '@tanstack/react-router'
import { CaseStudyView } from '@/components/work/case-study-view'
import { getCaseStudy } from '@/lib/case-studies'

export const Route = createFileRoute('/work/$slug')({
  loader: ({ params }) => {
    const study = getCaseStudy(params.slug)
    if (!study) throw notFound()
    return { study }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.study.title ?? 'Work'} | Doran Yilla`,
      },
      {
        name: 'description',
        content: loaderData?.study.summary ?? 'Case study',
      },
    ],
  }),
  component: WorkCaseStudyPage,
})

function WorkCaseStudyPage() {
  const { study } = Route.useLoaderData()
  return <CaseStudyView study={study} />
}
