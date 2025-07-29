// import { MaxWidthWrapper } from './max-width-wrapper'

import { MaxWidthWrapper } from './max-width-wrapper'

// import { MaxWidthWrapper } from "./max-width-wrapper"

// import htmlLogo from '/html-logo.svg'

const NAV_LINKS = [
  {
    href: '#',
    label: 'home',
  },
  {
    href: '#projects',
    label: 'projects',
  },
  {
    href: '#experience',
    label: 'experience',
  },
  {
    href: '#contact',
    label: 'contact',
  },
]

// const STACKS = [htmlLogo]

const Navbar = () => {
  return (
    <nav className="w-screen h-[82px] bg-[#222222] shadow-black shadow">
      <MaxWidthWrapper className="flex items-center justify-between">
        <img
          src="/logo.svg"
          alt="logo"
          width={35}
          height={35}
          className="w-[80px] h-[80px]"
        />

        <div className="flex items-center gap-x-12">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-white text-lg font-semibold hover:text-gray-300 transition-colors capitalize duration-500"
            >
              {item.label}
            </a>
          ))}
        </div>
      </MaxWidthWrapper>

      {/* {STACKS.map((item) => (
        <img src={item} alt="stack" width={35} height={35} />
      ))} */}
    </nav>
  )
}

export { Navbar }

// routing
// package ====> react-router
// tanstack router
