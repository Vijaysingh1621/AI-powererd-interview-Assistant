"use client"

import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Software Engineer",
    company: "Google",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    content: "BlitzQ helped me land my dream job at Google! The AI responses were incredibly accurate and gave me the confidence I needed during the technical interviews.",
    rating: 5
  },
  {
    name: "Michael Rodriguez",
    role: "Product Manager",
    company: "Microsoft",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    content: "The practice mode is incredible. I practiced for weeks and felt completely prepared. Got the PM role I wanted with a 40% salary increase!",
    rating: 5
  },
  {
    name: "Emily Watson",
    role: "Data Scientist",
    company: "Netflix",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    content: "As someone with interview anxiety, BlitzQ was a game-changer. The real-time assistance gave me the support I needed to showcase my skills effectively.",
    rating: 5
  },
  {
    name: "David Kim",
    role: "DevOps Engineer",
    company: "Amazon",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    content: "The industry-specific knowledge is outstanding. BlitzQ knew exactly what Amazon was looking for and helped me nail every question.",
    rating: 5
  },
  {
    name: "Jessica Thompson",
    role: "UX Designer",
    company: "Apple",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    content: "I was skeptical at first, but BlitzQ exceeded all expectations. The AI responses felt natural and helped me stand out from other candidates.",
    rating: 5
  },
  {
    name: "Alex Johnson",
    role: "Security Engineer",
    company: "Meta",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    content: "BlitzQ's security and privacy features gave me peace of mind. Landed my security engineer role at Meta with confidence!",
    rating: 5
  }
]

export const Testimonials = () => {
  return (
    <section className="py-16 md:py-32 bg-gradient-to-b from-muted/20 to-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl mb-4">
            Success <span className="text-orange-500">Stories</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of professionals who landed their dream jobs with BlitzQ's AI-powered interview assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold text-orange-500">4.9/5</div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span>Average rating</span>
            </div>
            <div className="text-2xl font-bold text-orange-500">10,000+ <span className="text-sm font-normal text-muted-foreground">successful interviews</span></div>
            <div className="text-2xl font-bold text-orange-500">73% <span className="text-sm font-normal text-muted-foreground">success rate increase</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}