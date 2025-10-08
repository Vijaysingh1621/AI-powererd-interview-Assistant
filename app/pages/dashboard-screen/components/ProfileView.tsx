'use client'

import React, { useState } from 'react'
import { 
  User, 
  Mail, 
  MapPin, 
  Calendar, 
  Edit3, 
  Save, 
  X, 
  Camera,
  Linkedin,
  Github,
  Globe,
  Briefcase,
  GraduationCap
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/lib/supabase/auth-context'
import { createClient } from '@/lib/supabase/client'
import { BlitzQLoader } from '@/components/ui/BlitzQLoader'

interface ProfileFormData {
  name: string
  bio: string
  role: string
  experience_level: string
  skills: string[]
  linkedin_url: string
  github_url: string
  website_url: string
}

export function ProfileView() {
  const { user, profile, refreshProfile } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState<ProfileFormData>({
    name: profile?.name || '',
    bio: profile?.bio || '',
    role: profile?.role || '',
    experience_level: profile?.experience_level || '',
    skills: profile?.skills || [],
    linkedin_url: profile?.linkedin_url || '',
    github_url: profile?.github_url || '',
    website_url: profile?.website_url || '',
  })

  const supabase = createClient()

  React.useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        bio: profile.bio || '',
        role: profile.role || '',
        experience_level: profile.experience_level || '',
        skills: profile.skills || [],
        linkedin_url: profile.linkedin_url || '',
        github_url: profile.github_url || '',
        website_url: profile.website_url || '',
      })
    }
  }, [profile])

  const handleSave = async () => {
    if (!user) return

    try {
      setLoading(true)
      
      const { error } = await supabase
        .from('profiles')
        .update({
          name: formData.name,
          bio: formData.bio,
          role: formData.role,
          experience_level: formData.experience_level,
          skills: formData.skills,
          linkedin_url: formData.linkedin_url || null,
          github_url: formData.github_url || null,
          website_url: formData.website_url || null,
          updated_at: new Date().toISOString(),
        })
        .eq('user_id', user.id)

      if (error) throw error

      await refreshProfile()
      setIsEditing(false)
    } catch (error) {
      console.error('Error updating profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        bio: profile.bio || '',
        role: profile.role || '',
        experience_level: profile.experience_level || '',
        skills: profile.skills || [],
        linkedin_url: profile.linkedin_url || '',
        github_url: profile.github_url || '',
        website_url: profile.website_url || '',
      })
    }
    setIsEditing(false)
  }

  const addSkill = (skill: string) => {
    if (skill && !formData.skills.includes(skill)) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, skill]
      }))
    }
  }

  const removeSkill = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }))
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (!user || !profile) {
    return <BlitzQLoader message="Loading profile..." />
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-600 mt-1">Manage your personal information and preferences</p>
        </div>
        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)} className="bg-orange-500 hover:bg-orange-600">
            <Edit3 className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        ) : (
          <div className="space-x-2">
            <Button variant="outline" onClick={handleCancel} disabled={loading}>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={loading} className="bg-orange-500 hover:bg-orange-600">
              {loading ? (
                <BlitzQLoader size="sm" message="" className="!space-y-0 mr-2" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              Save Changes
            </Button>
          </div>
        )}
      </div>

      {/* Profile Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="w-5 h-5 text-orange-500" />
            <span>Personal Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Avatar Section */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center">
                {profile.avatar_url ? (
                  <img 
                    src={profile.avatar_url} 
                    alt="Profile" 
                    className="w-20 h-20 rounded-full object-cover"
                  />
                ) : (
                  <User className="w-10 h-10 text-white" />
                )}
              </div>
              {isEditing && (
                <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white hover:bg-orange-600 transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              )}
            </div>
            <div>
              <h3 className="text-lg font-semibold">{profile.name || 'Unknown'}</h3>
              <p className="text-gray-600">{user.email}</p>
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <Calendar className="w-4 h-4 mr-1" />
                Joined {formatDate(profile.created_at)}
              </div>
            </div>
          </div>

          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name">Full Name</Label>
              {isEditing ? (
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="mt-1"
                />
              ) : (
                <p className="mt-1 text-gray-900">{profile.name || 'Not specified'}</p>
              )}
            </div>
            
            <div>
              <Label htmlFor="role">Role</Label>
              {isEditing ? (
                <Input
                  id="role"
                  value={formData.role}
                  onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                  placeholder="e.g., Frontend Developer"
                  className="mt-1"
                />
              ) : (
                <p className="mt-1 text-gray-900 flex items-center">
                  <Briefcase className="w-4 h-4 mr-2 text-gray-500" />
                  {profile.role || 'Not specified'}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="experience">Experience Level</Label>
              {isEditing ? (
                <select
                  id="experience"
                  value={formData.experience_level}
                  onChange={(e) => setFormData(prev => ({ ...prev, experience_level: e.target.value }))}
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="">Select level</option>
                  <option value="entry">Entry Level (0-2 years)</option>
                  <option value="junior">Junior (1-3 years)</option>
                  <option value="mid">Mid Level (3-5 years)</option>
                  <option value="senior">Senior (5-8 years)</option>
                  <option value="lead">Lead/Principal (8+ years)</option>
                </select>
              ) : (
                <p className="mt-1 text-gray-900 flex items-center">
                  <GraduationCap className="w-4 h-4 mr-2 text-gray-500" />
                  {profile.experience_level || 'Not specified'}
                </p>
              )}
            </div>
          </div>

          {/* Bio */}
          <div>
            <Label htmlFor="bio">Bio</Label>
            {isEditing ? (
              <Textarea
                id="bio"
                value={formData.bio}
                onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                placeholder="Tell us about yourself..."
                className="mt-1 min-h-[100px]"
              />
            ) : (
              <p className="mt-1 text-gray-900">{profile.bio || 'No bio available'}</p>
            )}
          </div>

          {/* Skills */}
          <div>
            <Label>Skills</Label>
            <div className="mt-2">
              {isEditing ? (
                <div className="space-y-2">
                  <Input
                    placeholder="Add a skill and press Enter"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        const skill = e.currentTarget.value.trim()
                        if (skill) {
                          addSkill(skill)
                          e.currentTarget.value = ''
                        }
                      }
                    }}
                  />
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map((skill, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-orange-100 text-orange-700 hover:bg-orange-200"
                      >
                        {skill}
                        <button
                          onClick={() => removeSkill(skill)}
                          className="ml-2 hover:text-red-500"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {profile.skills?.length ? (
                    profile.skills.map((skill, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-orange-100 text-orange-700"
                      >
                        {skill}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-gray-500">No skills added</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Social Links Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Globe className="w-5 h-5 text-orange-500" />
            <span>Social Links</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* LinkedIn */}
          <div>
            <Label htmlFor="linkedin" className="flex items-center space-x-2">
              <Linkedin className="w-4 h-4 text-blue-600" />
              <span>LinkedIn</span>
            </Label>
            {isEditing ? (
              <Input
                id="linkedin"
                value={formData.linkedin_url}
                onChange={(e) => setFormData(prev => ({ ...prev, linkedin_url: e.target.value }))}
                placeholder="https://linkedin.com/in/yourprofile"
                className="mt-1"
              />
            ) : (
              <p className="mt-1">
                {profile.linkedin_url ? (
                  <a 
                    href={profile.linkedin_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {profile.linkedin_url}
                  </a>
                ) : (
                  <span className="text-gray-500">Not provided</span>
                )}
              </p>
            )}
          </div>

          {/* GitHub */}
          <div>
            <Label htmlFor="github" className="flex items-center space-x-2">
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </Label>
            {isEditing ? (
              <Input
                id="github"
                value={formData.github_url}
                onChange={(e) => setFormData(prev => ({ ...prev, github_url: e.target.value }))}
                placeholder="https://github.com/yourusername"
                className="mt-1"
              />
            ) : (
              <p className="mt-1">
                {profile.github_url ? (
                  <a 
                    href={profile.github_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-900 hover:underline"
                  >
                    {profile.github_url}
                  </a>
                ) : (
                  <span className="text-gray-500">Not provided</span>
                )}
              </p>
            )}
          </div>

          {/* Website */}
          <div>
            <Label htmlFor="website" className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-orange-500" />
              <span>Personal Website</span>
            </Label>
            {isEditing ? (
              <Input
                id="website"
                value={formData.website_url}
                onChange={(e) => setFormData(prev => ({ ...prev, website_url: e.target.value }))}
                placeholder="https://yourwebsite.com"
                className="mt-1"
              />
            ) : (
              <p className="mt-1">
                {profile.website_url ? (
                  <a 
                    href={profile.website_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-orange-600 hover:underline"
                  >
                    {profile.website_url}
                  </a>
                ) : (
                  <span className="text-gray-500">Not provided</span>
                )}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}