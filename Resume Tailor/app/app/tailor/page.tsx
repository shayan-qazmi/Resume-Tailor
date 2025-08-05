'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/AuthProvider'
import { Sparkles, ArrowLeft, Upload, Target, Building, Send } from 'lucide-react'
import toast from 'react-hot-toast'
import axios from 'axios'

export default function TailorPage() {
  const { user, supabase, loading } = useAuth()
  const router = useRouter()
  const [formData, setFormData] = useState({
    originalResume: '',
    jobDescription: '',
    jobTitle: '',
    company: ''
  })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/')
      return
    }
  }, [user, loading, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.originalResume || !formData.jobDescription || !formData.jobTitle || !formData.company) {
      toast.error('Please fill in all fields')
      return
    }

    setSubmitting(true)

    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        toast.error('Authentication required')
        return
      }

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/resume/tailor`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${session.access_token}`
          }
        }
      )

      toast.success('Resume tailoring started! You will be notified when it\'s ready.')
      router.push('/dashboard')
    } catch (error: any) {
      console.error('Error tailoring resume:', error)
      toast.error(error.response?.data?.error || 'Failed to start resume tailoring')
    } finally {
      setSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen gradient-bg">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-primary-600" />
              <span className="text-2xl font-bold text-gray-900">Resume Tailor</span>
            </div>
            <button
              onClick={() => router.push('/dashboard')}
              className="btn-secondary flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Tailor Your Resume</h1>
          <p className="text-gray-600">
            Upload your resume and job description. Our AI will optimize your resume for the specific position.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Job Information */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Building className="h-5 w-5 mr-2 text-primary-600" />
              Job Information
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Job Title *
                </label>
                <input
                  type="text"
                  value={formData.jobTitle}
                  onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                  placeholder="e.g., Senior Software Engineer"
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company *
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  placeholder="e.g., Google"
                  className="input-field"
                  required
                />
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Target className="h-5 w-5 mr-2 text-primary-600" />
              Job Description *
            </h2>
            <textarea
              value={formData.jobDescription}
              onChange={(e) => handleInputChange('jobDescription', e.target.value)}
              placeholder="Paste the job description here. Include requirements, responsibilities, and qualifications..."
              className="input-field h-48 resize-none"
              required
            />
            <p className="text-sm text-gray-500 mt-2">
              The more detailed the job description, the better we can tailor your resume.
            </p>
          </div>

          {/* Resume Upload */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Upload className="h-5 w-5 mr-2 text-primary-600" />
              Your Resume *
            </h2>
            <textarea
              value={formData.originalResume}
              onChange={(e) => handleInputChange('originalResume', e.target.value)}
              placeholder="Paste your current resume content here. Include your experience, skills, education, and achievements..."
              className="input-field h-64 resize-none"
              required
            />
            <p className="text-sm text-gray-500 mt-2">
              Include all relevant information from your resume. Our AI will optimize it for the job description.
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary flex items-center space-x-2 px-8 py-3 text-lg"
            >
              {submitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  <span>Tailor My Resume</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Tips */}
        <div className="mt-8 card">
          <h3 className="text-lg font-semibold mb-4">Tips for Better Results</h3>
          <ul className="space-y-2 text-gray-600">
            <li>• Include specific achievements and metrics in your resume</li>
            <li>• Provide a detailed job description with all requirements</li>
            <li>• Mention relevant skills and technologies</li>
            <li>• Include your education and certifications</li>
            <li>• The AI will optimize your resume while maintaining your experience</li>
          </ul>
        </div>
      </div>
    </div>
  )
} 