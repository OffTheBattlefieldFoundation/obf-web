import Image from 'next/image'
import { Oswald } from 'next/font/google'

const oswald = Oswald({ weight: ['600'], subsets: ['latin'] })

interface Props {
  className?: string
  // default: green logo. light: cream logo. white: white logo, for dark or
  // green backgrounds.
  variant?: 'light' | 'default' | 'white'
}

const LOGOS = {
  default: '/obf_logo.png',
  light: '/obf_logo_light.png',
  white: '/obf_logo_white.png',
}

export default function Title({ className, variant = 'default' }: Props) {
  return (
    <a className="flex items-center gap-2" href="/">
      <Image
        priority
        className="inline"
        src={LOGOS[variant]}
        alt="Off the Battlefield Foundation logo"
        width="48"
        height="48"
      />
      <span
        className={`${oswald.className} text-2xl uppercase tracking-wide ${className ?? ''}`}
      >
        Off the Battlefield Foundation
      </span>
    </a>
  )
}
