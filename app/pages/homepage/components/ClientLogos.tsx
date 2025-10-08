"use client"

import { ChevronRight } from "lucide-react"
import { AnimatedGroup } from "./AnimatedGroup"
import { OptimizedImage } from "./OptimizedImage"

const transitionVariants = {
  item: {
    hidden: {
      opacity: 0,
      filter: "blur(12px)",
      y: 12,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        type: "spring",
        bounce: 0.3,
        duration: 1.5,
      },
    },
  },
}

const companyLogos = [
  { src: "https://html.tailus.io/blocks/customers/google.svg", alt: "Google", height: "20" },
  { src: "https://html.tailus.io/blocks/customers/microsoft.svg", alt: "Microsoft", height: "20" },
  { src: "https://html.tailus.io/blocks/customers/apple.svg", alt: "Apple", height: "24" },
  { src: "https://html.tailus.io/blocks/customers/netflix.svg", alt: "Netflix", height: "16" },
  { src: "https://html.tailus.io/blocks/customers/amazon.svg", alt: "Amazon", height: "20" },
  { src: "https://html.tailus.io/blocks/customers/meta.svg", alt: "Meta", height: "20" },
  { src: "https://html.tailus.io/blocks/customers/tesla.svg", alt: "Tesla", height: "16" },
  { src: "https://html.tailus.io/blocks/customers/uber.svg", alt: "Uber", height: "20" },
]

export const ClientLogos = () => {
  return (
    <AnimatedGroup
      variants={{
        container: {
          visible: {
            transition: {
              staggerChildren: 0.05,
              delayChildren: 0.75,
            },
          },
        },
        ...transitionVariants,
      }}
    >
      <section className="bg-background pb-16 pt-16 md:pb-32">
        <div className="group relative m-auto max-w-5xl px-6">
          <div className="absolute inset-0 z-10 flex scale-95 items-center justify-center opacity-0 duration-500 group-hover:scale-100 group-hover:opacity-100">
            <a href="#pricing" className="block text-sm duration-150 hover:opacity-75 text-orange-600">
              <span>Our Users Got Hired At</span>
              <ChevronRight className="ml-1 inline-block size-3" />
            </a>
          </div>
          <div className="group-hover:blur-xs mx-auto mt-12 grid max-w-2xl grid-cols-4 gap-x-12 gap-y-8 transition-all duration-500 group-hover:opacity-50 sm:gap-x-16 sm:gap-y-14">
            {companyLogos.map((logo, index) => (
              <div key={index} className="flex">
                <OptimizedImage
                  className={`mx-auto w-fit dark:invert opacity-60 ${logo.height === "28" ? "h-7" : logo.height === "24" ? "h-6" : logo.height === "20" ? "h-5" : "h-4"}`}
                  src={logo.src}
                  alt={logo.alt}
                  height={logo.height}
                  width="auto"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedGroup>
  )
}