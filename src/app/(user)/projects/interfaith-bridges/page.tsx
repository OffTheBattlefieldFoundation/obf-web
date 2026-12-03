import Link from 'next/link'
import CountUp from '@/components/CountUp'
import ExpertsPopup from '@/components/ExpertsPopup'

export const metadata = {
  title: 'Off the Battlefield Foundation - Interfaith Bridges Initiative',
  description:
    'A free virtual course and workshops to equip students with the knowledge and skills to counter antisemitism and Islamophobia.',
}

const CHALLENGE_STATS = [
  {
    value: 85,
    suffix: '%+',
    label:
      'of respondents to our survey at the University of Florida say existing resources are not enough to address antisemitism and Islamophobia',
    source: 'Our in-person, random-sample survey at UF',
  },
  {
    value: 20,
    prefix: '~',
    suffix: '%',
    label:
      'rise in antisemitic incidents such as synagogue and cemetery vandalism',
    source: 'Nexus Project',
  },
  {
    value: 8658,
    label:
      'Islamophobia complaints reported in 2024, a record and a 7.4% increase over the year before',
    source: 'Council on American-Islamic Relations (CAIR)',
  },
]

const IMPACTED = [
  'Jewish and Muslim students facing harassment, discrimination, and marginalization',
  'Student activists and protest participants who may face violence or lack protection',
  'University communities where polarization is disrupting learning',
  'Young people (ages 14–24) forming their civic identities in a divided climate',
]

const MODULES = [
  'Understanding antisemitism and Islamophobia',
  'Historical and political context of the Israel-Palestine conflict',
  'Media literacy and combating misinformation',
  'Conflict mediation and dialogue facilitation',
  'Civic engagement and constructive activism: the wrongs and rights of protesting',
]

const REACH = [
  { value: 150, label: 'participants enrolled in the virtual course' },
  { value: 100, label: 'attendees across 3–4 live workshops' },
  {
    value: 50,
    suffix: '+',
    label: 'more reached through social media and partner networks',
  },
]

const MILESTONES = [
  {
    title: 'Curriculum development',
    when: 'Months 1–5',
    text: 'Develop five course modules with video lectures and materials, working with academic experts and activists in Islamic and Jewish studies.',
  },
  {
    title: 'Partnership building',
    when: 'Months 1–6',
    text: 'Secure 3–5 collaborations with student organizations and community groups to gather 300+ sign-ups for the pilot.',
  },
  {
    title: 'Platform launch and pilot',
    when: 'Month 7',
    text: 'Launch the virtual course, track participation, gather feedback, and share the results with faculty and our network.',
  },
  {
    title: 'Workshops and engagement',
    when: 'Months 7–10',
    text: 'Host 3–4 live virtual workshops and discussions with outside experts and 100+ participants.',
  },
  {
    title: 'Impact evaluation',
    when: 'Month 11',
    text: 'Bring together participant feedback and engagement data, and publish an impact report.',
  },
]

function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string
  title: string
}) {
  return (
    <div className="mb-8 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-green-700">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold text-lime-950 md:text-4xl">
        {title}
      </h2>
    </div>
  )
}

