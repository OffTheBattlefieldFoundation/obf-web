'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Oswald } from 'next/font/google'
import LogoTitle from '@/components/LogoTitle'
import NavBarButton from '@/components/NavbarButton'
import { useWindowScroll } from '@uidotdev/usehooks'

const oswald = Oswald({ weight: ['500'], subsets: ['latin'] })

type NavbarProps = {
  isAdmin: boolean
}

type Tab = {
  label: string
  href: string
  // Tabs shown under this one: in a hover menu on desktop, indented on phones.
  children?: Tab[]
}

function getTabs(isAdmin: boolean): Tab[] {
  return [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Projects', href: '/projects' },
    ...(isAdmin
      ? [
          {
            label: 'Research',
            href: '/research',
            children: [
              { label: 'Publish Your Article', href: '/research/publish' },
            ],
          },
        ]
      : []),
    { label: 'Contact Us', href: '/contact' },
    { label: 'Donate', href: '/donate' },
  ]
}

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}

// The menu bar. From desktop width (xl, 1280px) up, all tabs sit in one row next to
// the logo. Below that there isn't room, so a menu button opens the tabs as a
// full-width list under the bar.
export default function MyNavbar({ isAdmin }: NavbarProps) {
  const [{ y }] = useWindowScroll()
  const scrollTrigger = y != null && y > 0
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const tabs = getTabs(isAdmin)

  // Close the phone menu after navigating to another page.
  useEffect(() => setMenuOpen(false), [pathname])

  // Close the phone menu with the Escape key.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <div
      className={
        'fixed top-0 z-50 w-full transition-all ease-out ' +
        // OBF green, a shade darker with a shadow once the page scrolls or
        // the phone menu is open.
        (scrollTrigger || menuOpen ? 'bg-[#007a1d] shadow-lg' : 'bg-[#009b25]')
      }
    >
      <div
        className={`${
          scrollTrigger ? 'xl:py-4' : 'xl:py-10'
        } px-3 py-3 transition-all ease-out min-[400px]:px-4 sm:px-6 lg:px-10 xl:px-16`}
      >
        <div className="flex items-center justify-between gap-3 xl:justify-start">
          <LogoTitle variant="white" size="responsive" className="text-white" />

          {/* Laptop and desktop: the tabs in one row. */}
          <nav
            aria-label="Main"
            className="hidden items-center gap-3 xl:ml-12 xl:flex"
          >
            {tabs.map((tab) => (
              <NavBarButton key={tab.href} label={tab.label} href={tab.href}>
                {tab.children?.map((child) => (
                  <NavBarButton
                    key={child.href}
                    label={child.label}
                    href={child.href}
                  />
                ))}
              </NavBarButton>
            ))}
          </nav>

          {/* Phones and tablets: a button that opens the tabs as a list. */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="phone-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border-2 border-white/40 bg-white/10 text-white transition-colors hover:border-white xl:hidden"
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="phone-menu"
          aria-label="Main"
          className="max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-white/20 px-4 pb-5 pt-3 sm:px-6 xl:hidden"
        >
          <ul className="flex flex-col gap-2">
            {tabs.map((tab) => (
              <li key={tab.href}>
                <PhoneTab
                  tab={tab}
                  active={isActive(pathname, tab.href)}
                  onNavigate={() => setMenuOpen(false)}
                />
                {tab.children && (
                  <ul className="ml-4 mt-2 flex flex-col gap-2">
                    {tab.children.map((child) => (
                      <li key={child.href}>
                        <PhoneTab
                          tab={child}
                          active={isActive(pathname, child.href)}
                          onNavigate={() => setMenuOpen(false)}
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  )
}

// A full-width tab in the phone menu, styled like the desktop tabs.
function PhoneTab({
  tab,
  active,
  onNavigate,
}: {
  tab: Tab
  active: boolean
  onNavigate: () => void
}) {
  return (
    <Link
      href={tab.href}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={`${oswald.className} block rounded-md border-2 px-4 py-3 text-lg uppercase tracking-wider transition-colors ${
        active
          ? 'border-white bg-white text-[#007a1d]'
          : 'border-white/40 bg-white/10 text-white hover:border-white hover:bg-white hover:text-[#007a1d]'
      }`}
    >
      {tab.label}
    </Link>
  )
}

// Three lines (☰) when closed, an X when open.
function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  )
}
