import TrusteeCard from '@/components/TrusteeCard'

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
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRUSTEES.map((trustee) => (
            <TrusteeCard key={trustee.name} {...trustee} />
          ))}
        </div>
      </section>
    </main>
  )
}
