"use client"

import { Check, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card"

const pricingPlans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "Perfect for getting started with interview preparation",
    features: [
      "5 practice interviews per month",
      "Basic AI responses",
      "Common interview questions",
      "Email support",
      "Basic analytics"
    ],
    buttonText: "Get Started Free",
    buttonVariant: "outline" as const,
    popular: false
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "Advanced features for serious job seekers",
    features: [
      "Unlimited practice interviews",
      "Advanced AI with industry-specific knowledge",
      "Real-time interview assistance",
      "Custom question banks",
      "Detailed performance analytics",
      "Priority support",
      "Interview recording & playback"
    ],
    buttonText: "Start Pro Trial",
    buttonVariant: "default" as const,
    popular: true
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "/month",
    description: "Comprehensive solution for teams and organizations",
    features: [
      "Everything in Pro",
      "Team management dashboard",
      "Custom AI training",
      "API access",
      "SSO integration",
      "Dedicated account manager",
      "Advanced security & compliance",
      "Custom integrations"
    ],
    buttonText: "Contact Sales",
    buttonVariant: "outline" as const,
    popular: false
  }
]

export const Pricing = () => {
  return (
    <section className="py-16 md:py-32 bg-gradient-to-b from-background to-muted/20" id="pricing">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl mb-4">
            Simple, Transparent <span className="text-orange-500">Pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your interview preparation needs. Upgrade or downgrade at any time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden ${
                plan.popular 
                  ? 'border-2 border-orange-500 shadow-lg shadow-orange-500/25 scale-105' 
                  : 'border border-border'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-orange-500 text-white text-center py-2 text-sm font-medium">
                  <Star className="inline-block w-4 h-4 mr-1" />
                  Most Popular
                </div>
              )}
              
              <CardHeader className={`text-center ${plan.popular ? 'pt-12' : 'pt-6'}`}>
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1 mt-4">
                  <span className="text-5xl font-bold text-orange-500">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="text-muted-foreground mt-2">{plan.description}</p>
              </CardHeader>

              <CardContent className="px-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="px-6 pb-6">
                <Button 
                  variant={plan.buttonVariant} 
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-orange-500 hover:bg-orange-600' 
                      : ''
                  }`}
                  size="lg"
                >
                  {plan.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            All plans include a 14-day free trial. No credit card required.
          </p>
        </div>
      </div>
    </section>
  )
}