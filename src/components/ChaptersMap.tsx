'use client'
import { useState } from 'react'
import {
  CITY_POINTS,
  MAP_HEIGHT,
  MAP_WIDTH,
  NATION_PATH,
  STATE_BORDERS_PATH,
} from '@/data/usMap'

export interface Chapter {
  id: string
  // Shown in the pop-up box: "University: Project".
  university: string
  project: string
  city: keyof typeof CITY_POINTS
}

// A US map with a dot for each chapter. Hovering over a dot (or focusing or
// tapping it) pops up a box with the chapter's university and project.
export default function ChaptersMap({ chapters }: { chapters: Chapter[] }) {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <div className="relative mx-auto w-full max-w-4xl">
      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="h-auto w-full"
        role="img"
        aria-label="Map of the United States showing our chapters"
      >
        <path d={NATION_PATH} fill="#009b25" fillOpacity={0.18} />
        <path
          d={STATE_BORDERS_PATH}
          fill="none"
          stroke="#ffffff"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
        <path
          d={NATION_PATH}
          fill="none"
          stroke="#007a1d"
          strokeOpacity={0.45}
          strokeWidth={1.5}
        />
      </svg>

      {chapters.map((chapter) => {
        const { x, y } = CITY_POINTS[chapter.city]
        const open = openId === chapter.id
        return (
          <div
            key={chapter.id}
            className="absolute"
            style={{
              left: `${(x / MAP_WIDTH) * 100}%`,
              top: `${(y / MAP_HEIGHT) * 100}%`,
            }}
          >
            <button
              type="button"
              aria-label={`${chapter.university}: ${chapter.project}`}
              aria-expanded={open}
              // Hover only for a real mouse: touch screens fire fake mouse
              // enter/leave events around a tap, which would close the box.
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setOpenId(chapter.id)
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') setOpenId(null)
              }}
              onFocus={() => setOpenId(chapter.id)}
              onBlur={() => setOpenId(null)}
              // A tap fires hover and focus before click, so click only
              // opens; tapping elsewhere closes it (blur).
              onClick={() => setOpenId(chapter.id)}
              className="group absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full outline-none"
            >
              <span className="absolute h-6 w-6 animate-ping rounded-full bg-[#009b25] opacity-40 motion-reduce:animate-none" />
              <span className="relative h-5 w-5 rounded-full border-[3px] border-white bg-[#007a1d] shadow-md transition-transform group-hover:scale-125 group-focus-visible:scale-125 group-focus-visible:ring-4 group-focus-visible:ring-[#009b25]/40" />
            </button>

            {open && (
              <div
                role="tooltip"
                className="pointer-events-none absolute bottom-6 right-0 z-10 w-max max-w-[16rem] translate-x-6 sm:max-w-none"
              >
                <div className="rounded-xl bg-white px-4 py-3 text-left shadow-xl ring-2 ring-[#007a1d]">
                  <p className="font-bold text-lime-950">
                    {chapter.university}:
                  </p>
                  <p className="text-green-800">{chapter.project}</p>
                </div>
                <div className="ml-auto mr-5 h-0 w-0 border-x-8 border-t-8 border-x-transparent border-t-[#007a1d]" />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
