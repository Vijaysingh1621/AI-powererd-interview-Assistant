"use client"

import {
  Header,
  HeroContent,
  ClientLogos,
  Features,
  Footer,
  BackgroundEffects,
  LoadingScreen,
  Pricing,
  HowItWorks,
  Testimonials,
  About,
  CallToAction
} from "./index"

export default function BlitzQWebsite() {
  return (
    <LoadingScreen>
      <Header />
      <main className="overflow-hidden">
        <BackgroundEffects />
        <HeroContent />
        <HowItWorks />
        <Features />
        <Testimonials />
        <ClientLogos />
        <Pricing />
        <CallToAction />
        <About />
      </main>
      <Footer />
    </LoadingScreen>
  )
}