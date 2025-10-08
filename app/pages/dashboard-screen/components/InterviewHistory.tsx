'use client'

import React, { useState } from 'react'
import { 
  Calendar, 
  Clock, 
  Building, 
  CheckCircle, 
  XCircle, 
  AlertCircle,
  Filter,
  Search,
  Download,
  Eye,
  Star,
  TrendingUp
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

export function InterviewHistory() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const interviews = [
    {
      id: 1,
      company: "Google",
      position: "Senior Frontend Developer",
      date: "2024-01-15",
      time: "14:00",
      duration: "60 min",
      status: "completed",
      result: "success",
      score: 85,
      feedback: "Excellent technical skills, strong problem-solving approach",
      interviewer: "Sarah Johnson",
      type: "Technical",
      questions: 12,
      correctAnswers: 10
    },
    {
      id: 2,
      company: "Microsoft",
      position: "Product Manager",
      date: "2024-01-12",
      time: "10:30",
      duration: "45 min",
      status: "completed",
      result: "success",
      score: 92,
      feedback: "Outstanding communication and strategic thinking",
      interviewer: "David Chen",
      type: "Behavioral",
      questions: 8,
      correctAnswers: 7
    },
    {
      id: 3,
      company: "Amazon",
      position: "Software Engineer",
      date: "2024-01-10",
      time: "16:00",
      duration: "50 min",
      status: "completed",
      result: "pending",
      score: 78,
      feedback: "Good technical foundation, needs improvement in system design",
      interviewer: "Michael Rodriguez",
      type: "Technical",
      questions: 15,
      correctAnswers: 11
    },
    {
      id: 4,
      company: "Meta",
      position: "UX Designer",
      date: "2024-01-08",
      time: "11:00",
      duration: "40 min",
      status: "cancelled",
      result: "cancelled",
      score: 0,
      feedback: "Interview cancelled by candidate",
      interviewer: "Emily Davis",
      type: "Design",
      questions: 0,
      correctAnswers: 0
    },
    {
      id: 5,
      company: "Apple",
      position: "iOS Developer",
      date: "2024-01-05",
      time: "15:30",
      duration: "55 min",
      status: "completed",
      result: "success",
      score: 88,
      feedback: "Impressive iOS knowledge and clean coding practices",
      interviewer: "James Wilson",
      type: "Technical",
      questions: 10,
      correctAnswers: 9
    }
  ]

  const filteredInterviews = interviews.filter(interview => {
    const matchesSearch = interview.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         interview.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         interview.interviewer.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || interview.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: string, result: string) => {
    if (status === 'cancelled') return <XCircle className="w-4 h-4 text-red-500" />
    if (result === 'success') return <CheckCircle className="w-4 h-4 text-green-500" />
    if (result === 'pending') return <AlertCircle className="w-4 h-4 text-yellow-500" />
    return <Clock className="w-4 h-4 text-gray-500" />
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100'
    if (score >= 80) return 'text-orange-600 bg-orange-100'
    if (score >= 70) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Interview History</h1>
          <p className="text-gray-600 mt-1">Track your interview performance and progress</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by company, position, or interviewer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Interviews</p>
              <p className="text-2xl font-bold text-gray-900">{interviews.length}</p>
            </div>
            <Building className="w-8 h-8 text-orange-500" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Success Rate</p>
              <p className="text-2xl font-bold text-green-600">75%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Score</p>
              <p className="text-2xl font-bold text-orange-600">86</p>
            </div>
            <Star className="w-8 h-8 text-orange-500" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">This Month</p>
              <p className="text-2xl font-bold text-gray-900">5</p>
            </div>
            <Calendar className="w-8 h-8 text-blue-500" />
          </div>
        </Card>
      </div>

      {/* Interview List */}
      <div className="space-y-4">
        {filteredInterviews.map((interview) => (
          <Card key={interview.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{interview.company}</h3>
                      {getStatusIcon(interview.status, interview.result)}
                      <Badge variant="secondary">{interview.type}</Badge>
                    </div>
                    <p className="text-gray-600 mb-1">{interview.position}</p>
                    <p className="text-sm text-gray-500">Interviewer: {interview.interviewer}</p>
                  </div>
                  {interview.score > 0 && (
                    <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getScoreColor(interview.score)}`}>
                      {interview.score}%
                    </div>
                  )}
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">{interview.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">{interview.time}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-600">Duration: {interview.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-600">
                      {interview.correctAnswers}/{interview.questions} correct
                    </span>
                  </div>
                </div>
                
                {interview.feedback && (
                  <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-700">
                      <strong>Feedback:</strong> {interview.feedback}
                    </p>
                  </div>
                )}
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredInterviews.length === 0 && (
        <Card className="p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No interviews found</h3>
          <p className="text-gray-600">Try adjusting your search or filter criteria</p>
        </Card>
      )}
    </div>
  )
}