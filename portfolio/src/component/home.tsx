// import { MaxWidthWrapper } from './max-width-wrapper'
import { MaxWidthWrapper } from './max-width-wrapper'
import { Button } from './ui/button'

const Home = () => {
  return (
    <section className="w-full mt-20">
      <MaxWidthWrapper className="flex flex-col items-center justify-center gap-y-[41px]">
        <div className="w-[213px] aspect-square rounded-full grid place-items-center bg-gradient-to-br from-[#FF8660] to-[#8000FF]">
          {/* <img src="/images/logo.png" alt="Logo" className="w-3/4 h-3/4 object-contain" /> */}
        </div>

        <h1 className="text-white text-5xl font-extrabold text-center">
          I do code and <br />
          make content{' '}
          <span className="bg-gradient-to-r from-[#FF8660] to-[#8000FF] bg-clip-text text-transparent">
            about it!
          </span>
        </h1>

        <p className="text-center text-sm text-[#C5C5C5]">
          I am a seasoned full-stack software engineer with over <br />8 years
          of professional experience, specializing in backend development.{' '}
          <br />
          My expertise lies in crafting robust and scalable SaaS-based
          <br />
          architectures on the Amazon AWS platform.
        </p>

        <div className="flex gap-x-8">
          <Button label="Get In Touch" />
          <Button label="Download CV" isOutline />
        </div>
      </MaxWidthWrapper>

      {/* <MaxWidthWrapper></MaxWidthWrapper> */}
    </section>
  )
}

export { Home }
