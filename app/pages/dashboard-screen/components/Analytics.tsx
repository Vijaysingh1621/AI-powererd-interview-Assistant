'use client'

import React, { useState } from 'react'
import { 
  TrendingUp, 
  BarChart3, 
  PieChart, 
  Calendar,
  Target,
  Award,
  Clock,
  Users,
  ChevronDown,
  Filter
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export function Analytics() {
  const [timeRange, setTimeRange] = useState('30d')
  const [selectedMetric, setSelectedMetric] = useState('performance')

  const performanceData = [
    { month: 'Jan', score: 78, interviews: 8 },
    { month: 'Feb', score: 82, interviews: 12 },
    { month: 'Mar', score: 85, interviews: 15 },
    { month: 'Apr', score: 88, interviews: 10 },
    { month: 'May', score: 92, interviews: 14 },
    { month: 'Jun', score: 89, interviews: 16 }
  ]

  const skillsBreakdown = [
    { skill: 'Technical Skills', score: 92, color: 'bg-orange-500' },
    { skill: 'Communication', score: 88, color: 'bg-blue-500' },
    { skill: 'Problem Solving', score: 85, color: 'bg-green-500' },
    { skill: 'Leadership', score: 78, color: 'bg-purple-500' },
    { skill: 'Cultural Fit', score: 94, color: 'bg-pink-500' }
  ]

  const companyInsights = [
    { company: 'Tech Startups', successRate: 95, interviews: 12, avgScore: 89 },
    { company: 'Big Tech', successRate: 75, interviews: 8, avgScore: 92 },
    { company: 'Consulting', successRate: 80, interviews: 5, avgScore: 85 },
    { company: 'Finance', successRate: 60, interviews: 3, avgScore: 78 }
  ]

  const weeklyActivity = [
    { day: 'Mon', interviews: 3, practice: 2 },
    { day: 'Tue', interviews: 2, practice: 4 },
    { day: 'Wed', interviews: 4, practice: 1 },
    { day: 'Thu', interviews: 1, practice: 3 },
    { day: 'Fri', interviews: 5, practice: 2 },
    { day: 'Sat', interviews: 0, practice: 6 },
    { day: 'Sun', interviews: 1, practice: 4 }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600 mt-1">Detailed insights into your interview performance</p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-700 text-sm font-medium">Overall Score</p>
              <p className="text-3xl font-bold text-orange-900">87.5</p>
              <p className="text-orange-600 text-sm flex items-center mt-2">
                <TrendingUp className="w-4 h-4 mr-1" />
                +5.2% from last month
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-200 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-orange-700" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Success Rate</p>
              <p className="text-3xl font-bold text-gray-900">82%</p>
              <p className="text-green-600 text-sm flex items-center mt-2">
                <TrendingUp className="w-4 h-4 mr-1" />
                +8% this quarter
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Avg Duration</p>
              <p className="text-3xl font-bold text-gray-900">48m</p>
              <p className="text-blue-600 text-sm flex items-center mt-2">
                <Clock className="w-4 h-4 mr-1" />
                Optimal range
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Companies</p>
              <p className="text-3xl font-bold text-gray-900">28</p>
              <p className="text-purple-600 text-sm flex items-center mt-2">
                <Users className="w-4 h-4 mr-1" />
                12 new this month
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Trend */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Performance Trend</h3>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary">Score</Badge>
              <Badge variant="outline">Interviews</Badge>
            </div>
          </div>
          
          <div className="space-y-4">
            {performanceData.map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <span className="w-12 text-sm font-medium text-gray-600">{data.month}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${data.score}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-900 w-12">{data.score}%</span>
                  <span className="text-sm text-gray-600 w-16">{data.interviews} interviews</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Skills Breakdown */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Skills Assessment</h3>
          <div className="space-y-4">
            {skillsBreakdown.map((skill, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1">
                  <div className={`w-3 h-3 rounded-full ${skill.color}`} />
                  <span className="text-sm font-medium text-gray-900 flex-1">{skill.skill}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${skill.color} transition-all duration-300`}
                      style={{ width: `${skill.score}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-900 w-8">{skill.score}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Company Insights */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Performance by Industry</h3>
          <div className="space-y-4">
            {companyInsights.map((company, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900">{company.company}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    company.successRate >= 90 ? 'bg-green-100 text-green-700' :
                    company.successRate >= 75 ? 'bg-orange-100 text-orange-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {company.successRate}% success
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Interviews: </span>
                    <span className="font-medium text-gray-900">{company.interviews}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Avg Score: </span>
                    <span className="font-medium text-gray-900">{company.avgScore}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Weekly Activity */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Weekly Activity</h3>
          <div className="space-y-4">
            {weeklyActivity.map((day, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900 w-12">{day.day}</span>
                <div className="flex items-center space-x-2 flex-1 ml-4">
                  <div className="flex items-center space-x-1">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-orange-500 h-2 rounded-full"
                        style={{ width: `${(day.interviews / 6) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-600 w-16">
                      {day.interviews} interviews
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${(day.practice / 6) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-600 w-16">
                      {day.practice} practice
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Improvement Suggestions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Improvement Suggestions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="font-medium text-blue-900 mb-2">Practice System Design</h4>
            <p className="text-blue-700 text-sm">Your system design scores could improve. Focus on scalability concepts.</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <h4 className="font-medium text-green-900 mb-2">Great Communication</h4>
            <p className="text-green-700 text-sm">Your communication skills are excellent. Keep up the great work!</p>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
            <h4 className="font-medium text-orange-900 mb-2">Time Management</h4>
            <p className="text-orange-700 text-sm">Consider practicing with stricter time constraints.</p>
          </div>
        </div>
      </Card>
    </div>
  )
}