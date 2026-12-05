'use client'
import { useState } from 'react'

export interface NewsItem {
  outlet: string
  date?: string
  title: string
  url: string
  folder: string
  // How the story is consumed, for the link label.
  kind?: 'read' | 'listen' | 'watch'
}

const LINK_LABEL = {
  read: 'Read the story',
  listen: 'Listen to the episode',
  watch: 'Watch the story',
}

// News coverage shown as a file folder: tabs along the top ("All" plus one
// per folder) switch which stories are inside.
export default function NewsFolders({
  items,
  folders,
}: {
  items: NewsItem[]
  // Folder names, in tab order.
  folders: string[]
}) {
  const tabs = ['All', ...folders]
  const [active, setActive] = useState('All')
  const shown =
    active === 'All' ? items : items.filter((item) => item.folder === active)
  const count = (tab: string) =>
    tab === 'All'
      ? items.length
      : items.filter((item) => item.folder === tab).length

  return (
    <div>
      <div
        role="tablist"
        aria-label="News folders"
        className="flex flex-wrap items-end gap-1 pl-2 sm:pl-4"
      >
        {tabs.map((tab) => {
          const selected = tab === active
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              id={`news-tab-${tab}`}
              aria-selected={selected}
              aria-controls="news-folder"
              onClick={() => setActive(tab)}
              className={`relative rounded-t-xl border border-b-0 px-3 font-semibold transition-colors sm:px-5 ${
                selected
                  ? 'z-10 -mb-px border-lime-300 bg-white pb-3 pt-2.5 text-lime-950'
                  : 'border-transparent bg-[#009b25]/20 pb-2 pt-2 text-green-900 hover:bg-[#009b25]/30'
              }`}
            >
              <span className="text-sm sm:text-base">{tab}</span>
              <span
                className={`ml-2 rounded-full px-2 py-0.5 text-xs ${
                  selected
                    ? 'bg-[#007a1d] text-white'
                    : 'bg-white/70 text-green-900'
                }`}
              >
                {count(tab)}
              </span>
            </button>
          )
        })}
      </div>

      <div
        id="news-folder"
        role="tabpanel"
        aria-labelledby={`news-tab-${active}`}
        className="rounded-2xl border border-lime-300 bg-white p-4 shadow-md sm:p-6"
      >
        <ul className="grid gap-4 md:grid-cols-2">
          {shown.map((item) => (
            <li key={item.url}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-xl border border-lime-200 bg-lime-50/40 p-5 transition-colors hover:border-lime-400 hover:bg-white"
              >
                <span className="text-sm font-semibold text-green-700">
                  {item.outlet}
                  {item.date && (
                    <span className="font-normal text-gray-500">
                      {' '}
                      · {item.date}
                    </span>
                  )}
                </span>
                <span className="mt-2 flex-1 text-lg font-semibold text-lime-950 group-hover:underline">
                  {item.title}
                </span>
                <span className="mt-4 text-sm font-semibold text-green-700">
                  {LINK_LABEL[item.kind ?? 'read']} ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
