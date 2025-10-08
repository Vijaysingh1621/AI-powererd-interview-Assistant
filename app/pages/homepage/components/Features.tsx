"use client"

import { Brain, MessageSquare, Target, Shield, Clock, Users } from "lucide-react"
import { Card, CardHeader, CardContent } from "@/components/ui/card"

const CardDecorator = ({ children }: { children: React.ReactNode }) => (
  <div
    aria-hidden
    className="relative mx-auto size-36 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"
  >
    <div className="absolute inset-0 [--border:black] dark:[--border:white] bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:24px_24px] opacity-10" />
    <div className="bg-background absolute inset-0 m-auto flex size-12 items-center justify-center border-t border-l border-orange-200">
      {children}
    </div>
  </div>
)

const features = [
  {
    icon: <Brain className="size-6 text-orange-500" aria-hidden />,
    title: "AI-Powered Answers",
    description: "Get instant, intelligent responses to complex interview questions using advanced AI technology.",
  },
  {
    icon: <MessageSquare className="size-6 text-orange-500" aria-hidden />,
    title: "Real-time Assistance",
    description: "Live support during interviews with context-aware suggestions and prompts.",
  },
  {
    icon: <Target className="size-6 text-orange-500" aria-hidden />,
    title: "Practice Mode",
    description: "Prepare with mock interviews and personalized feedback to improve your performance.",
  },
  {
    icon: <Shield className="size-6 text-orange-500" aria-hidden />,
    title: "Secure & Private",
    description: "Your data is encrypted and secure. We prioritize your privacy and confidentiality.",
  },
  {
    icon: <Clock className="size-6 text-orange-500" aria-hidden />,
    title: "24/7 Availability",
    description: "Access BlitzQ anytime, anywhere. Perfect for interviews across different time zones.",
  },
  {
    icon: <Users className="size-6 text-orange-500" aria-hidden />,
    title: "Multi-Industry Support",
    description: "Specialized knowledge base covering tech, finance, healthcare, and more industries.",
  },
]

export const Features = () => {
  return (
    <section className="bg-muted/50 py-16 md:py-32 dark:bg-transparent">
      <div className="@container mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl">
            Why Choose <span className="text-orange-500">BlitzQ</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Transform your interview experience with AI-powered assistance that helps you succeed in any interview scenario.
          </p>
        </div>
        <Card className="@min-4xl:max-w-full @min-4xl:grid-cols-3 @min-4xl:divide-x @min-4xl:divide-y-0 mx-auto mt-8 grid max-w-4xl grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-hidden shadow-zinc-950/5 border-orange-200 md:mt-16" id="features">
          {features.map((feature, index) => (
            <div key={index} className="group shadow-zinc-950/5">
              <CardHeader className="pb-3">
                <CardDecorator>
                  {feature.icon}
                </CardDecorator>
                <h3 className="mt-6 font-medium">{feature.title}</h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </div>
          ))}
        </Card>
      </div>
    </section>
  )
}