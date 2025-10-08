'use client'

import React, { useState } from 'react'
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Palette,
  Globe,
  Monitor,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Eye,
  EyeOff,
  Smartphone,
  Mail,
  MessageSquare,
  Save,
  Download,
  Trash2,
  HelpCircle,
  Lock,
  Key,
  Database,
  Zap
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'

export function Settings() {
  const [activeTab, setActiveTab] = useState('general')
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    interviewReminders: true,
    weeklyReports: true,
    aiInsights: true,
    systemUpdates: false
  })
  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    dataSharing: false,
    analytics: true,
    thirdPartyIntegrations: true
  })
  const [appearance, setAppearance] = useState({
    theme: 'light',
    accentColor: 'orange',
    fontSize: 'medium',
    animations: true,
    compactMode: false
  })

  const settingsTabs = [
    { id: 'general', label: 'General', icon: SettingsIcon },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy & Security', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'data', label: 'Data & Export', icon: Database },
    { id: 'help', label: 'Help & Support', icon: HelpCircle }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-1">Manage your account preferences and application settings</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge className="bg-green-100 text-green-700">All settings saved</Badge>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <Card className="lg:col-span-1 p-4">
          <nav className="space-y-2">
            {settingsTabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-orange-50 text-orange-700 border-orange-200'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              )
            })}
          </nav>
        </Card>

        {/* Settings Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Account Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <Input defaultValue="Vijay Singh" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <Input defaultValue="vijay@blitzq.ai" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <Input defaultValue="+1 (555) 123-4567" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Job Title
                      </label>
                      <Input defaultValue="Founder & Co-founder" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Company
                      </label>
                      <Input defaultValue="BlitzQ" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Location
                      </label>
                      <Input defaultValue="San Francisco, CA" />
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Password & Security</h3>
                <div className="space-y-4">
                  <Button variant="outline" className="w-full md:w-auto">
                    <Lock className="w-4 h-4 mr-2" />
                    Change Password
                  </Button>
                  <Button variant="outline" className="w-full md:w-auto">
                    <Key className="w-4 h-4 mr-2" />
                    Two-Factor Authentication
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {/* Notifications Settings */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Notification Preferences</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="font-medium text-gray-900">Email Notifications</p>
                        <p className="text-sm text-gray-600">Receive notifications via email</p>
                      </div>
                    </div>
                    <Switch
                      checked={notifications.email}
                      onCheckedChange={(checked) => setNotifications({...notifications, email: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Bell className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="font-medium text-gray-900">Push Notifications</p>
                        <p className="text-sm text-gray-600">Browser and mobile push notifications</p>
                      </div>
                    </div>
                    <Switch
                      checked={notifications.push}
                      onCheckedChange={(checked) => setNotifications({...notifications, push: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Smartphone className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="font-medium text-gray-900">SMS Notifications</p>
                        <p className="text-sm text-gray-600">Text message alerts for urgent updates</p>
                      </div>
                    </div>
                    <Switch
                      checked={notifications.sms}
                      onCheckedChange={(checked) => setNotifications({...notifications, sms: checked})}
                    />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Content Notifications</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Interview Reminders</p>
                      <p className="text-sm text-gray-600">Get reminded before scheduled interviews</p>
                    </div>
                    <Switch
                      checked={notifications.interviewReminders}
                      onCheckedChange={(checked) => setNotifications({...notifications, interviewReminders: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Weekly Performance Reports</p>
                      <p className="text-sm text-gray-600">Summary of your weekly progress</p>
                    </div>
                    <Switch
                      checked={notifications.weeklyReports}
                      onCheckedChange={(checked) => setNotifications({...notifications, weeklyReports: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">AI Insights</p>
                      <p className="text-sm text-gray-600">Personalized tips and recommendations</p>
                    </div>
                    <Switch
                      checked={notifications.aiInsights}
                      onCheckedChange={(checked) => setNotifications({...notifications, aiInsights: checked})}
                    />
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Privacy Settings */}
          {activeTab === 'privacy' && (
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Privacy Settings</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Profile Visibility
                    </label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-orange-500">
                      <option value="public">Public - Anyone can see your profile</option>
                      <option value="private">Private - Only you can see your profile</option>
                      <option value="contacts">Contacts Only - Only your connections</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Data Sharing</p>
                      <p className="text-sm text-gray-600">Share anonymized data to improve AI models</p>
                    </div>
                    <Switch
                      checked={privacy.dataSharing}
                      onCheckedChange={(checked) => setPrivacy({...privacy, dataSharing: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Analytics</p>
                      <p className="text-sm text-gray-600">Allow usage analytics for platform improvement</p>
                    </div>
                    <Switch
                      checked={privacy.analytics}
                      onCheckedChange={(checked) => setPrivacy({...privacy, analytics: checked})}
                    />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Data Management</h3>
                <div className="space-y-4">
                  <Button variant="outline" className="w-full md:w-auto">
                    <Download className="w-4 h-4 mr-2" />
                    Download My Data
                  </Button>
                  <Button variant="outline" className="w-full md:w-auto text-red-600 hover:text-red-700">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete My Account
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {/* Appearance Settings */}
          {activeTab === 'appearance' && (
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Theme & Display</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Theme
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      <button className="flex items-center space-x-2 p-3 border border-gray-300 rounded-lg hover:border-orange-300 bg-white">
                        <Sun className="w-5 h-5 text-yellow-500" />
                        <span className="text-sm font-medium">Light</span>
                      </button>
                      <button className="flex items-center space-x-2 p-3 border border-gray-300 rounded-lg hover:border-orange-300 bg-gray-900 text-white">
                        <Moon className="w-5 h-5 text-blue-400" />
                        <span className="text-sm font-medium">Dark</span>
                      </button>
                      <button className="flex items-center space-x-2 p-3 border border-gray-300 rounded-lg hover:border-orange-300 bg-gradient-to-r from-white to-gray-900">
                        <Monitor className="w-5 h-5 text-gray-600" />
                        <span className="text-sm font-medium">Auto</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Accent Color
                    </label>
                    <div className="flex space-x-3">
                      <button className="w-8 h-8 bg-orange-500 rounded-full border-2 border-orange-600"></button>
                      <button className="w-8 h-8 bg-blue-500 rounded-full border-2 border-transparent hover:border-blue-600"></button>
                      <button className="w-8 h-8 bg-green-500 rounded-full border-2 border-transparent hover:border-green-600"></button>
                      <button className="w-8 h-8 bg-purple-500 rounded-full border-2 border-transparent hover:border-purple-600"></button>
                      <button className="w-8 h-8 bg-pink-500 rounded-full border-2 border-transparent hover:border-pink-600"></button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Animations</p>
                      <p className="text-sm text-gray-600">Enable smooth animations and transitions</p>
                    </div>
                    <Switch
                      checked={appearance.animations}
                      onCheckedChange={(checked) => setAppearance({...appearance, animations: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Compact Mode</p>
                      <p className="text-sm text-gray-600">Reduce spacing and padding for more content</p>
                    </div>
                    <Switch
                      checked={appearance.compactMode}
                      onCheckedChange={(checked) => setAppearance({...appearance, compactMode: checked})}
                    />
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Data & Export */}
          {activeTab === 'data' && (
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Data Export</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-medium text-blue-900 mb-2">Interview Data</h4>
                    <p className="text-blue-700 text-sm mb-3">
                      Export all your interview records, scores, and feedback
                    </p>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export Interviews
                    </Button>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h4 className="font-medium text-green-900 mb-2">Performance Analytics</h4>
                    <p className="text-green-700 text-sm mb-3">
                      Download your performance metrics and skill assessments
                    </p>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export Analytics
                    </Button>
                  </div>

                  <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <h4 className="font-medium text-orange-900 mb-2">Complete Profile</h4>
                    <p className="text-orange-700 text-sm mb-3">
                      Export all your data including profile, settings, and history
                    </p>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export All Data
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Storage Usage</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Interview recordings</span>
                    <span className="font-medium text-gray-900">2.4 GB</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Performance data</span>
                    <span className="font-medium text-gray-900">156 MB</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Profile & settings</span>
                    <span className="font-medium text-gray-900">12 MB</span>
                  </div>
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">Total usage</span>
                      <span className="font-bold text-gray-900">2.57 GB</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Help & Support */}
          {activeTab === 'help' && (
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Get Help</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto p-4 flex-col space-y-2">
                    <HelpCircle className="w-8 h-8 text-blue-600" />
                    <span className="font-medium">FAQ & Guides</span>
                    <span className="text-sm text-gray-600">Find answers to common questions</span>
                  </Button>

                  <Button variant="outline" className="h-auto p-4 flex-col space-y-2">
                    <MessageSquare className="w-8 h-8 text-green-600" />
                    <span className="font-medium">Contact Support</span>
                    <span className="text-sm text-gray-600">Get help from our team</span>
                  </Button>

                  <Button variant="outline" className="h-auto p-4 flex-col space-y-2">
                    <Globe className="w-8 h-8 text-purple-600" />
                    <span className="font-medium">Community</span>
                    <span className="text-sm text-gray-600">Connect with other users</span>
                  </Button>

                  <Button variant="outline" className="h-auto p-4 flex-col space-y-2">
                    <Zap className="w-8 h-8 text-orange-600" />
                    <span className="font-medium">Feature Requests</span>
                    <span className="text-sm text-gray-600">Suggest new features</span>
                  </Button>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">About BlitzQ</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Version</span>
                    <span className="font-medium text-gray-900">v2.4.1</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Last Updated</span>
                    <span className="font-medium text-gray-900">January 15, 2024</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Support Email</span>
                    <span className="font-medium text-gray-900">support@blitzq.ai</span>
                  </div>
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex space-x-4">
                      <Button variant="outline" size="sm">Terms of Service</Button>
                      <Button variant="outline" size="sm">Privacy Policy</Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}