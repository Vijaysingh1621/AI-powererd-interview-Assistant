'use client'

import React, { useState } from 'react'
import { 
  Sidebar,
  TopBar,
  DashboardOverview,
  InterviewHistory,
  Analytics,
  Settings,
  Profile,
  ProfileView,
  SettingsView,
  AIAssistant,
  UpcomingInterviews,
  PerformanceMetrics
} from './components'

type DashboardView = 'overview' | 'history' | 'analytics' | 'settings' | 'profile' | 'ai-assistant' | 'upcoming' | 'metrics'

export default function Dashboard() {
  const [currentView, setCurrentView] = useState<DashboardView>('overview')
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  const renderCurrentView = () => {
    switch (currentView) {
      case 'overview':
        return <DashboardOverview />
      case 'history':
        return <InterviewHistory />
      case 'analytics':
        return <Analytics />
      case 'settings':
        return <SettingsView />
      case 'profile':
        return <ProfileView />
      case 'ai-assistant':
        return <AIAssistant />
      case 'upcoming':
        return <UpcomingInterviews />
      case 'metrics':
        return <PerformanceMetrics />
      default:
        return <DashboardOverview />
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        isMobileOpen={isMobileSidebarOpen}
        setIsMobileOpen={setIsMobileSidebarOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <TopBar
          onMobileSidebarToggle={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
        />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {renderCurrentView()}
        </main>
      </div>
    </div>
  )
}
