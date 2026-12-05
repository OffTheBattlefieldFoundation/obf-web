'use client'
import React from 'react'
import LogoTitle from '@/components/LogoTitle'
import NavBarButton from '@/components/NavbarButton'
import { useWindowScroll } from '@uidotdev/usehooks'

type NavbarProps = {
  isAdmin: boolean
}

export default function MyNavbar({ isAdmin }: NavbarProps) {
  const [{ y }] = useWindowScroll()
  const scrollTrigger = y != null && y > 0

  return (
    <div
      className={
        'fixed top-0 z-50 w-full transition-all ease-out ' +
        // OBF green, a shade darker with a shadow once the page scrolls.
        (scrollTrigger ? 'bg-[#007a1d] shadow-lg' : 'bg-[#009b25]')
      }
    >
      <div
        className={`${scrollTrigger ? 'py-4' : 'py-10'} px-16 transition-all ease-out`}
      >
        <div className="flex">
          <LogoTitle variant="white" className="text-white" />

          <div className="ml-12 flex items-center gap-3">
            <NavBarButton label="Home" href="/" />
            <NavBarButton label="About Us" href="/about" />
            <NavBarButton label="Projects" href="/projects" />
            {isAdmin ? (
              <NavBarButton label="Research" href="/research">
                <NavBarButton
                  label="Publish Your Article"
                  href="/research/publish"
                />
              </NavBarButton>
            ) : null}
            <NavBarButton label="Contact Us" href="/contact" />
            <NavBarButton label="Donate" href="/donate" />
            <NavBarButton label="Contact Us" href="contactus" />
          </div>
        </div>
      </div>
    </div>
  )
}
