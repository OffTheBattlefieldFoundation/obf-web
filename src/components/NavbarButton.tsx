'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Oswald } from 'next/font/google'

const oswald = Oswald({ weight: ['500'], subsets: ['latin'] })

type NavBarButtonProps = {
  label: string
  href: string
  // Using React.ReactNode[] doesn't work for a single child
  children?: React.ReactNode | React.ReactNode[]
}

// A menu tab drawn as its own box. The current page's tab is filled white.
export default function NavbarButton({
  label,
  href,
  children,
}: NavBarButtonProps) {
  const [isHovering, setIsHovering] = useState<boolean>(false)
  const pathname = usePathname()
  const active = href === '/' ? pathname === '/' : pathname.startsWith(href)

  // If there is a single child, use an array of size 1
  const childrenArray: React.ReactNode[] | null =
    children != null
      ? children.constructor === Array
        ? children
        : [children]
      : null

  return (
    <div
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative flex items-center"
    >
      <Link
        href={href}
        aria-current={active ? 'page' : undefined}
        className={`${oswald.className} block whitespace-nowrap rounded-md border-2 px-4 py-1.5 text-base uppercase tracking-wider transition-colors duration-200 ${
          active
            ? 'border-white bg-white text-[#007a1d]'
            : 'border-white/40 bg-white/10 text-white hover:border-white hover:bg-white hover:text-[#007a1d]'
        }`}
      >
        {label}
      </Link>

      {isHovering && childrenArray != null && (
        <div className="absolute left-0 top-full z-10 pt-2">
          <div className="flex min-w-max flex-col gap-2 rounded-md bg-[#007a1d] p-2 shadow-xl">
            {childrenArray.map((child, i) => (
              <div key={i}>{child}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
