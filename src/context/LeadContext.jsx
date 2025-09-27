
import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
import { useToast } from './ToastContext'

const LeadContext = createContext()

export function LeadProvider({ children }) {
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const { showSuccess, showError } = useToast()

  const handleError = (error, customMessage = null) => {
    console.error('API Error:', error)
    let errorMessage = customMessage || 'An unexpected error occurred'
    
    if (error.response) {
      // Server responded with error status
      errorMessage = error.response.data?.error || error.response.data?.message || `Server error: ${error.response.status}`
    } else if (error.request) {
      // Network error
      errorMessage = 'Network error. Please check your connection and try again.'
    }
    
    setError(errorMessage)
    showError(errorMessage)
    throw new Error(errorMessage)
  }

  const clearError = () => setError(null)

  const fetchLeads = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await axios.get('/api/leads')
      setLeads(response.data)
    } catch (error) {
      handleError(error, 'Failed to fetch leads')
    } finally {
      setLoading(false)
    }
  }

  const addLead = async (leadData) => {
    try {
      setError(null)
      const response = await axios.post('/api/leads', leadData)
      setLeads([response.data, ...leads])
      showSuccess('Lead added successfully!')
      return response.data
    } catch (error) {
      handleError(error, 'Failed to add lead')
    }
  }

  const updateLead = async (id, leadData) => {
    try {
      setError(null)
      const response = await axios.put(`/api/leads/${id}`, leadData)
      setLeads(leads.map(lead => lead._id === id ? response.data : lead))
      showSuccess('Lead updated successfully!')
      return response.data
    } catch (error) {
      handleError(error, 'Failed to update lead')
    }
  }

  const deleteLead = async (id) => {
    try {
      setError(null)
      await axios.delete(`/api/leads/${id}`)
      setLeads(leads.filter(lead => lead._id !== id))
      showSuccess('Lead deleted successfully!')
    } catch (error) {
      handleError(error, 'Failed to delete lead')
    }
  }

  useEffect(() => {
    fetchLeads()
  }, [])

  return (
    <LeadContext.Provider value={{ 
      leads, 
      loading, 
      error, 
      clearError,
      addLead, 
      updateLead,
      deleteLead,
      fetchLeads 
    }}>
      {children}
    </LeadContext.Provider>
  )
}

export const useLeads = () => useContext(LeadContext)