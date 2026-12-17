'use client'
import { useState } from 'react'

export interface CarouselVideo {
  // The YouTube video ID: the part after "watch?v=" in the link.
  youtubeId: string
  // The video's title, read out by screen readers for the player.
  title: string
  // Short name shown under the player.
  label: string
}

// Shows one YouTube video at a time, with arrows and dots to switch between
// them. Only the visible video's player is on the page, so switching away
// stops the other one.
export default function VideoCarousel({ videos }: { videos: CarouselVideo[] }) {
  const [index, setIndex] = useState(0)
  // Browsers only let a video start with sound after the visitor has clicked
  // something. So the first video starts muted on page load, and a video the
  // visitor switches to starts with sound.
  const [switched, setSwitched] = useState(false)
  const count = videos.length
  const show = (i: number) => {
    setIndex(((i % count) + count) % count)
    setSwitched(true)
  }
  const current = videos[index]
  const params = new URLSearchParams({
    autoplay: '1',
    rel: '0',
    ...(switched ? {} : { mute: '1' }),
  })

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Videos">
      <div className="relative">
        <div
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${count}: ${current.label}`}
          className="overflow-hidden rounded-[15px] border-4 border-[#f9fcf0] bg-black shadow-sm"
        >
          <iframe
            key={current.youtubeId}
            src={`https://www.youtube-nocookie.com/embed/${current.youtubeId}?${params}`}
            title={current.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="block aspect-video w-full"
          />
        </div>
        {count > 1 && (
          <>
            <ArrowButton
              side="left"
              label="Previous video"
              onClick={() => show(index - 1)}
            />
            <ArrowButton
              side="right"
              label="Next video"
              onClick={() => show(index + 1)}
            />
          </>
        )}
      </div>

      {count > 1 && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <SmallArrowButton
            symbol="‹"
            label="Previous video"
            onClick={() => show(index - 1)}
          />
          {videos.map((video, i) => (
            <button
              key={video.youtubeId}
              type="button"
              onClick={() => show(i)}
              aria-label={`Show video ${i + 1}: ${video.label}`}
              aria-current={i === index}
              className={`h-3 rounded-full transition-all ${
                i === index
                  ? 'w-8 bg-[#007a1d]'
                  : 'w-3 bg-[#007a1d]/30 hover:bg-[#007a1d]/60'
              }`}
            />
          ))}
          <SmallArrowButton
            symbol="›"
            label="Next video"
            onClick={() => show(index + 1)}
          />
          <span className="w-full text-center text-sm font-medium text-lime-950 md:ml-1 md:w-auto">
            {current.label}
          </span>
        </div>
      )}
    </div>
  )
}

// From tablet width up, sits on the edge of the player, vertically centered
// on the video. On phones it would cover the video's own controls, so the row
// under the video has its own arrows there instead.
function ArrowButton({
  side,
  label,
  onClick,
}: {
  side: 'left' | 'right'
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl font-bold text-[#007a1d] shadow-lg ring-1 ring-lime-200 transition hover:bg-white md:flex ${
        side === 'left' ? '-left-6' : '-right-6'
      }`}
    >
      <span aria-hidden="true">{side === 'left' ? '‹' : '›'}</span>
    </button>
  )
}

// The phone-sized arrows in the row under the video.
function SmallArrowButton({
  symbol,
  label,
  onClick,
}: {
  symbol: string
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-xl font-bold text-[#007a1d] shadow ring-1 ring-lime-200 md:hidden"
    >
      <span aria-hidden="true">{symbol}</span>
    </button>
  )
}
