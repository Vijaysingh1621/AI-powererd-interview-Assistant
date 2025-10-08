"use client"

import { Upload, Brain, MessageCircle, Trophy } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const steps = [
  {
    step: 1,
    icon: <Upload className="w-8 h-8" />,
    title: "Upload Job Description",
    description: "Simply paste the job description or company details to customize AI responses for your specific role."
  },
  {
    step: 2,
    icon: <Brain className="w-8 h-8" />,
    title: "AI Analysis & Preparation",
    description: "Our AI analyzes the role requirements and prepares industry-specific questions and optimal answers."
  },
  {
    step: 3,
    icon: <MessageCircle className="w-8 h-8" />,
    title: "Real-time Assistance",
    description: "During your interview, get instant AI-powered suggestions and answers delivered discretely to your device."
  },
  {
    step: 4,
    icon: <Trophy className="w-8 h-8" />,
    title: "Land Your Dream Job",
    description: "Impress interviewers with confident, well-structured responses and secure your ideal position."
  }
]

export const HowItWorks = () => {
  return (
    <section className="py-16 md:py-32" id="how-it-works">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-balance text-4xl font-semibold lg:text-5xl mb-4">
            How <span className="text-orange-500">BlitzQ</span> Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Four simple steps to transform your interview performance and land your dream job.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-orange-200 to-orange-300 z-0" />
              )}
              
              <Card className="relative z-10 h-full hover:shadow-lg transition-shadow duration-300 border-orange-100">
                <CardContent className="p-6 text-center">
                  <div className="mb-6">
                    <div className="w-16 h-16 mx-auto bg-orange-500 rounded-full flex items-center justify-center text-white mb-4">
                      {step.icon}
                    </div>
                    <div className="w-8 h-8 mx-auto bg-white border-2 border-orange-500 rounded-full flex items-center justify-center text-orange-500 font-bold text-sm -mt-2">
                      {step.step}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-medium">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            Average 73% increase in interview success rate
          </div>
        </div>
      </div>
    </section>
  )
}