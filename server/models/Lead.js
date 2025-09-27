import mongoose from 'mongoose'

const leadSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email address']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    match: [/^[+]?[(]?[\d\s\-()]+$/, 'Please enter a valid phone number']
  },
  company: {
    type: String,
    trim: true
  },
  location: {
    type: String,
    trim: true
  },
  qualification: {
    type: String,
    enum: ['master', 'phd', 'high school', 'bachelor', 'other', ''],
    default: ''
  },
  interest: {
    type: String,
    enum: ['mobile development', 'digital marketing', 'data science', 'web development', ''],
    default: ''
  },
  assignedTo: {
    type: String,
    trim: true
  },
  source: {
    type: String,
    enum: ['email campaign', 'website', 'cold call', 'social media'],
    default: 'website'
  },
  status: {
    type: String,
    enum: ['follow-up', 'qualified', 'converted', 'new'],
    default: 'new'
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
})

// Add indexes for better search performance
leadSchema.index({ name: 'text', email: 'text', company: 'text' })
leadSchema.index({ status: 1 })
leadSchema.index({ createdAt: -1 })

export default mongoose.model('Lead', leadSchema)