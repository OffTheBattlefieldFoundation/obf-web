interface TrusteeCardProps {
  name: string
  photo: string
  bio: string
}

// A trustee's photo and name. The bio slides up over the photo on mouse
// hover, and also on keyboard focus or a tap, so it works without a mouse.
export default function TrusteeCard({ name, photo, bio }: TrusteeCardProps) {
  return (
    <article
      tabIndex={0}
      className="group rounded-3xl outline-none focus-visible:ring-4 focus-visible:ring-green-700/40"
    >
      <div className="relative aspect-square overflow-hidden rounded-3xl shadow-lg ring-1 ring-lime-200">
        <img
          src={photo}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 group-focus-within:scale-105"
        />
        <div className="absolute inset-0 flex translate-y-full flex-col justify-end bg-gradient-to-t from-[#004d12] via-[#007a1d]/95 to-[#007a1d]/80 p-5 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:transition-none">
          <p className="text-lg font-bold">{name}</p>
          <p className="mt-2 text-sm leading-relaxed text-white/95">{bio}</p>
        </div>
      </div>
      <h3 className="mt-4 text-center text-lg font-bold text-lime-950">
        {name}
      </h3>
    </article>
  )
}
