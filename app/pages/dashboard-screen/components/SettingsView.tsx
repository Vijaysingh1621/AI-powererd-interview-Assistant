'use client'

import React, { useState } from 'react'
import { 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  Trash2, 
  Key,
  Moon,
  Sun,
  Monitor,
  Save,
  AlertTriangle,
  CreditCard,
  Download,
  Upload
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { useAuth } from '@/lib/supabase/auth-context'
import { createClient } from '@/lib/supabase/client'
import { BlitzQLoader } from '@/components/ui/BlitzQLoader'
import { useCredits } from '@/lib/hooks/useCredits'

interface NotificationSettings {
  email_notifications: boolean
  interview_reminders: boolean
  marketing_emails: boolean
  security_alerts: boolean
}

interface PrivacySettings {
  profile_visibility: 'public' | 'private'
  data_sharing: boolean
  analytics_tracking: boolean
}

export function SettingsView() {
  const { user, profile, signOut } = useAuth()
  const { credits } = useCredits()
  const [loading, setLoading] = useState(false)
  const [activeSection, setActiveSection] = useState('notifications')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  
  // Settings state
  const [notifications, setNotifications] = useState<NotificationSettings>({
    email_notifications: true,
    interview_reminders: true,
    marketing_emails: false,
    security_alerts: true,
  })
  
  const [privacy, setPrivacy] = useState<PrivacySettings>({
    profile_visibility: 'private',
    data_sharing: false,
    analytics_tracking: true,
  })

  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const supabase = createClient()

  const saveNotificationSettings = async () => {
    try {
      setLoading(true)
      // In a real app, you'd save these to a user_settings table
      console.log('Saving notification settings:', notifications)
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
    } catch (error) {
      console.error('Error saving settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const savePrivacySettings = async () => {
    try {
      setLoading(true)
      console.log('Saving privacy settings:', privacy)
      await new Promise(resolve => setTimeout(resolve, 1000))
    } catch (error) {
      console.error('Error saving settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const changePassword = async () => {
    if (newPassword !== confirmPassword) {
      alert('Passwords do not match')
      return
    }

    try {
      setLoading(true)
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      })
      
      if (error) throw error
      
      setNewPassword('')
      setConfirmPassword('')
      alert('Password updated successfully!')
    } catch (error) {
      console.error('Error updating password:', error)
      alert('Error updating password')
    } finally {
      setLoading(false)
    }
  }

  const deleteAccount = async () => {
    if (!showDeleteConfirm) {
      setShowDeleteConfirm(true)
      return
    }

    try {
      setLoading(true)
      // In a real app, you'd implement account deletion
      console.log('Deleting account...')
      await signOut()
    } catch (error) {
      console.error('Error deleting account:', error)
    } finally {
      setLoading(false)
    }
  }

  const exportData = async () => {
    try {
      setLoading(true)
      // In a real app, you'd generate and download user data
      const userData = {
        profile: profile,
        credits: credits,
        settings: { notifications, privacy, theme }
      }
      
      const blob = new Blob([JSON.stringify(userData, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'blitzq-data-export.json'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error exporting data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return <BlitzQLoader message="Loading settings..." />
  }

  const sections = [
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy & Security', icon: Shield },
    { id: 'account', label: 'Account', icon: SettingsIcon },
    { id: 'billing', label: 'Billing & Credits', icon: CreditCard },
  ]

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your account preferences and security settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-4">
              <nav className="space-y-2">
                {sections.map((section) => {
                  const Icon = section.icon
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                        activeSection === section.id
                          ? 'bg-orange-100 text-orange-700 border border-orange-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{section.label}</span>
                    </button>
                  )
                })}
              </nav>
            </CardContent>
          </Card>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          {/* Notifications Settings */}
          {activeSection === 'notifications' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="w-5 h-5 text-orange-500" />
                  <span>Notification Preferences</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Email Notifications</Label>
                      <p className="text-sm text-gray-600">Receive email updates about your account</p>
                    </div>
                    <Switch
                      checked={notifications.email_notifications}
                      onCheckedChange={(checked) => 
                        setNotifications(prev => ({ ...prev, email_notifications: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Interview Reminders</Label>
                      <p className="text-sm text-gray-600">Get reminded about upcoming interviews</p>
                    </div>
                    <Switch
                      checked={notifications.interview_reminders}
                      onCheckedChange={(checked) => 
                        setNotifications(prev => ({ ...prev, interview_reminders: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Marketing Emails</Label>
                      <p className="text-sm text-gray-600">Receive tips, news, and product updates</p>
                    </div>
                    <Switch
                      checked={notifications.marketing_emails}
                      onCheckedChange={(checked) => 
                        setNotifications(prev => ({ ...prev, marketing_emails: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Security Alerts</Label>
                      <p className="text-sm text-gray-600">Important security notifications</p>
                    </div>
                    <Switch
                      checked={notifications.security_alerts}
                      onCheckedChange={(checked) => 
                        setNotifications(prev => ({ ...prev, security_alerts: checked }))
                      }
                    />
                  </div>
                </div>

                <Button 
                  onClick={saveNotificationSettings} 
                  disabled={loading}
                  className="bg-orange-500 hover:bg-orange-600"
                >
                  {loading ? (
                    <BlitzQLoader size="sm" message="" className="!space-y-0 mr-2" />
                  ) : (
                    <Save className="w-4 h-4 mr-2" />
                  )}
                  Save Preferences
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Privacy & Security Settings */}
          {activeSection === 'privacy' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-orange-500" />
                    <span>Privacy & Security</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="font-medium">Profile Visibility</Label>
                        <p className="text-sm text-gray-600">Control who can see your profile</p>
                      </div>
                      <select
                        value={privacy.profile_visibility}
                        onChange={(e) => setPrivacy(prev => ({ 
                          ...prev, 
                          profile_visibility: e.target.value as 'public' | 'private' 
                        }))}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="private">Private</option>
                        <option value="public">Public</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="font-medium">Data Sharing</Label>
                        <p className="text-sm text-gray-600">Share anonymized data to improve AI responses</p>
                      </div>
                      <Switch
                        checked={privacy.data_sharing}
                        onCheckedChange={(checked) => 
                          setPrivacy(prev => ({ ...prev, data_sharing: checked }))
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="font-medium">Analytics Tracking</Label>
                        <p className="text-sm text-gray-600">Help us improve BlitzQ with usage analytics</p>
                      </div>
                      <Switch
                        checked={privacy.analytics_tracking}
                        onCheckedChange={(checked) => 
                          setPrivacy(prev => ({ ...prev, analytics_tracking: checked }))
                        }
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={savePrivacySettings} 
                    disabled={loading}
                    className="bg-orange-500 hover:bg-orange-600"
                  >
                    {loading ? (
                      <BlitzQLoader size="sm" message="" className="!space-y-0 mr-2" />
                    ) : (
                      <Save className="w-4 h-4 mr-2" />
                    )}
                    Save Settings
                  </Button>
                </CardContent>
              </Card>

              {/* Change Password */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Key className="w-5 h-5 text-orange-500" />
                    <span>Change Password</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="new-password">New Password</Label>
                    <Input
                      id="new-password"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="confirm-password">Confirm Password</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      className="mt-1"
                    />
                  </div>
                  <Button 
                    onClick={changePassword}
                    disabled={loading || !newPassword || !confirmPassword}
                    className="bg-orange-500 hover:bg-orange-600"
                  >
                    {loading ? (
                      <BlitzQLoader size="sm" message="" className="!space-y-0 mr-2" />
                    ) : (
                      <Key className="w-4 h-4 mr-2" />
                    )}
                    Update Password
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Account Settings */}
          {activeSection === 'account' && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <SettingsIcon className="w-5 h-5 text-orange-500" />
                    <span>Account Management</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Theme Selection */}
                  <div>
                    <Label className="font-medium">Theme Preference</Label>
                    <div className="mt-2 flex space-x-4">
                      {[
                        { value: 'light', label: 'Light', icon: Sun },
                        { value: 'dark', label: 'Dark', icon: Moon },
                        { value: 'system', label: 'System', icon: Monitor }
                      ].map(({ value, label, icon: Icon }) => (
                        <button
                          key={value}
                          onClick={() => setTheme(value as any)}
                          className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors ${
                            theme === value
                              ? 'border-orange-500 bg-orange-50 text-orange-700'
                              : 'border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Data Export */}
                  <div>
                    <Label className="font-medium">Export Your Data</Label>
                    <p className="text-sm text-gray-600 mt-1">
                      Download a copy of all your BlitzQ data
                    </p>
                    <Button 
                      onClick={exportData}
                      variant="outline" 
                      disabled={loading}
                      className="mt-2"
                    >
                      {loading ? (
                        <BlitzQLoader size="sm" message="" className="!space-y-0 mr-2" />
                      ) : (
                        <Download className="w-4 h-4 mr-2" />
                      )}
                      Export Data
                    </Button>
                  </div>

                  {/* Account Deletion */}
                  <div className="border-t pt-6">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <div className="flex items-start space-x-3">
                        <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
                        <div className="flex-1">
                          <h4 className="font-medium text-red-900">Delete Account</h4>
                          <p className="text-sm text-red-700 mt-1">
                            This action is irreversible. All your data will be permanently deleted.
                          </p>
                          <Button 
                            onClick={deleteAccount}
                            variant="outline"
                            disabled={loading}
                            className="mt-3 border-red-300 text-red-700 hover:bg-red-50"
                          >
                            {loading ? (
                              <BlitzQLoader size="sm" message="" className="!space-y-0 mr-2" />
                            ) : (
                              <Trash2 className="w-4 h-4 mr-2" />
                            )}
                            {showDeleteConfirm ? 'Confirm Deletion' : 'Delete Account'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Billing & Credits */}
          {activeSection === 'billing' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CreditCard className="w-5 h-5 text-orange-500" />
                  <span>Billing & Credits</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Current Credits */}
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <h4 className="font-medium text-orange-900">Current Balance</h4>
                  <p className="text-2xl font-bold text-orange-600 mt-1">
                    {credits?.current_credits || 0} Credits
                  </p>
                  <p className="text-sm text-orange-700 mt-1">
                    Total purchased: {credits?.total_credits_purchased || 0} | Used: {credits?.credits_used || 0}
                  </p>
                </div>

                {/* Purchase More Credits */}
                <div>
                  <h4 className="font-medium mb-3">Purchase More Credits</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { credits: 10, price: 9.99, popular: false },
                      { credits: 50, price: 39.99, popular: true },
                      { credits: 100, price: 69.99, popular: false }
                    ].map((plan, index) => (
                      <div
                        key={index}
                        className={`border rounded-lg p-4 text-center ${
                          plan.popular ? 'border-orange-500 bg-orange-50' : 'border-gray-200'
                        }`}
                      >
                        {plan.popular && (
                          <span className="inline-block px-2 py-1 text-xs font-medium text-orange-700 bg-orange-200 rounded-full mb-2">
                            Best Value
                          </span>
                        )}
                        <h5 className="font-semibold text-lg">{plan.credits} Credits</h5>
                        <p className="text-2xl font-bold text-orange-600">${plan.price}</p>
                        <Button 
                          className="w-full mt-3 bg-orange-500 hover:bg-orange-600"
                          size="sm"
                        >
                          Purchase
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Billing History */}
                <div>
                  <h4 className="font-medium mb-3">Recent Transactions</h4>
                  <div className="border border-gray-200 rounded-lg">
                    <div className="p-4 text-center text-gray-500">
                      No recent transactions
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}