import TrusteeCard from '@/components/TrusteeCard'
import NameTagPhoto, { type TaggedPerson } from '@/components/NameTagPhoto'

export const metadata = {
  title: 'Off the Battlefield Foundation - About Us',
  description: 'Meet the team behind the Off the Battlefield Foundation.',
}

const TRUSTEES = [
  {
    name: 'Dr. Pavlo Antonenko',
    photo: '/team/pavlo-antonenko.jpg',
    bio: 'Professor of Educational Technology and Director of the UF Institute for Advanced Learning Technologies. He guides URI students on their AI and technical projects.',
  },
  {
    name: 'Dr. Olesya Savchenko',
    photo: '/team/olesya-savchenko.jpg',
    bio: 'Associate Professor of Agricultural Economics and Policy at UF. She mentors URI students on agriculture-based projects.',
  },
  {
    name: 'Dr. Ingrid Kleespies',
    photo: '/team/ingrid-kleespies.jpg',
    bio: 'Associate Professor of Russian Studies at UF. She supports cultural exchanges, helps develop memoranda of understanding, and leads a Ukrainian literature class in partnership with Nizhyn.',
  },
  {
    name: 'Mikhail Mikhaylov',
    photo: '/team/mikhail-mikhaylov.jpg',
    bio: "UF alumnus, current Oxford student. He leads OBF, which he founded in 2024, united students to drive URI's work, and works with the Interfaith Bridges Initiative team.",
  },
  {
    name: 'Elizabeth Kemp',
    photo: '/team/elizabeth-kemp.jpg',
    bio: "Elizabeth studied East European and Eurasian Studies at the University of Florida. She served as URI's President in 2026 and is now the Vice-President of OBF.",
  },
  {
    name: 'Rylee Jarmolych',
    photo: '/team/rylee-jarmolych.jpg',
    bio: "Rylee studied Civil Engineering at the University of Florida. She served as URI's Director of Engineering and is now the Treasurer of OBF.",
  },
  {
    name: 'Simona Belilovskiy',
    photo: '/team/simona-belilovskiy.jpg',
    bio: 'Simona studies Sustainability Studies at the University of Florida. She serves as the President of URI and the Secretary of OBF.',
  },
]

// Hover areas for each person, as percentages of the photo, from each
// person's outline. Overlays: OBF-green tint with that person outlined.
const EXECUTIVE_TEAM: TaggedPerson[] = [
  {
    name: 'Angelina Michalowski',
    box: { left: 11.9, top: 22.9, width: 22.6, height: 63.3 },
    overlay: '/team/uri-executive-team--angelina-michalowski.png',
  },
  {
    name: 'Simona Belilovskiy',
    box: { left: 63.8, top: 22.6, width: 21.9, height: 39.2 },
    overlay: '/team/uri-executive-team--simona-belilovskiy.png',
  },
  // Seated in front, so listed last to sit on top.
  {
    name: 'Cameron Sargent',
    box: { left: 30.3, top: 49.5, width: 26.6, height: 50.4 },
    overlay: '/team/uri-executive-team--cameron-sargent.png',
  },
  {
    name: 'Elizabeth Kemp',
    box: { left: 60.3, top: 48.5, width: 27.7, height: 51.5 },
    overlay: '/team/uri-executive-team--elizabeth-kemp.png',
  },
]

const FOUNDING_TEAM: TaggedPerson[] = [
  {
    name: 'Elizabeth Kemp',
    box: { left: 20.1, top: 14.3, width: 20.8, height: 67.7 },
    overlay: '/team/uri-founding-team--elizabeth-kemp.png',
  },
  {
    name: 'Shayan Abbas',
    box: { left: 49.2, top: 14.5, width: 22.4, height: 68.3 },
    overlay: '/team/uri-founding-team--shayan-abbas.png',
  },
  {
    name: 'Ivan Perevorukhov',
    box: { left: 64.8, top: 27.4, width: 24.5, height: 72.6 },
    overlay: '/team/uri-founding-team--ivan-perevorukhov.png',
    // Shayan stands just behind to the left, so the tag extends right.
    tagAlign: 'start',
  },
  // In front of the others, so listed last to sit on top.
  {
    name: 'Mikhail Mikhaylov',
    box: { left: 28.3, top: 47, width: 31, height: 53 },
    overlay: '/team/uri-founding-team--mikhail-mikhaylov.png',
  },
]

export default function AboutPage() {
  return (
    <main>
      <section className="bg-[#009b25]/15">
        <div className="mx-auto max-w-3xl px-4 pb-14 pt-32 text-center md:pb-16 md:pt-36">
          <p className="text-sm font-semibold uppercase tracking-widest text-green-700">
            About Us
          </p>
          <h1 className="mt-2 text-4xl font-bold text-lime-950 md:text-5xl">
            Meet the Team
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-lime-950 md:text-4xl">
            Board of Trustees
          </h2>
          <p className="mt-3 text-gray-600">
            <span className="hidden md:inline">Hover over</span>
            <span className="md:hidden">Tap</span> a photo to learn more.
          </p>
        </div>
        {/* Centered rows, so a shorter last row sits in the middle. */}
        <div className="flex flex-wrap justify-center gap-8">
          {TRUSTEES.map((trustee) => (
            <div
              key={trustee.name}
              className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)]"
            >
              <TrusteeCard {...trustee} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#009b25]/10">
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-green-700">
              Ukraine Rebuilding Initiative
            </p>
            <h2 className="mt-2 text-3xl font-bold text-lime-950 md:text-4xl">
              Our URI Teams
            </h2>
            <p className="mt-3 text-gray-600">
              <span className="hidden md:inline">Hover over</span>
              <span className="md:hidden">Tap</span> someone to see their name.
            </p>
          </div>
          {/* Side by side only on wide screens: narrower two-column layouts
              leave no room for name tags near the right edge. */}
          <div className="grid gap-x-8 gap-y-16 lg:grid-cols-2">
            <figure>
              <h3 className="mb-4 text-center text-2xl font-bold text-lime-950">
                Current URI Executive Team
              </h3>
              <NameTagPhoto
                src="/team/uri-executive-team.jpg"
                alt="The current URI executive team at the UF gator statue"
                width={1000}
                height={1250}
                people={EXECUTIVE_TEAM}
                className="mx-auto max-w-md"
              />
              <figcaption className="mt-4 text-center text-sm text-gray-600">
                Top: Angelina Michalowski and Simona Belilovskiy. Bottom:
                Cameron Sargent and Elizabeth Kemp.
              </figcaption>
            </figure>
            <figure>
              <h3 className="mb-4 text-center text-2xl font-bold text-lime-950">
                Original URI Team
              </h3>
              <NameTagPhoto
                src="/team/uri-founding-team.jpg"
                alt="The original URI team, the founders of URI, at the UF gator statue"
                width={1000}
                height={1250}
                people={FOUNDING_TEAM}
                className="mx-auto max-w-md"
              />
              <figcaption className="mt-4 text-center text-sm text-gray-600">
                The founders of URI. Top: Elizabeth Kemp and Shayan Abbas.
                Bottom: Mikhail Mikhaylov and Ivan Perevorukhov.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </main>
  )
}
