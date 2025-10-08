"use client"

import {
  Header,
  HeroContent,
  ClientLogos,
  Features,
  Footer,
  BackgroundEffects,
  LoadingScreen
} from "./index"

export default function SoftwareDevelopmentWebsite() {
  return (
    <LoadingScreen>
      <Header />
      <main className="overflow-hidden">
        <BackgroundEffects />
        <HeroContent />
        <ClientLogos />
        <Features />
      </main>
      <Footer />
    </LoadingScreen>
  )
}