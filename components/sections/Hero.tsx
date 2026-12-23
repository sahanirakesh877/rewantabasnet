import Image from "next/image";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <HeroCarousel>
      <article
        className="relative min-h-[calc(100svh-65px)] lg:min-h-svh w-full min-w-full shrink-0 bg-[#eaf5fc]"
        aria-label="Rewanta Basnet"
      >
        <Container className="relative z-10 flex min-h-[calc(100svh-65px)] lg:min-h-svh flex-col">
          <div className="relative flex flex-1 items-center py-12 md:py-16">
            <div className="flex w-full flex-col gap-8 lg:block">
              <div className="relative max-w-[570px]">
                <div className="invisible hidden lg:block" aria-hidden="true">
                  <HeroCopyAnchor />
                </div>
                <div className="hero-enter lg:absolute lg:inset-x-0 lg:top-0">
                  <p className="mb-4 text-[13px] font-bold tracking-[0.16em] text-cta uppercase sm:text-[14px]">
                    REWANTA BASNET
                  </p>
                  <h1 className="tracking-[-0.055em]">
                    <span className="block text-[36px] leading-[1.08] font-semibold text-ink sm:text-[44px] md:text-[52px] lg:text-[58px]">
                      Your next move,
                    </span>
                    <span className="block text-[46px] leading-[1] font-extrabold text-cta sm:text-[58px] md:text-[68px] lg:text-[76px]">
                      made simpler.
                    </span>
                  </h1>
                  <p className="mt-5 max-w-[40ch] text-[15px] leading-[1.65] text-body sm:text-[17px]">
                    Clear, personal guidance for buying, refinancing or investing across Tasmania and Brisbane.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
                    <Button href="/quote" size="xs">
                      Claim your free quote
                    </Button>
                    <span className="max-md:hidden">
                      <Button href="/services" variant="outline" size="xs" className="bg-white">
                        Explore Our Services
                      </Button>
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative mx-auto flex h-[320px] w-full max-w-[380px] items-end justify-center sm:h-[400px] lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:h-full lg:max-w-[520px]">
                <span
                  className="absolute bottom-0 left-1/2 z-0 h-8 w-[82%] -translate-x-1/2 rounded-[50%] bg-[#17202b]/35 blur-xl"
                  aria-hidden="true"
                />
                <span
                  className="absolute bottom-1 left-1/2 z-0 h-2.5 w-[60%] -translate-x-1/2 rounded-[50%] bg-[#17202b]/25 blur-md"
                  aria-hidden="true"
                />
                <Image
                  src="/director-hero-hd.png"
                  alt="Rewanta Basnet, mortgage broker serving Tasmania and Brisbane"
                  width={1143}
                  height={1376}
                  className="relative z-10 h-full w-auto max-h-full object-contain object-bottom"
                  sizes="(min-width: 1024px) 40vw, 80vw"
                  priority
                  fetchPriority="high"
                  quality={90}
                />
              </div>
            </div>
          </div>
        </Container>
      </article>

      <article
        className="relative min-h-[calc(100svh-65px)] lg:min-h-svh w-full min-w-full shrink-0"
        aria-label="Home loans"
      >
        <div className="absolute inset-0">
          <Image
            src="/hero-home-banner-v2.png"
            alt="A welcoming modern Australian family home"
            fill
            className="object-cover object-center"
            sizes="100vw"
            quality={60}
          />
          <div className="absolute inset-y-0 left-0 w-[88%] bg-gradient-to-r from-[#eaf5fc]/95 via-[#eaf5fc]/80 to-transparent md:w-[68%]" />
        </div>

        <Container className="relative z-10 flex min-h-[calc(100svh-65px)] lg:min-h-svh flex-col">
          <div className="relative flex flex-1 items-center py-12 md:py-16">
            <div className="max-w-[570px]">
              <HomeLoansCopy />
            </div>
          </div>
        </Container>
      </article>
    </HeroCarousel>
  );
}

function HeroCopyAnchor() {
  return (
    <>
      <p className="mb-4 text-[13px] font-bold tracking-[0.16em] uppercase sm:text-[14px]">REWANTA BASNET</p>
      <p className="tracking-[-0.055em]">
        <span className="block text-[36px] leading-[1.08] font-semibold sm:text-[44px] md:text-[52px] lg:text-[58px]">
          Your next move,
        </span>
        <span className="block text-[46px] leading-[1] font-extrabold sm:text-[58px] md:text-[68px] lg:text-[76px]">
          made simpler.
        </span>
      </p>
      <p className="mt-5 max-w-[40ch] text-[15px] leading-[1.65] sm:text-[17px]">
        Clear, personal guidance for buying, refinancing or investing across Tasmania and Brisbane.
      </p>
      <div className="mt-6 h-7 sm:mt-8 sm:h-8" />
    </>
  );
}

function HomeLoansCopy() {
  return (
    <>
      <p className="mb-4 text-[13px] font-bold tracking-[0.16em] text-cta uppercase sm:text-[14px]">
        REWANTA BASNET
      </p>
      <h2 className="tracking-[-0.055em]">
        <span className="block text-[36px] leading-[1.08] font-semibold text-ink sm:text-[44px] md:text-[52px] lg:text-[58px]">
          Home loans,
        </span>
        <span className="block text-[46px] leading-[1] font-extrabold text-cta sm:text-[58px] md:text-[68px] lg:text-[76px]">
          made clearer.
        </span>
      </h2>
      <p className="mt-5 max-w-[40ch] text-[15px] leading-[1.65] text-body sm:text-[17px]">
        Straightforward guidance to help you buy with confidence and choose a loan that fits.
      </p>
      <div className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
        <Button href="/quote" size="xs">
          Get a Free Quote
        </Button>
        <span className="max-md:hidden">
          <Button href="/services" variant="outline" size="xs" className="bg-white">
            Explore Our Services
          </Button>
        </span>
      </div>
    </>
  );
}
