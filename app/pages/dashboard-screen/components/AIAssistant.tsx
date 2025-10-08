'use client'

import React, { useState } from 'react'
import { 
  Bot, 
  MessageSquare, 
  Send, 
  Mic, 
  MicOff,
  Lightbulb,
  BookOpen,
  Target,
  Zap,
  Brain,
  Clock
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

export function AIAssistant() {
  const [message, setMessage] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [activeTab, setActiveTab] = useState('chat')

  const chatHistory = [
    {
      type: 'ai',
      message: "Hi! I'm your AI interview assistant. I can help you practice questions, review your performance, or provide tips for upcoming interviews. How can I assist you today?",
      timestamp: "10:00 AM"
    },
    {
      type: 'user', 
      message: "Can you help me prepare for a system design interview at Google?",
      timestamp: "10:01 AM"
    },
    {
      type: 'ai',
      message: "Absolutely! For Google's system design interviews, focus on: 1) Scalability and distributed systems 2) Data storage and retrieval 3) Load balancing 4) Caching strategies. Would you like to practice a specific system design question?",
      timestamp: "10:01 AM"
    },
    {
      type: 'user',
      message: "Yes, can you give me a practice question?",
      timestamp: "10:02 AM"
    },
    {
      type: 'ai',
      message: "Great! Here's a classic Google system design question: 'Design a URL shortener like bit.ly that can handle 100 million URLs per day.' Take your time to think through the requirements, scale, and architecture. Start by clarifying the requirements - what questions would you ask the interviewer?",
      timestamp: "10:02 AM"
    }
  ]

  const quickActions = [
    {
      title: "Practice Questions",
      description: "Get AI-generated interview questions based on your target role",
      icon: Target,
      color: "orange"
    },
    {
      title: "Mock Interview", 
      description: "Start a full mock interview session with real-time feedback",
      icon: MessageSquare,
      color: "blue"
    },
    {
      title: "Resume Review",
      description: "Get AI-powered feedback on your resume and suggestions",
      icon: BookOpen,
      color: "green"
    },
    {
      title: "Performance Analysis",
      description: "Analyze your recent interviews and identify improvement areas",
      icon: Brain,
      color: "purple"
    }
  ]

  const suggestedQuestions = [
    "How do I improve my system design skills?",
    "What are common behavioral interview questions?",
    "Help me practice coding problems",
    "Review my last interview performance",
    "What should I wear to a virtual interview?",
    "How do I negotiate salary effectively?"
  ]

  const aiInsights = [
    {
      title: "Performance Trend",
      insight: "Your technical scores have improved 15% over the last month. Keep focusing on algorithm optimization.",
      type: "positive"
    },
    {
      title: "Skill Gap Identified", 
      insight: "System design is your weakest area. I recommend practicing 2-3 problems weekly.",
      type: "warning"
    },
    {
      title: "Interview Readiness",
      insight: "You're well-prepared for frontend roles. Consider applying to 3-5 more companies.",
      type: "success"
    }
  ]

  const handleSendMessage = () => {
    if (message.trim()) {
      // Here you would typically send the message to your AI backend
      console.log('Sending message:', message)
      setMessage('')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Assistant</h1>
          <p className="text-gray-600 mt-1">Your personalized interview preparation companion</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge className="bg-green-100 text-green-700">Online</Badge>
          <Button variant="outline" size="sm">
            <Lightbulb className="w-4 h-4 mr-2" />
            Tips & Tricks
          </Button>
        </div>
      </div>

      {/* AI Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {aiInsights.map((insight, index) => (
          <Card key={index} className={`p-4 border-l-4 ${
            insight.type === 'positive' ? 'border-l-blue-500 bg-blue-50' :
            insight.type === 'warning' ? 'border-l-orange-500 bg-orange-50' :
            'border-l-green-500 bg-green-50'
          }`}>
            <h4 className="font-semibold text-gray-900 mb-2">{insight.title}</h4>
            <p className="text-sm text-gray-700">{insight.insight}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-2">
          <Card className="h-96 flex flex-col">
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">BlitzQ AI</h3>
                  <p className="text-sm text-gray-600">Always ready to help</p>
                </div>
              </div>
              <div className="flex space-x-1">
                <button
                  onClick={() => setActiveTab('chat')}
                  className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                    activeTab === 'chat' ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Chat
                </button>
                <button
                  onClick={() => setActiveTab('voice')}
                  className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                    activeTab === 'voice' ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Voice
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatHistory.map((chat, index) => (
                <div key={index} className={`flex ${chat.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    chat.type === 'user' 
                      ? 'bg-orange-500 text-white' 
                      : 'bg-gray-100 text-gray-900'
                  }`}>
                    <p className="text-sm">{chat.message}</p>
                    <p className={`text-xs mt-1 ${
                      chat.type === 'user' ? 'text-orange-100' : 'text-gray-500'
                    }`}>
                      {chat.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <div className="flex-1 relative">
                  <Input
                    type="text"
                    placeholder="Ask me anything about interview preparation..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="pr-12"
                  />
                  <button
                    onClick={() => setIsListening(!isListening)}
                    className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded ${
                      isListening ? 'text-red-500' : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>
                </div>
                <Button
                  onClick={handleSendMessage}
                  className="bg-orange-500 hover:bg-orange-600 text-white"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions & Suggestions */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              {quickActions.map((action, index) => {
                const Icon = action.icon
                return (
                  <button
                    key={index}
                    className="w-full p-3 text-left border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform ${
                        action.color === 'orange' ? 'bg-orange-100' :
                        action.color === 'blue' ? 'bg-blue-100' :
                        action.color === 'green' ? 'bg-green-100' :
                        'bg-purple-100'
                      }`}>
                        <Icon className={`w-4 h-4 ${
                          action.color === 'orange' ? 'text-orange-600' :
                          action.color === 'blue' ? 'text-blue-600' :
                          action.color === 'green' ? 'text-green-600' :
                          'text-purple-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{action.title}</h4>
                        <p className="text-xs text-gray-600">{action.description}</p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </Card>

          {/* Suggested Questions */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Suggested Questions</h3>
            <div className="space-y-2">
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setMessage(question)}
                  className="w-full text-left p-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>
          </Card>

          {/* AI Stats */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Usage Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Questions Asked</span>
                <span className="font-semibold text-gray-900">247</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Mock Interviews</span>
                <span className="font-semibold text-gray-900">12</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Time Saved</span>
                <span className="font-semibold text-gray-900">18 hours</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Success Rate</span>
                <span className="font-semibold text-green-600">94%</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Recent AI Recommendations */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent AI Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg border border-orange-200">
            <div className="flex items-center space-x-2 mb-2">
              <Clock className="w-4 h-4 text-orange-600" />
              <span className="text-sm font-medium text-orange-800">Time Management</span>
            </div>
            <p className="text-sm text-orange-700">
              Practice solving coding problems in 30-45 minutes to improve your time management skills.
            </p>
          </div>
          
          <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
            <div className="flex items-center space-x-2 mb-2">
              <Brain className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-800">System Design</span>
            </div>
            <p className="text-sm text-blue-700">
              Focus on learning about microservices architecture and distributed databases.
            </p>
          </div>

          <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-800">Interview Skills</span>
            </div>
            <p className="text-sm text-green-700">
              Your technical skills are strong! Work on storytelling for behavioral questions.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}