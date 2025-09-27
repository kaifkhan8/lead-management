import { useState, useEffect } from 'react'


import { useNavigate, useParams } from 'react-router-dom'
import { useLeads } from '../context/LeadContext'

function EditLeadForm() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { leads, updateLead } = useLeads()
  
  const [lead, setLead] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    location: '',
    source: 'website',
    status: 'new',
    qualification: '',
    interest: '',
    assignedTo: ''
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const existingLead = leads.find(l => l._id === id)
    if (existingLead) {
      setLead({
        name: existingLead.name || '',
        email: existingLead.email || '',
        phone: existingLead.phone || '',
        company: existingLead.company || '',
        location: existingLead.location || '',
        source: existingLead.source || 'website',
        status: existingLead.status || 'new',
        qualification: existingLead.qualification || '',
        interest: existingLead.interest || '',
        assignedTo: existingLead.assignedTo || ''
      })
    } else {
      navigate('/')
    }
  }, [id, leads, navigate])

  const validateField = (name, value) => {
    const newErrors = { ...errors }
    
    switch (name) {
      case 'name':
        if (!value.trim()) {
          newErrors.name = 'Name is required'
        } else if (value.trim().length < 2) {
          newErrors.name = 'Name must be at least 2 characters'
        } else {
          delete newErrors.name
        }
        break
        
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!value.trim()) {
          newErrors.email = 'Email is required'
        } else if (!emailRegex.test(value)) {
          newErrors.email = 'Please enter a valid email address'
        } else {
          delete newErrors.email
        }
        break
        
      case 'phone':
        const phoneRegex = /^[+]?[(]?[\d\s\-()]+$/
        if (!value.trim()) {
          newErrors.phone = 'Phone number is required'
        } else if (!phoneRegex.test(value)) {
          newErrors.phone = 'Please enter a valid phone number'
        } else {
          delete newErrors.phone
        }
        break
        
      default:
        break
    }
    
    setErrors(newErrors)
  }

  const handleInputChange = (name, value) => {
    setLead({ ...lead, [name]: value })
    validateField(name, value)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate all required fields
    validateField('name', lead.name)
    validateField('email', lead.email)
    validateField('phone', lead.phone)
    
    if (Object.keys(errors).length > 0 || !lead.name.trim() || !lead.email.trim() || !lead.phone.trim()) {
      return
    }
    
    setIsSubmitting(true)
    try {
      await updateLead(id, lead)
      navigate('/')
    } catch (error) {
      setErrors({ submit: 'Failed to update lead. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Edit Lead</h2>
      
      {errors.submit && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {errors.submit}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
          <input
            type="text"
            value={lead.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            className={`w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 ${
              errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            required
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
          <input
            type="email"
            value={lead.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className={`w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 ${
              errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            required
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
          <input
            type="tel"
            value={lead.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className={`w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 ${
              errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
            }`}
            placeholder="+1234567890"
            required
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
          <input
            type="text"
            value={lead.company}
            onChange={(e) => handleInputChange('company', e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
          <input
            type="text"
            value={lead.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Lead Source</label>
          <select
            value={lead.source}
            onChange={(e) => handleInputChange('source', e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="website">Website</option>
            <option value="email campaign">Email Campaign</option>
            <option value="cold call">Cold Call</option>
            <option value="social media">Social Media</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            value={lead.status}
            onChange={(e) => handleInputChange('status', e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="new">New</option>
            <option value="follow-up">Follow Up</option>
            <option value="qualified">Qualified</option>
            <option value="converted">Converted</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Qualification</label>
          <select
            value={lead.qualification}
            onChange={(e) => handleInputChange('qualification', e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select qualification</option>
            <option value="high school">High School</option>
            <option value="bachelor">Bachelor</option>
            <option value="master">Master</option>
            <option value="phd">PhD</option>
            <option value="other">Other</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Interest Level</label>
          <select
            value={lead.interest}
            onChange={(e) => handleInputChange('interest', e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select interest area</option>
            <option value="mobile development">Mobile Development</option>
            <option value="web development">Web Development</option>
            <option value="data science">Data Science</option>
            <option value="digital marketing">Digital Marketing</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Assigned To</label>
          <input
            type="text"
            value={lead.assignedTo}
            onChange={(e) => handleInputChange('assignedTo', e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Sales representative name"
          />
        </div>
        
        <div className="flex gap-3 pt-4">
          <button 
            type="submit" 
            disabled={isSubmitting || Object.keys(errors).length > 0}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
              isSubmitting || Object.keys(errors).length > 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isSubmitting ? 'Updating...' : 'Update Lead'}
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/')} 
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg font-medium transition-colors"
            disabled={isSubmitting}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditLeadForm