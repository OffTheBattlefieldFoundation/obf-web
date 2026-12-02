'use client'
import { useEffect, useRef, useState } from 'react'

const EMAIL = 'offthebattlefieldfoundation@gmail.com'
// Remembers that a visitor closed the pop-up, so it isn't shown again.
const DISMISSED_KEY = 'interfaith-experts-popup-dismissed'
const DELAY_MS = 4000

// A pop-up on the Interfaith Bridges page asking experts to reach out. It
// opens a few seconds after the page loads, closes with the × button, the
// Escape key, or a click outside it, and stays closed on later visits.
export default function ExpertsPopup() {
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    try {
      if (localStorage.getItem(DISMISSED_KEY)) return
    } catch {
      // Storage can be blocked; show the pop-up anyway.
    }
    const timer = setTimeout(() => setOpen(true), DELAY_MS)
    return () => clearTimeout(timer)
  }, [])

  const close = () => {
    setOpen(false)
    try {
      localStorage.setItem(DISMISSED_KEY, '1')
    } catch {
      // Ignore: it just may show again next visit.
    }
  }

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="experts-popup-title"
        className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl ring-1 ring-lime-200 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-2xl leading-none text-gray-500 transition-colors hover:bg-lime-50 hover:text-gray-800"
        >
          ×
        </button>
        <img
          src="/logos/ccai-logo.svg"
          alt=""
          aria-hidden="true"
          className="h-14 w-auto"
        />
        <h2
          id="experts-popup-title"
          className="mt-4 text-2xl font-bold text-lime-950"
        >
          Help us build this course
        </h2>
        <p className="mt-3 text-gray-700">
          We are seeking professors, researchers, journalists, and experts in
          this field. If you are such and are willing to help, please reach out
          to our team at{' '}
          <a
            href={`mailto:${EMAIL}`}
            className="my-1 block break-all text-sm font-bold text-green-800 underline underline-offset-2 hover:text-green-900 sm:text-base"
          >
            {EMAIL}
          </a>
          Thank you so much.
        </p>
        <button
          type="button"
          onClick={close}
          className="mt-6 rounded-full bg-[#007a1d] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#006317]"
        >
          Close
        </button>
      </div>
    </div>
  )
}
