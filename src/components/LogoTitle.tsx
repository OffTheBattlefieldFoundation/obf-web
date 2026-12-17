import Image from 'next/image'
import { Oswald } from 'next/font/google'

const oswald = Oswald({ weight: ['600'], subsets: ['latin'] })

interface Props {
  className?: string
  // default: green logo. light: cream logo. white: white logo, for dark or
  // green backgrounds.
  variant?: 'light' | 'default' | 'white'
  // responsive: smaller on phones and tablets, full size from desktop width
  // up. Used by the menu bar, which has to fit a phone screen.
  size?: 'default' | 'responsive'
}

const LOGOS = {
  default: '/obf_logo.png',
  light: '/obf_logo_light.png',
  white: '/obf_logo_white.png',
}

export default function Title({
  className,
  variant = 'default',
  size = 'default',
}: Props) {
  const responsive = size === 'responsive'
  return (
    <a className="flex min-w-0 items-center gap-2" href="/">
      <Image
        priority
        className={`inline shrink-0 ${responsive ? 'h-9 w-9 sm:h-10 sm:w-10 xl:h-12 xl:w-12' : ''}`}
        src={LOGOS[variant]}
        alt="Off the Battlefield Foundation logo"
        width="48"
        height="48"
      />
      <span
        className={`${oswald.className} uppercase ${
          responsive
            ? 'whitespace-nowrap text-base leading-tight tracking-normal max-[359px]:whitespace-normal min-[400px]:text-lg min-[400px]:tracking-wide sm:text-xl xl:text-2xl'
            : 'text-2xl tracking-wide'
        } ${className ?? ''}`}
      >
        Off the Battlefield Foundation
      </span>
    </a>
  )
}
