"use client"

import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export const CallToAction = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Card className="relative overflow-hidden bg-gradient-to-r from-orange-500 to-orange-600 border-0">
          <div className="absolute inset-0 bg-grid-white/10 bg-[length:20px_20px] opacity-20"></div>
          <div className="relative px-8 py-16 md:px-16 md:py-20 text-center text-white">
            <div className="mx-auto max-w-3xl">
              <div className="mb-6">
                <Sparkles className="mx-auto h-16 w-16 text-yellow-300" />
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Ace Your Next Interview?
              </h2>
              
              <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
                Join thousands of professionals who've already landed their dream jobs with BlitzQ's AI-powered interview assistance.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  size="lg" 
                  className="bg-white text-orange-600 hover:bg-orange-50 px-8 py-3 text-lg font-semibold"
                >
                  Start Your Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-orange-600 px-8 py-3 text-lg font-semibold"
                >
                  Watch Demo
                </Button>
              </div>
              
              <div className="mt-8 text-orange-100 text-sm">
                <p>✓ 14-day free trial • ✓ No credit card required • ✓ Cancel anytime</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}