export default function Page() {
  return (
    <main>
      <ExpertsPopup />

      {/* Hero */}
      <section className="bg-[#009b25]/15">
        <div className="mx-auto max-w-4xl px-4 pb-16 pt-32 text-center md:pb-20 md:pt-36">
          <img
            src="/logos/ccai-logo.svg"
            alt="Interfaith Bridges Initiative logo"
            className="mx-auto h-28 w-auto md:h-36"
          />
          <h1 className="mt-6 text-4xl font-bold text-lime-950 md:text-5xl">
            Interfaith Bridges Initiative
          </h1>
          <p className="mt-3 text-xl text-lime-950/80">
            Civically Combating Antisemitism &amp; Islamophobia
          </p>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-700">
            The Interfaith Bridges Initiative addresses the rise of antisemitism
            and Islamophobia on college campuses, where misinformation and
            polarization can undermine students&apos; sense of belonging, weaken
            constructive dialogue, and erode the inclusive learning environments
            higher education is meant to foster. We are creating a free virtual
            course that combines scholarly expertise with interactive workshops
            to equip students with the knowledge, critical thinking, and
            conflict-resolution skills to counter antisemitism and Islamophobia.
          </p>
        </div>
      </section>

      {/* The challenge */}
      <section className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <SectionHeading eyebrow="Why it matters" title="The challenge" />
        <div className="mx-auto max-w-3xl space-y-4 text-lg text-gray-700">
          <p>
            Antisemitism and Islamophobia in the United States have surged to
            unprecedented levels, particularly following Hamas&apos;s terrorist
            attack on October 7th and Israel&apos;s acts of genocide against the
            Palestinians in the aftermath. On college campuses, protests rooted
            in political expression have at times escalated into harmful
            rhetoric, harassment, and even violence targeting Jewish and Muslim
            students, and university responses have often left students feeling
            unsafe and unsupported.
          </p>
          <p>
            We name these acts plainly, and we hold that no Jewish or Muslim
            person is responsible for the actions of a government or an armed
            group. Blaming an entire people is exactly the kind of hatred this
            project works to counter.
          </p>
          <p>
            Campuses are centers of education and key spaces for civic
            engagement. When discourse turns into hate speech or exclusion, it
            undermines the dialogue, pluralism, and mutual respect that sustain
            a functioning democracy.
          </p>
        </div>

        <dl className="mt-10 grid gap-4 md:grid-cols-3">
          {CHALLENGE_STATS.map((stat) => (
            <div
              key={stat.source}
              className="flex flex-col rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-lime-200"
            >
              <dd className="text-5xl font-bold text-green-700">
                <CountUp
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </dd>
              <dt className="mt-3 flex-1 text-gray-700">{stat.label}</dt>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                Source: {stat.source}
              </p>
            </div>
          ))}
        </dl>

        <div className="mx-auto mt-12 max-w-3xl rounded-3xl bg-[#009b25]/10 p-6 md:p-8">
          <h3 className="text-xl font-bold text-lime-950">
            Who is most impacted
          </h3>
          <ul className="mt-4 space-y-3">
            {IMPACTED.map((item) => (
              <li key={item} className="flex gap-3 text-gray-700">
                <span
                  aria-hidden="true"
                  className="mt-2 h-2 w-2 shrink-0 rounded-full bg-green-700"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our solution */}
      <section className="bg-[#009b25]/10">
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
          <SectionHeading
            eyebrow="Our solution"
            title="A free virtual course"
          />
          <p className="mx-auto max-w-3xl text-center text-lg text-gray-700">
            An open-access civic learning course for students and non-students
            alike. It brings existing academic research into one structured,
            accessible place, features guest lectures from leading professors
            and practitioners, and is paired with interactive virtual workshops
            where participants practice these skills in real time.
          </p>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((module, i) => (
              <li
                key={module}
                className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-lime-200"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#007a1d] text-lg font-bold text-white">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-green-700">
                    Module {i + 1}
                  </span>
                  <span className="mt-1 block font-semibold text-lime-950">
                    {module}
                  </span>
                </span>
              </li>
            ))}
            <li className="flex gap-4 rounded-2xl bg-[#007a1d] p-5 text-white shadow-sm">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-lg font-bold text-[#007a1d]"
              >
                +
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-white/80">
                  Live
                </span>
                <span className="mt-1 block font-semibold">
                  Interactive virtual workshops and discussions
                </span>
              </span>
            </li>
          </ol>
        </div>
      </section>

      {/* Our goal */}
      <section className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <SectionHeading eyebrow="Our goal" title="Reaching 300+ people" />
        <dl className="grid gap-4 md:grid-cols-3">
          {REACH.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-lime-200"
            >
              <dd className="text-5xl font-bold text-green-700">
                <CountUp value={item.value} suffix={item.suffix} />
              </dd>
              <dt className="mt-2 text-gray-700">{item.label}</dt>
            </div>
          ))}
        </dl>
        <p className="mx-auto mt-8 max-w-3xl text-center text-gray-700">
          We will reach participants by partnering with student organizations,
          interfaith groups, and university departments, collaborating with
          faculty and guest speakers, and reaching out to community
          organizations across Florida and beyond.
        </p>
      </section>

      {/* Roadmap */}
      <section className="bg-[#009b25]/10">
        <div className="mx-auto max-w-3xl px-4 py-16 md:py-20">
          <SectionHeading eyebrow="July 2026 – June 2027" title="Our roadmap" />
          <ol className="relative space-y-6 border-l-4 border-[#007a1d]/30 pl-8">
            {MILESTONES.map((m, i) => (
              <li key={m.title} className="relative">
                <span className="absolute -left-[3.15rem] top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#007a1d] font-bold text-white ring-4 ring-[#e3f1e1]">
                  {i + 1}
                </span>
                <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-lime-200">
                  <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
                    {m.when}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-lime-950">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-gray-700">{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Vision */}
      <section className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <SectionHeading eyebrow="Looking ahead" title="Our vision" />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-lime-200 md:p-8">
            <h3 className="text-xl font-bold text-lime-950">
              During the fellowship
            </h3>
            <p className="mt-3 text-gray-700">
              A widely accessible, high-quality virtual course that equips at
              least 300 participants to engage in constructive dialogue and
              reduce harmful rhetoric, with strong workshop participation and
              feedback showing growing understanding and confidence in conflict
              resolution.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-lime-200 md:p-8">
            <h3 className="text-xl font-bold text-lime-950">In 1–3+ years</h3>
            <p className="mt-3 text-gray-700">
              A national initiative, partnering with universities, nonprofits,
              and civic organizations, toward a future where:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-700">
              <li>
                Young people are better equipped to engage across differences
              </li>
              <li>Campus conflicts are more effectively mediated</li>
              <li>
                Access to civic education reaches beyond institutional walls
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Special thanks: Carnegie Young Leaders */}
      <section className="border-t border-amber-100 bg-gradient-to-br from-amber-50 via-white to-stone-100">
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-[2fr_3fr]">
            <a
              href="https://cands.org/71-gen-z-teams-selected-as-2026-carnegie-young-leaders/"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-3xl bg-white p-8 shadow-md ring-1 ring-amber-100 transition hover:-translate-y-0.5 hover:shadow-lg hover:ring-amber-300"
            >
              <img
                src="/logos/carnegie-cs-logo.png"
                alt="C&S logo (opens the 2026 Carnegie Young Leaders announcement in a new tab)"
                className="w-full"
              />
            </a>
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#c8901c]">
                Special thanks
              </p>
              <h2 className="mt-2 text-3xl font-bold text-lime-950 md:text-4xl">
                Thank you, Carnegie Young Leaders
              </h2>
              <p className="mt-4 text-lg text-gray-700">
                The Carnegie Young Leaders program provides the{' '}
                <strong className="text-stone-800">
                  mentoring, coaching, and funding
                </strong>{' '}
                that make this project possible.
              </p>
              <p className="mt-3 text-gray-700">
                We are deeply grateful for their support and for the network
                that helps us build partnerships beyond Florida and expand the
                reach of our work.
              </p>
              <ul className="mt-6 flex flex-wrap gap-3">
                {['Mentoring', 'Coaching', 'Funding'].map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-white px-5 py-2 font-semibold text-stone-800 shadow-sm ring-1 ring-amber-200"
                  >
                    <span aria-hidden="true" className="mr-2 text-[#c8901c]">
                      ✦
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Get involved */}
      <section className="bg-[#007a1d] px-4 py-14 text-center text-white md:py-16">
        <h2 className="text-3xl font-bold md:text-4xl">
          Want to get involved?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-white/90">
          Whether you are a student, a faculty member, or an organization that
          wants to partner with us, we would love to hear from you.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-white px-8 py-4 text-lg font-bold text-[#007a1d] shadow-lg transition hover:-translate-y-0.5 hover:bg-lime-50"
          >
            Contact us
          </Link>
          <Link
            href="/donate"
            className="inline-block rounded-full border-2 border-white px-8 py-4 text-lg font-bold text-white transition hover:bg-white/10"
          >
            Donate ♥
          </Link>
        </div>
      </section>
    </main>
  )
}
