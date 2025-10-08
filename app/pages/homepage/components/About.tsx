"use client"

import { LinkedinIcon, TwitterIcon, GithubIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export const About = () => {
  return (
    <section className="py-16 md:py-32" id="about">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl mb-4">
            About <span className="text-orange-500">BlitzQ</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Founded with a mission to democratize interview success, BlitzQ combines cutting-edge AI technology 
            with deep understanding of hiring processes to level the playing field for all job seekers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-semibold mb-6">Our Mission</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                At BlitzQ, we believe that everyone deserves equal access to career opportunities. 
                Interview anxiety, lack of preparation resources, and unfamiliarity with interview formats 
                shouldn't stand between talented individuals and their dream jobs.
              </p>
              <p>
                Our AI-powered platform provides personalized, real-time assistance that adapts to each 
                industry and role, ensuring that your skills and potential shine through in every interview.
              </p>
              <p>
                We've helped over 10,000 professionals across various industries land their ideal positions, 
                with an average 73% increase in interview success rates.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-orange-600/20 rounded-2xl blur-3xl"></div>
            <Card className="relative bg-white/80 backdrop-blur-sm border-orange-200">
              <CardContent className="p-8">
                <div className="text-center">
                  <div className="mb-6">
                    <div className="w-24 h-24 mx-auto bg-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">
                      VS
                    </div>
                    <h4 className="text-xl font-semibold">Vijay Singh</h4>
                    <p className="text-muted-foreground">Founder & CEO</p>
                  </div>
                  
                  <div className="space-y-3 text-sm text-muted-foreground mb-6">
                    <p>
                      Former Software Engineer at top tech companies with 8+ years of experience 
                      in both sides of the interview table.
                    </p>
                    <p>
                      After witnessing countless talented candidates struggle with interview anxiety 
                      and preparation, Vijay founded BlitzQ to bridge the gap between potential and opportunity.
                    </p>
                    <p>
                      "Every great professional deserves a great opportunity. BlitzQ ensures that 
                      interview performance never becomes a barrier to career success."
                    </p>
                  </div>
                  
                  <div className="flex justify-center gap-3">
                    <Button variant="outline" size="sm" className="p-2">
                      <LinkedinIcon className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="p-2">
                      <TwitterIcon className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="p-2">
                      <GithubIcon className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-orange-500 mb-2">
              10,000+
            </div>
            <p className="text-muted-foreground text-sm">Interviews Assisted</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-500 mb-2">
              73%
            </div>
            <p className="text-muted-foreground text-sm">Success Rate Increase</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-500 mb-2">
              500+
            </div>
            <p className="text-muted-foreground text-sm">Companies Covered</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-500 mb-2">
              50+
            </div>
            <p className="text-muted-foreground text-sm">Industries Supported</p>
          </div>
        </div>
      </div>
    </section>
  )
}