'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { 
  User, 
  Briefcase, 
  Code, 
  Target, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2,
  Linkedin,
  Github,
  Globe,
  GraduationCap,
  Building2,
  Laptop
} from 'lucide-react'
import { useAuth } from '@/lib/supabase/auth-context'
import { BlitzQLogo } from '@/components/ui/BlitzQLogo'
import { BlitzQLoader } from '@/components/ui/BlitzQLoader'

interface OnboardingModalProps {
  isOpen: boolean
  onComplete: () => void
}

const EXPERIENCE_LEVELS = [
  { value: 'entry', label: 'Entry Level', description: '0-2 years', icon: GraduationCap },
  { value: 'junior', label: 'Junior', description: '1-3 years', icon: Laptop },
  { value: 'mid', label: 'Mid Level', description: '3-5 years', icon: Code },
  { value: 'senior', label: 'Senior', description: '5-8 years', icon: Briefcase },
  { value: 'lead', label: 'Lead/Principal', description: '8+ years', icon: Building2 },
]

const ROLE_CATEGORIES = [
  { value: 'frontend', label: 'Frontend Developer', skills: ['React', 'Vue', 'Angular', 'JavaScript', 'TypeScript', 'CSS'] },
  { value: 'backend', label: 'Backend Developer', skills: ['Node.js', 'Python', 'Java', 'C#', 'Go', 'Rust'] },
  { value: 'fullstack', label: 'Full Stack Developer', skills: ['React', 'Node.js', 'Python', 'JavaScript', 'TypeScript'] },
  { value: 'mobile', label: 'Mobile Developer', skills: ['React Native', 'Flutter', 'iOS', 'Android', 'Swift', 'Kotlin'] },
  { value: 'devops', label: 'DevOps Engineer', skills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform'] },
  { value: 'data', label: 'Data Scientist', skills: ['Python', 'R', 'SQL', 'Machine Learning', 'TensorFlow'] },
  { value: 'product', label: 'Product Manager', skills: ['Analytics', 'Strategy', 'User Research', 'Roadmapping'] },
  { value: 'design', label: 'Designer', skills: ['Figma', 'Adobe Creative Suite', 'UI/UX', 'Prototyping'] },
  { value: 'other', label: 'Other', skills: [] },
]

export function OnboardingModal({ isOpen, onComplete }: OnboardingModalProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    experienceLevel: '',
    skills: [] as string[],
    bio: '',
    linkedinUrl: '',
    githubUrl: '',
    websiteUrl: '',
  })

  const { user, refreshProfile } = useAuth()
  const supabase = createClient()
  const totalSteps = 4

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }))
  }

  const handleComplete = async () => {
    if (!user) return

    try {
      setLoading(true)

      // Update or insert user profile
      const { error } = await supabase
        .from('profiles')
        .upsert({
          user_id: user.id,
          name: formData.name,
          role: formData.role,
          experience_level: formData.experienceLevel,
          skills: formData.skills,
          bio: formData.bio || null,
          linkedin_url: formData.linkedinUrl || null,
          github_url: formData.githubUrl || null,
          website_url: formData.websiteUrl || null,
          is_onboarding_complete: true,
        })

      if (error) {
        throw error
      }

      // Initialize user credits (giving 3 free credits for new users)
      const { error: creditError } = await supabase
        .from('credits')
        .upsert({
          user_id: user.id,
          current_credits: 3,
          total_credits_purchased: 0,
          credits_used: 0,
        })

      if (creditError) {
        console.error('Error initializing credits:', creditError)
        // Don't throw here as profile creation is more important
      }

      // Add a transaction record for the free credits
      await supabase
        .from('credit_transactions')
        .insert({
          user_id: user.id,
          transaction_type: 'bonus',
          credits: 3,
          description: 'Welcome bonus - 3 free interview credits',
        })

      await refreshProfile()
      onComplete()
    } catch (error) {
      console.error('Error completing onboarding:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <Card className="w-full max-w-2xl mx-auto border-orange-200">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <BlitzQLogo width={56} height={56} showText={false} />
            </div>
            <CardTitle className="text-2xl font-bold text-orange-600">
              Welcome to BlitzQ! 🚀
            </CardTitle>
            <CardDescription>
              Let's set up your profile to personalize your interview experience
            </CardDescription>
            <div className="flex justify-center mt-4">
              <div className="flex space-x-2">
                {Array.from({ length: totalSteps }, (_, i) => (
                  <div
                    key={i}
                    className={`h-2 w-8 rounded-full ${
                      i + 1 <= currentStep ? 'bg-orange-500' : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <User className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Tell us about yourself</h3>
                  <p className="text-gray-600">Basic information to get started</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter your full name"
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Role Selection */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <Briefcase className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">What's your role?</h3>
                  <p className="text-gray-600">This helps us tailor interview questions for you</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {ROLE_CATEGORIES.map((role) => (
                    <button
                      key={role.value}
                      onClick={() => setFormData(prev => ({ ...prev, role: role.value }))}
                      className={`p-4 text-left border rounded-lg transition-all hover:border-orange-300 ${
                        formData.role === role.value
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-200'
                      }`}
                    >
                      <div className="font-medium">{role.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Experience Level */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <Target className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">What's your experience level?</h3>
                  <p className="text-gray-600">We'll adjust question difficulty accordingly</p>
                </div>
                <div className="space-y-3">
                  {EXPERIENCE_LEVELS.map((level) => {
                    const Icon = level.icon
                    return (
                      <button
                        key={level.value}
                        onClick={() => setFormData(prev => ({ ...prev, experienceLevel: level.value }))}
                        className={`w-full p-4 text-left border rounded-lg transition-all hover:border-orange-300 flex items-center ${
                          formData.experienceLevel === level.value
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-gray-200'
                        }`}
                      >
                        <Icon className="w-5 h-5 mr-3 text-orange-500" />
                        <div>
                          <div className="font-medium">{level.label}</div>
                          <div className="text-sm text-gray-600">{level.description}</div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Step 4: Skills and Profile */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <CheckCircle2 className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Skills & Profile</h3>
                  <p className="text-gray-600">Add your skills and optional profile links</p>
                </div>
                
                {/* Skills */}
                {formData.role && (
                  <div>
                    <Label className="text-sm font-medium">Skills (select all that apply)</Label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {ROLE_CATEGORIES.find(r => r.value === formData.role)?.skills.map((skill) => (
                        <button
                          key={skill}
                          onClick={() => handleSkillToggle(skill)}
                          type="button"
                        >
                          <Badge
                            variant={formData.skills.includes(skill) ? "default" : "outline"}
                            className={formData.skills.includes(skill) 
                              ? "bg-orange-500 hover:bg-orange-600" 
                              : "hover:bg-orange-50"
                            }
                          >
                            {skill}
                          </Badge>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bio */}
                <div>
                  <Label htmlFor="bio">Bio (optional)</Label>
                  <Textarea
                    id="bio"
                    value={formData.bio}
                    onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                    placeholder="Tell us a bit about yourself, your goals, or what you're looking for..."
                    className="mt-1 min-h-[80px]"
                  />
                </div>

                {/* Social Links */}
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label htmlFor="linkedin" className="flex items-center gap-2">
                      <Linkedin className="w-4 h-4" />
                      LinkedIn (optional)
                    </Label>
                    <Input
                      id="linkedin"
                      value={formData.linkedinUrl}
                      onChange={(e) => setFormData(prev => ({ ...prev, linkedinUrl: e.target.value }))}
                      placeholder="https://linkedin.com/in/yourprofile"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="github" className="flex items-center gap-2">
                      <Github className="w-4 h-4" />
                      GitHub (optional)
                    </Label>
                    <Input
                      id="github"
                      value={formData.githubUrl}
                      onChange={(e) => setFormData(prev => ({ ...prev, githubUrl: e.target.value }))}
                      placeholder="https://github.com/yourusername"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="website" className="flex items-center gap-2">
                      <Globe className="w-4 h-4" />
                      Personal Website (optional)
                    </Label>
                    <Input
                      id="website"
                      value={formData.websiteUrl}
                      onChange={(e) => setFormData(prev => ({ ...prev, websiteUrl: e.target.value }))}
                      placeholder="https://yourwebsite.com"
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between pt-6">
              <Button
                onClick={handlePrev}
                disabled={currentStep === 1}
                variant="outline"
                className="border-orange-300 text-orange-600 hover:bg-orange-50"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              
              {currentStep === totalSteps ? (
                <Button
                  onClick={handleComplete}
                  disabled={!formData.name || !formData.role || !formData.experienceLevel || loading}
                  className="bg-orange-500 hover:bg-orange-600"
                >
                  {loading ? (
                    <div className="flex items-center space-x-2">
                      <BlitzQLoader size="sm" message="" className="!space-y-0" />
                      <span>Setting up...</span>
                    </div>
                  ) : (
                    <>
                      Complete Setup
                      <CheckCircle2 className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  disabled={
                    (currentStep === 1 && !formData.name) ||
                    (currentStep === 2 && !formData.role) ||
                    (currentStep === 3 && !formData.experienceLevel)
                  }
                  className="bg-orange-500 hover:bg-orange-600"
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}