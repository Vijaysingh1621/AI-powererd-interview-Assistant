"use client"

import * as React from "react"
import { Menu, X, User, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BlitzQLogo } from "@/components/ui/BlitzQLogo"
import { cn } from "@/lib/utils"
import { useOptimizedScroll } from "./hooks"
import { useAuth } from "@/lib/supabase/auth-context"
import { AuthModal } from "@/components/auth/AuthModal"
import { OnboardingModal } from "@/components/auth/OnboardingModal"
import { BlitzQLoader } from "@/components/ui/BlitzQLoader"
import { useRouter } from "next/navigation"

const menuItems = [
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
  { name: "How it Works", href: "#how-it-works" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
]

export const Header = () => {
  const [menuState, setMenuState] = React.useState(false)
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [showAuthModal, setShowAuthModal] = React.useState(false)
  const [showOnboarding, setShowOnboarding] = React.useState(false)
  const [authMode, setAuthMode] = React.useState<'signin' | 'signup'>('signin')
  
  const { user, profile, loading, signOut } = useAuth()
  const router = useRouter()

  useOptimizedScroll(() => {
    setIsScrolled(window.scrollY > 50)
  })

  // Check if user needs onboarding
  React.useEffect(() => {
    if (user && profile && !profile.is_onboarding_complete) {
      setShowOnboarding(true)
    }
  }, [user, profile])

  const toggleMenu = React.useCallback(() => {
    setMenuState(prev => !prev)
  }, [])

  const handleSignIn = () => {
    setAuthMode('signin')
    setShowAuthModal(true)
  }

  const handleSignUp = () => {
    setAuthMode('signup')
    setShowAuthModal(true)
  }

  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  const handleDashboard = () => {
    router.push('/dashboard')
  }

  const handleOnboardingComplete = () => {
    setShowOnboarding(false)
    router.push('/dashboard')
  }

  return (
    <header>
      <nav data-state={menuState && "active"} className="fixed z-20 w-full px-2 group">
        <div
          className={cn(
            "mx-auto mt-1 max-w-7xl px-4 transition-all duration-300 lg:px-8",
            isScrolled && "bg-background/50 max-w-7xl rounded-2xl border backdrop-blur-lg lg:px-4",
          )}
        >
          <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-0">
            <div className="flex w-full justify-between lg:w-auto">
              <a href="/" aria-label="home" className="flex items-center space-x-2">
                <BlitzQLogo width={32} height={32} showText={true} />
              </a>

              <button
                onClick={toggleMenu}
                aria-label={menuState ? "Close Menu" : "Open Menu"}
                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden"
              >
                <Menu className="group-data-[state=active]:rotate-180 group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                <X className="group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
              </button>
            </div>

            <div className="absolute inset-0 m-auto hidden size-fit lg:block">
              <ul className="flex gap-8 text-sm">
                {menuItems.map((item, index) => (
                  <li key={index}>
                    <a
                      href={item.href}
                      className="text-muted-foreground hover:text-accent-foreground block duration-150"
                    >
                      <span>{item.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-background group-data-[state=active]:block lg:group-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl shadow-zinc-300/20 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent dark:shadow-none dark:lg:bg-transparent">
              <div className="lg:hidden">
                <ul className="space-y-6 text-base">
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <a
                        href={item.href}
                        className="text-muted-foreground hover:text-accent-foreground block duration-150"
                      >
                        <span>{item.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
                {loading ? (
                  <BlitzQLoader size="sm" message="Loading..." />
                ) : user ? (
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleDashboard}
                      className="flex items-center space-x-2"
                    >
                      <User className="w-4 h-4" />
                      <span className="hidden sm:inline">
                        {profile?.name || user.email?.split('@')[0] || 'Dashboard'}
                      </span>
                      <span className="sm:hidden">Dashboard</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleSignOut}
                      className="flex items-center space-x-2"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="hidden sm:inline">Sign Out</span>
                    </Button>
                  </div>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleSignIn}
                      className={cn(isScrolled && "lg:hidden")}
                    >
                      <span>Sign In</span>
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleSignUp}
                      className={cn(
                        isScrolled
                          ? "lg:inline-flex bg-orange-500 hover:bg-orange-600"
                          : "hidden bg-orange-500 hover:bg-orange-600",
                      )}
                    >
                      <span>Try Free</span>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        defaultTab={authMode}
      />
      
      {/* Onboarding Modal */}
      <OnboardingModal
        isOpen={showOnboarding}
        onComplete={handleOnboardingComplete}
      />
    </header>
  )
}