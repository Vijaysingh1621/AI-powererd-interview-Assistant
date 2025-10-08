'use client'

import React, { useState } from 'react'
import { 
  Target, 
  TrendingUp, 
  Award, 
  Clock,
  Brain,
  CheckCircle,
  AlertTriangle,
  Star,
  BarChart3,
  Calendar,
  Trophy
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export function PerformanceMetrics() {
  const [timeframe, setTimeframe] = useState('month')

  const overallMetrics = [
    {
      title: "Overall Score",
      value: 87.5,
      target: 90,
      change: "+5.2%",
      trend: "up",
      icon: Target,
      color: "orange"
    },
    {
      title: "Response Speed",
      value: 85,
      target: 85,
      change: "+2.1%",
      trend: "up", 
      icon: Clock,
      color: "blue"
    },
    {
      title: "Technical Skills",
      value: 92,
      target: 85,
      change: "+8.7%",
      trend: "up",
      icon: Brain,
      color: "green"
    },
    {
      title: "Communication",
      value: 88,
      target: 90,
      change: "+1.5%",
      trend: "up",
      icon: Star,
      color: "purple"
    }
  ]

  const skillMetrics = [
    { skill: "Algorithm & Data Structures", current: 92, previous: 85, target: 90 },
    { skill: "System Design", current: 78, previous: 75, target: 85 },
    { skill: "Behavioral Questions", current: 88, previous: 82, target: 90 },
    { skill: "Problem Solving", current: 85, previous: 80, target: 85 },
    { skill: "Code Quality", current: 90, previous: 88, target: 85 },
    { skill: "Communication", current: 86, previous: 84, target: 90 }
  ]

  const weeklyProgress = [
    { week: "Week 1", score: 82, interviews: 3, improvement: "+2%" },
    { week: "Week 2", score: 85, interviews: 4, improvement: "+3%" },
    { week: "Week 3", score: 87, interviews: 3, improvement: "+2%" },
    { week: "Week 4", score: 90, interviews: 5, improvement: "+3%" }
  ]

  const achievements = [
    {
      title: "Consistency Champion",
      description: "Maintained 85%+ score for 4 weeks straight",
      date: "This week",
      icon: Trophy,
      color: "gold"
    },
    {
      title: "Technical Excellence",
      description: "Scored 95% in system design interview",
      date: "Last week", 
      icon: Award,
      color: "blue"
    },
    {
      title: "Interview Streak",
      description: "Successfully completed 10 interviews in a row",
      date: "2 weeks ago",
      icon: Target,
      color: "green"
    }
  ]

  const improvementAreas = [
    {
      area: "System Design",
      current: 78,
      target: 85,
      priority: "high",
      suggestion: "Focus on scalability patterns and distributed systems"
    },
    {
      area: "Behavioral Questions", 
      current: 88,
      target: 90,
      priority: "medium",
      suggestion: "Practice STAR method with more diverse examples"
    },
    {
      area: "Time Management",
      current: 82,
      target: 90,
      priority: "medium", 
      suggestion: "Work on completing problems within time limits"
    }
  ]

  const getScoreColor = (score: number, target: number) => {
    if (score >= target) return "text-green-600"
    if (score >= target * 0.8) return "text-orange-600" 
    return "text-red-600"
  }

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-700 border-green-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Performance Metrics</h1>
          <p className="text-gray-600 mt-1">Track your interview performance and skill development</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>

      {/* Overall Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overallMetrics.map((metric, index) => {
          const Icon = metric.icon
          const progress = (metric.value / metric.target) * 100
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  metric.color === 'orange' ? 'bg-orange-100' :
                  metric.color === 'blue' ? 'bg-blue-100' :
                  metric.color === 'green' ? 'bg-green-100' :
                  'bg-purple-100'
                }`}>
                  <Icon className={`w-6 h-6 ${
                    metric.color === 'orange' ? 'text-orange-600' :
                    metric.color === 'blue' ? 'text-blue-600' :
                    metric.color === 'green' ? 'text-green-600' :
                    'text-purple-600'
                  }`} />
                </div>
                <Badge variant="secondary" className="text-xs">
                  Target: {metric.target}%
                </Badge>
              </div>
              
              <div className="space-y-2">
                <h3 className="font-medium text-gray-900">{metric.title}</h3>
                <div className="flex items-baseline space-x-2">
                  <span className={`text-2xl font-bold ${getScoreColor(metric.value, metric.target)}`}>
                    {metric.value}%
                  </span>
                  <span className="text-green-600 text-sm flex items-center">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    {metric.change}
                  </span>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      progress >= 100 ? 'bg-green-500' :
                      progress >= 80 ? 'bg-orange-500' :
                      'bg-red-500'
                    }`}
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skill Breakdown */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Skill Performance</h3>
          <div className="space-y-4">
            {skillMetrics.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">{skill.skill}</span>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm font-semibold ${getScoreColor(skill.current, skill.target)}`}>
                      {skill.current}%
                    </span>
                    <span className="text-xs text-gray-500">
                      {skill.current > skill.previous ? '+' : ''}{skill.current - skill.previous}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        skill.current >= skill.target ? 'bg-green-500' :
                        skill.current >= skill.target * 0.8 ? 'bg-orange-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${(skill.current / 100) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 w-12">
                    Target: {skill.target}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Weekly Progress */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Weekly Progress</h3>
          <div className="space-y-4">
            {weeklyProgress.map((week, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{week.week}</p>
                    <p className="text-sm text-gray-600">{week.interviews} interviews</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900">{week.score}%</p>
                  <p className="text-sm text-green-600">{week.improvement}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Achievements */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Achievements</h3>
          <div className="space-y-4">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <div key={index} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg border border-orange-200">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    achievement.color === 'gold' ? 'bg-yellow-200' :
                    achievement.color === 'blue' ? 'bg-blue-200' :
                    'bg-green-200'
                  }`}>
                    <Icon className={`w-6 h-6 ${
                      achievement.color === 'gold' ? 'text-yellow-700' :
                      achievement.color === 'blue' ? 'text-blue-700' :
                      'text-green-700'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                    <p className="text-xs text-gray-500 mt-1">{achievement.date}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Improvement Areas */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Areas for Improvement</h3>
          <div className="space-y-4">
            {improvementAreas.map((area, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-gray-900">{area.area}</h4>
                      <Badge className={getPriorityColor(area.priority)} variant="secondary">
                        {area.priority} priority
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-sm text-gray-600">Current: </span>
                      <span className={`font-semibold ${getScoreColor(area.current, area.target)}`}>
                        {area.current}%
                      </span>
                      <span className="text-sm text-gray-600">Target: {area.target}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                      <div 
                        className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(area.current / area.target) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                  <strong>Suggestion:</strong> {area.suggestion}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Action Items */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Recommended Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button className="bg-orange-500 hover:bg-orange-600 text-white p-6 h-auto flex-col space-y-2">
            <BarChart3 className="w-8 h-8" />
            <span className="font-medium">Practice System Design</span>
            <span className="text-sm opacity-90">Improve your weakest area</span>
          </Button>
          <Button variant="outline" className="p-6 h-auto flex-col space-y-2 border-orange-200 hover:bg-orange-50">
            <Target className="w-8 h-8 text-orange-600" />
            <span className="font-medium text-orange-700">Set Weekly Goals</span>
            <span className="text-sm text-orange-600">Track your progress</span>
          </Button>
          <Button variant="outline" className="p-6 h-auto flex-col space-y-2 border-green-200 hover:bg-green-50">
            <Trophy className="w-8 h-8 text-green-600" />
            <span className="font-medium text-green-700">View Achievements</span>
            <span className="text-sm text-green-600">Celebrate your wins</span>
          </Button>
        </div>
      </Card>
    </div>
  )
}