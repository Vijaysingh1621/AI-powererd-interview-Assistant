'use client'

import React from 'react'
import { 
  Calendar, 
  TrendingUp, 
  Users, 
  Clock, 
  Zap, 
  CheckCircle, 
  AlertCircle, 
  BarChart3,
  Target,
  Award,
  CreditCard
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/supabase/auth-context'
import { useCredits } from '@/lib/hooks/useCredits'

export function DashboardOverview() {
  const { user, profile } = useAuth()
  const { credits } = useCredits()

  const stats = [
    {
      title: "Available Credits",
      value: credits?.current_credits?.toString() || "0",
      change: credits?.current_credits && credits.current_credits > 5 ? "Good balance" : "Low balance",
      trend: credits?.current_credits && credits.current_credits > 5 ? "up" : "down",
      icon: CreditCard,
      color: "orange"
    },
    {
      title: "Total Interviews",
      value: "0", // This would come from interviews table
      change: "Getting started",
      trend: "up",
      icon: Users,
      color: "green"
    },
    {
      title: "Profile Complete",
      value: profile?.is_onboarding_complete ? "100%" : "50%",
      change: profile?.is_onboarding_complete ? "Complete" : "Needs completion",
      trend: profile?.is_onboarding_complete ? "up" : "down",
      icon: CheckCircle,
      color: "blue"
    },
    {
      title: "AI Assists",
      value: credits?.credits_used?.toString() || "0",
      change: "Credits used",
      trend: "up",
      icon: Zap,
      color: "orange"
    }
  ]

  const recentInterviews = [
    {
      company: "Google",
      position: "Senior Frontend Developer",
      date: "Today, 2:00 PM",
      status: "upcoming",
      duration: "60 min"
    },
    {
      company: "Microsoft",
      position: "Product Manager",
      date: "Yesterday",
      status: "completed",
      duration: "45 min"
    },
    {
      company: "Amazon",
      position: "Software Engineer",
      date: "2 days ago",
      status: "completed",
      duration: "50 min"
    }
  ]

  const quickActions = [
    { title: "Start New Interview", icon: Zap, color: "orange" },
    { title: "Schedule Interview", icon: Calendar, color: "blue" },
    { title: "View Analytics", icon: BarChart3, color: "green" },
    { title: "Practice Session", icon: Target, color: "purple" }
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-2xl p-6 border border-orange-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Welcome back, {profile?.name?.split(' ')[0] || user?.email?.split('@')[0] || 'there'}! 👋
            </h1>
            <p className="text-gray-600">
              You have 3 interviews scheduled today. Let's make them count!
            </p>
          </div>
          <div className="hidden md:block">
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              <Zap className="w-4 h-4 mr-2" />
              Start Interview
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className={`text-sm flex items-center mt-2 ${
                    stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <TrendingUp className={`w-4 h-4 mr-1 ${
                      stat.trend === 'down' ? 'rotate-180' : ''
                    }`} />
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  stat.color === 'orange' ? 'bg-orange-100' :
                  stat.color === 'green' ? 'bg-green-100' :
                  stat.color === 'blue' ? 'bg-blue-100' : 'bg-gray-100'
                }`}>
                  <Icon className={`w-6 h-6 ${
                    stat.color === 'orange' ? 'text-orange-600' :
                    stat.color === 'green' ? 'text-green-600' :
                    stat.color === 'blue' ? 'text-blue-600' : 'text-gray-600'
                  }`} />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Interviews */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Interviews</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="space-y-4">
            {recentInterviews.map((interview, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    interview.status === 'upcoming' ? 'bg-orange-100' : 'bg-green-100'
                  }`}>
                    {interview.status === 'upcoming' ? (
                      <Clock className="w-5 h-5 text-orange-600" />
                    ) : (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{interview.company}</p>
                    <p className="text-sm text-gray-600">{interview.position}</p>
                    <p className="text-xs text-gray-500">{interview.date} • {interview.duration}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  interview.status === 'upcoming' 
                    ? 'bg-orange-100 text-orange-700' 
                    : 'bg-green-100 text-green-700'
                }`}>
                  {interview.status}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon
              return (
                <button
                  key={index}
                  className="p-4 bg-gray-50 hover:bg-gray-100 rounded-lg text-left transition-colors group"
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${
                    action.color === 'orange' ? 'bg-orange-100 group-hover:bg-orange-200' :
                    action.color === 'blue' ? 'bg-blue-100 group-hover:bg-blue-200' :
                    action.color === 'green' ? 'bg-green-100 group-hover:bg-green-200' :
                    'bg-purple-100 group-hover:bg-purple-200'
                  }`}>
                    <Icon className={`w-5 h-5 ${
                      action.color === 'orange' ? 'text-orange-600' :
                      action.color === 'blue' ? 'text-blue-600' :
                      action.color === 'green' ? 'text-green-600' :
                      'text-purple-600'
                    }`} />
                  </div>
                  <p className="font-medium text-gray-900 text-sm">{action.title}</p>
                </button>
              )
            })}
          </div>
        </Card>
      </div>

      {/* Performance Insights */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Performance Insights</h3>
          <Button variant="outline" size="sm">View Details</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Award className="w-8 h-8 text-orange-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Top Performer</h4>
            <p className="text-sm text-gray-600">You're in the top 10% of users this month!</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Improvement</h4>
            <p className="text-sm text-gray-600">Your success rate improved by 15% this week</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-1">Goal Progress</h4>
            <p className="text-sm text-gray-600">8/10 interviews completed this month</p>
          </div>
        </div>
      </Card>
    </div>
  )
}