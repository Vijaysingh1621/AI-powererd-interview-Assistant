'use client'

import React, { useState } from 'react'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Edit,
  Camera,
  Save,
  X,
  Linkedin,
  Github,
  Globe,
  Briefcase,
  GraduationCap,
  Award,
  Star,
  Plus
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

export function Profile() {
  const [isEditing, setIsEditing] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')

  const profileData = {
    name: "Vijay Singh",
    title: "Founder & Co-founder at BlitzQ",
    email: "vijay@blitzq.ai",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    joinDate: "January 2024",
    avatar: "/placeholder-user.jpg",
    bio: "Passionate entrepreneur and technologist with over 8 years of experience in building scalable software products. Founded BlitzQ to revolutionize interview preparation with AI technology.",
    websites: {
      linkedin: "linkedin.com/in/vijaysingh",
      github: "github.com/vijaysingh", 
      portfolio: "vijaysingh.dev"
    }
  }

  const experience = [
    {
      company: "BlitzQ",
      position: "Founder & CEO",
      duration: "Jan 2024 - Present",
      description: "Leading the development of AI-powered interview preparation platform. Built from ground up with focus on personalized learning and real-time feedback."
    },
    {
      company: "TechStart Inc",
      position: "Senior Full Stack Developer",
      duration: "Mar 2021 - Dec 2023", 
      description: "Led development of core platform features serving 100k+ users. Specialized in React, Node.js, and cloud architecture."
    },
    {
      company: "InnovateLabs",
      position: "Frontend Developer",
      duration: "Jun 2019 - Feb 2021",
      description: "Developed responsive web applications and mobile apps. Collaborated with design team to create exceptional user experiences."
    }
  ]

  const education = [
    {
      institution: "Stanford University", 
      degree: "Master of Science in Computer Science",
      year: "2018 - 2020",
      gpa: "3.8/4.0"
    },
    {
      institution: "University of California, Berkeley",
      degree: "Bachelor of Science in Electrical Engineering",
      year: "2014 - 2018", 
      gpa: "3.7/4.0"
    }
  ]

  const skills = [
    { name: "JavaScript", level: 95 },
    { name: "React/Next.js", level: 92 },
    { name: "Node.js", level: 88 },
    { name: "Python", level: 85 },
    { name: "System Design", level: 82 },
    { name: "AWS/Cloud", level: 90 },
    { name: "Machine Learning", level: 78 },
    { name: "Leadership", level: 88 }
  ]

  const achievements = [
    {
      title: "Top 1% Interview Performance",
      date: "2024",
      description: "Achieved top 1% ranking in technical interview assessments"
    },
    {
      title: "AI Innovation Award",
      date: "2023",
      description: "Recognized for innovative AI applications in education technology"
    },
    {
      title: "Tech Leadership Certificate",
      date: "2022", 
      description: "Completed advanced leadership program for technology professionals"
    }
  ]

  const interviewStats = {
    totalInterviews: 47,
    successRate: 89,
    averageScore: 87.5,
    topCompanies: ["Google", "Microsoft", "Amazon", "Apple"],
    strongestSkills: ["System Design", "Frontend Development", "Leadership"],
    improvementAreas: ["Machine Learning", "Data Structures"]
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-600 mt-1">Manage your personal information and interview history</p>
        </div>
        <div className="flex items-center space-x-3">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </>
          ) : (
            <Button variant="outline" onClick={() => setIsEditing(true)}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      {/* Profile Header Card */}
      <Card className="p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
          {/* Avatar */}
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              VS
            </div>
            {isEditing && (
              <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white hover:bg-orange-600 transition-colors">
                <Camera className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Basic Info */}
          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-3">
                <Input defaultValue={profileData.name} className="text-xl font-bold" />
                <Input defaultValue={profileData.title} />
                <Input defaultValue={profileData.email} />
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-gray-900">{profileData.name}</h2>
                <p className="text-orange-600 font-medium">{profileData.title}</p>
                <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Mail className="w-4 h-4" />
                    <span>{profileData.email}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Phone className="w-4 h-4" />
                    <span>{profileData.phone}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{profileData.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>Joined {profileData.joinDate}</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-3">
            <button className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center hover:bg-blue-200 transition-colors">
              <Linkedin className="w-5 h-5 text-blue-600" />
            </button>
            <button className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors">
              <Github className="w-5 h-5 text-gray-700" />
            </button>
            <button className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center hover:bg-green-200 transition-colors">
              <Globe className="w-5 h-5 text-green-600" />
            </button>
          </div>
        </div>

        {/* Bio */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          {isEditing ? (
            <textarea
              defaultValue={profileData.bio}
              className="w-full p-3 border border-gray-300 rounded-lg resize-none h-24 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              placeholder="Tell us about yourself..."
            />
          ) : (
            <p className="text-gray-700">{profileData.bio}</p>
          )}
        </div>
      </Card>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {['overview', 'experience', 'education', 'skills', 'achievements'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Interview Statistics */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Interview Statistics</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Total Interviews</span>
                <span className="text-2xl font-bold text-gray-900">{interviewStats.totalInterviews}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Success Rate</span>
                <span className="text-2xl font-bold text-green-600">{interviewStats.successRate}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Average Score</span>
                <span className="text-2xl font-bold text-orange-600">{interviewStats.averageScore}%</span>
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <h4 className="font-medium text-gray-900 mb-3">Top Companies Interviewed</h4>
                <div className="flex flex-wrap gap-2">
                  {interviewStats.topCompanies.map((company, index) => (
                    <Badge key={index} variant="secondary">{company}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Skills Overview */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Skills Overview</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Strongest Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {interviewStats.strongestSkills.map((skill, index) => (
                    <Badge key={index} className="bg-green-100 text-green-700">{skill}</Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Areas for Improvement</h4>
                <div className="flex flex-wrap gap-2">
                  {interviewStats.improvementAreas.map((area, index) => (
                    <Badge key={index} className="bg-orange-100 text-orange-700">{area}</Badge>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  <Star className="w-4 h-4 mr-2" />
                  View Detailed Skills
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'experience' && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Work Experience</h3>
            <Button variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Experience
            </Button>
          </div>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <div key={index} className="border-l-2 border-orange-200 pl-6 relative">
                <div className="absolute w-3 h-3 bg-orange-500 rounded-full -left-2 top-2"></div>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">{exp.position}</h4>
                    <p className="text-orange-600 font-medium">{exp.company}</p>
                    <p className="text-sm text-gray-600">{exp.duration}</p>
                  </div>
                  <Briefcase className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-gray-700 mt-2">{exp.description}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'education' && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Education</h3>
            <Button variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Education
            </Button>
          </div>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div key={index} className="border-l-2 border-blue-200 pl-6 relative">
                <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-2 top-2"></div>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">{edu.degree}</h4>
                    <p className="text-blue-600 font-medium">{edu.institution}</p>
                    <p className="text-sm text-gray-600">{edu.year}</p>
                    {edu.gpa && <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>}
                  </div>
                  <GraduationCap className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'skills' && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Technical Skills</h3>
            <Button variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Skill
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">{skill.name}</span>
                  <span className="text-sm text-gray-600">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      skill.level >= 90 ? 'bg-green-500' :
                      skill.level >= 80 ? 'bg-orange-500' :
                      'bg-blue-500'
                    }`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'achievements' && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Achievements & Certifications</h3>
            <Button variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Achievement
            </Button>
          </div>
          <div className="space-y-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg border border-orange-200">
                <div className="w-12 h-12 bg-orange-200 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-orange-700" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{achievement.description}</p>
                  <p className="text-xs text-orange-700 mt-2">{achievement.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}