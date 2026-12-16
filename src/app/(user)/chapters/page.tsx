import ChaptersMap, { type Chapter } from '@/components/ChaptersMap'

export const metadata = {
  title: 'Off the Battlefield Foundation - Chapters',
  description: 'Where Off the Battlefield Foundation chapters are located.',
}

const CHAPTERS: Chapter[] = [
  {
    id: 'uf',
    university: 'University of Florida',
    project: 'Ukraine Rebuilding Initiative',
    city: 'gainesville',
  },
]

export default function ChaptersPage() {
  return (
    <main>
      <section className="bg-[#009b25]/15">
        <div className="mx-auto max-w-3xl px-4 pb-14 pt-32 text-center md:pb-16 md:pt-36">
          <p className="text-sm font-semibold uppercase tracking-widest text-green-700">
            Chapters
          </p>
          <h1 className="mt-2 text-4xl font-bold text-lime-950 md:text-5xl">
            Where we work
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <p className="mb-8 text-center text-gray-600">
          <span className="hidden md:inline">Hover over</span>
          <span className="md:hidden">Tap</span> a dot to see the chapter.
        </p>
        <ChaptersMap chapters={CHAPTERS} />
      </section>
    </main>
  )
}
