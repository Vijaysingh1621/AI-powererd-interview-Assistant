'use client'

import React from "react";
import { useAuth } from "@/lib/supabase/auth-context";
import { OnboardingModal } from "@/components/auth/OnboardingModal";
import Dashboard from "../pages/dashboard-screen/dashboard";
import { BlitzQFullScreenLoader } from "@/components/ui/BlitzQLoader";
import { useRouter } from "next/navigation";

const DashboardPage = () => {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [showOnboarding, setShowOnboarding] = React.useState(false);

  React.useEffect(() => {
    if (!loading && !user) {
      // Redirect to home if not authenticated
      router.push('/?auth=signin');
    } else if (user && profile && !profile.is_onboarding_complete) {
      setShowOnboarding(true);
    }
  }, [user, profile, loading, router]);

  if (loading) {
    return <BlitzQFullScreenLoader message="Loading your dashboard..." />;
  }

  if (!user) {
    return null; // Will redirect via useEffect
  }

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
  };

  return (
    <>
      <Dashboard />
      
      {/* Onboarding Modal */}
      <OnboardingModal
        isOpen={showOnboarding}
        onComplete={handleOnboardingComplete}
      />
    </>
  );
};

export default DashboardPage;