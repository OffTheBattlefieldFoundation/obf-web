export interface TaggedPerson {
  name: string
  // The person's area in the photo, as percentages of its width and height.
  // Hovering here highlights the person; the name tag appears above it.
  box: { left: number; top: number; width: number; height: number }
  // A full-size transparent PNG laid over the photo while the person is
  // highlighted: the OBF-green tint over everything else, with a black
  // outline around the person.
  overlay: string
  // Where the tag sits horizontally: centered on the area (default), or
  // starting at the area's left edge and extending right, so it doesn't
  // cover someone standing just to the person's left.
  tagAlign?: 'center' | 'start'
}

interface NameTagPhotoProps {
  src: string
  alt: string
  width: number
  height: number
  // Later people are layered on top, so list people in front last.
  people: TaggedPerson[]
  className?: string
}

// A group photo where hovering over a person outlines them in black, tints
// everything else OBF green, and pops up a name tag above them. Keyboard
// focus and a tap work too, so it also works on phones.
export default function NameTagPhoto({
  src,
  alt,
  width,
  height,
  people,
  className = '',
}: NameTagPhotoProps) {
  return (
    <div className={`relative ${className}`}>
      <div className="overflow-hidden rounded-3xl shadow-lg">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className="block h-auto w-full"
        />
      </div>
      {people.map(({ name, box, overlay, tagAlign = 'center' }) => (
        <div key={name} className="contents">
          <div
            tabIndex={0}
            role="img"
            aria-label={name}
            className="group peer absolute z-20 cursor-pointer rounded-2xl outline-none"
            style={{
              left: `${box.left}%`,
              top: `${box.top}%`,
              width: `${box.width}%`,
              height: `${box.height}%`,
            }}
          >
            <div
              className={`pointer-events-none absolute bottom-full z-10 mb-2 translate-y-1 opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100 motion-reduce:transition-none ${
                tagAlign === 'start' ? 'left-0' : 'left-1/2 -translate-x-1/2'
              }`}
            >
              <div className="overflow-hidden whitespace-nowrap rounded-lg bg-white text-center shadow-xl ring-2 ring-[#007a1d]">
                <p className="bg-[#007a1d] px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-white sm:px-3 sm:text-[10px]">
                  Hello, my name is
                </p>
                <p className="px-2 py-1 text-xs font-bold text-lime-950 sm:px-3 sm:py-1.5 sm:text-sm md:text-base">
                  {name}
                </p>
              </div>
              <div
                className={`h-0 w-0 border-x-8 border-t-8 border-x-transparent border-t-[#007a1d] ${
                  tagAlign === 'start' ? 'ml-6' : 'mx-auto'
                }`}
              />
            </div>
          </div>
          <img
            src={overlay}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full rounded-3xl opacity-0 transition-opacity duration-200 peer-hover:opacity-100 peer-focus:opacity-100 motion-reduce:transition-none"
          />
        </div>
      ))}
    </div>
  )
}
