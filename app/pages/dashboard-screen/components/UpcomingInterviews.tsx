'use client'

import React, { useState } from 'react'
import { 
  Calendar, 
  Clock, 
  Video, 
  Phone, 
  MapPin, 
  Building, 
  User,
  Plus,
  Edit,
  Trash2,
  AlertCircle,
  CheckCircle,
  Bell
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export function UpcomingInterviews() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  const upcomingInterviews = [
    {
      id: 1,
      company: "Google",
      position: "Senior Frontend Developer",
      date: "2024-01-20",
      time: "14:00",
      duration: "60 min",
      type: "video",
      interviewer: "Sarah Johnson",
      interviewerRole: "Engineering Manager",
      location: "Google Meet",
      status: "confirmed",
      preparation: {
        materialsReviewed: true,
        questionsPrepped: false,
        techSetupTested: true
      },
      notes: "Focus on React performance optimization and state management"
    },
    {
      id: 2,
      company: "Microsoft",
      position: "Product Manager",
      date: "2024-01-22",
      time: "10:30",
      duration: "45 min",
      type: "phone",
      interviewer: "David Chen",
      interviewerRole: "Senior PM",
      location: "Phone Call",
      status: "pending",
      preparation: {
        materialsReviewed: false,
        questionsPrepped: false,
        techSetupTested: false
      },
      notes: "Behavioral interview focusing on leadership and strategy"
    },
    {
      id: 3,
      company: "Amazon",
      position: "Software Engineer",
      date: "2024-01-25",
      time: "16:00",
      duration: "90 min",
      type: "video",
      interviewer: "Michael Rodriguez",
      interviewerRole: "Principal Engineer",
      location: "Amazon Chime",
      status: "confirmed",
      preparation: {
        materialsReviewed: true,
        questionsPrepped: true,
        techSetupTested: false
      },
      notes: "System design + coding round. Prepare for large-scale systems"
    }
  ]

  const preparationTasks = [
    { id: 1, task: "Review company information", completed: true },
    { id: 2, task: "Prepare STAR method responses", completed: false },
    { id: 3, task: "Test video/audio setup", completed: true },
    { id: 4, task: "Prepare technical questions", completed: false },
    { id: 5, task: "Research interviewer background", completed: false }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-700'
      case 'pending': return 'bg-yellow-100 text-yellow-700'
      case 'cancelled': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="w-4 h-4" />
      case 'phone': return <Phone className="w-4 h-4" />
      default: return <MapPin className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Upcoming Interviews</h1>
          <p className="text-gray-600 mt-1">Manage and prepare for your scheduled interviews</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Schedule Interview
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">This Week</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
            <Calendar className="w-8 h-8 text-orange-500" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Next Interview</p>
              <p className="text-sm font-bold text-gray-900">Tomorrow 2:00 PM</p>
            </div>
            <Clock className="w-8 h-8 text-blue-500" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Preparation</p>
              <p className="text-2xl font-bold text-yellow-600">60%</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Interview List */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Scheduled Interviews</h3>
          {upcomingInterviews.map((interview) => (
            <Card key={interview.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-lg font-semibold text-gray-900">{interview.company}</h4>
                    <Badge className={getStatusColor(interview.status)}>
                      {interview.status}
                    </Badge>
                  </div>
                  <p className="text-gray-600 mb-1">{interview.position}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{interview.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{interview.time} ({interview.duration})</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {getTypeIcon(interview.type)}
                      <span>{interview.location}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{interview.interviewer}</p>
                      <p className="text-xs text-gray-500">{interview.interviewerRole}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Bell className="w-4 h-4 mr-2" />
                    Set Reminder
                  </Button>
                </div>

                {interview.notes && (
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-3">
                    <p className="text-sm text-orange-800">
                      <strong>Notes:</strong> {interview.notes}
                    </p>
                  </div>
                )}

                {/* Preparation Status */}
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className={`flex items-center space-x-1 ${
                    interview.preparation.materialsReviewed ? 'text-green-600' : 'text-gray-500'
                  }`}>
                    {interview.preparation.materialsReviewed ? 
                      <CheckCircle className="w-3 h-3" /> : 
                      <AlertCircle className="w-3 h-3" />
                    }
                    <span>Materials</span>
                  </div>
                  <div className={`flex items-center space-x-1 ${
                    interview.preparation.questionsPrepped ? 'text-green-600' : 'text-gray-500'
                  }`}>
                    {interview.preparation.questionsPrepped ? 
                      <CheckCircle className="w-3 h-3" /> : 
                      <AlertCircle className="w-3 h-3" />
                    }
                    <span>Questions</span>
                  </div>
                  <div className={`flex items-center space-x-1 ${
                    interview.preparation.techSetupTested ? 'text-green-600' : 'text-gray-500'
                  }`}>
                    {interview.preparation.techSetupTested ? 
                      <CheckCircle className="w-3 h-3" /> : 
                      <AlertCircle className="w-3 h-3" />
                    }
                    <span>Tech Setup</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Preparation Checklist */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Preparation Checklist</h3>
          <Card className="p-6">
            <div className="space-y-4">
              {preparationTasks.map((task) => (
                <div key={task.id} className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    className="w-4 h-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                    readOnly
                  />
                  <span className={`flex-1 ${
                    task.completed ? 'text-gray-500 line-through' : 'text-gray-900'
                  }`}>
                    {task.task}
                  </span>
                  {task.completed && <CheckCircle className="w-4 h-4 text-green-500" />}
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Progress</span>
                <span className="font-semibold text-gray-900">2/5 completed</span>
              </div>
              <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '40%' }} />
              </div>
            </div>
          </Card>

          {/* Quick Tips */}
          <Card className="p-6">
            <h4 className="font-semibold text-gray-900 mb-4">Interview Tips</h4>
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-blue-800 text-sm">
                  <strong>Technical interviews:</strong> Practice coding on a whiteboard or shared screen
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <p className="text-green-800 text-sm">
                  <strong>Behavioral questions:</strong> Use the STAR method (Situation, Task, Action, Result)
                </p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                <p className="text-orange-800 text-sm">
                  <strong>Day of interview:</strong> Join 5 minutes early and test your tech setup
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}