import { useState, useMemo } from 'react'
import { useLeads } from '../context/LeadContext'
import { ArrowLeft, Filter } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function FilterPage() {
  const { leads } = useLeads()
  const navigate = useNavigate()
  const [searchText, setSearchText] = useState('')
  const [filters, setFilters] = useState({
    status: 'all',
    source: 'all',
    qualification: 'all',
    interest: 'all',
    assignedTo: 'all',
    dateRange: 'all'
  })

  const filterOptions = useMemo(() => ({
    assignees: [...new Set(leads.map(lead => lead.assignedTo).filter(Boolean))],
    qualifications: [...new Set(leads.map(lead => lead.qualification).filter(Boolean))],
    interests: [...new Set(leads.map(lead => lead.interest).filter(Boolean))]
  }), [leads])

  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      const matchesSearch = !searchText || 
        lead.name.toLowerCase().includes(searchText.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchText.toLowerCase()) ||
        (lead.company && lead.company.toLowerCase().includes(searchText.toLowerCase())) ||
        lead.phone.includes(searchText)
      
      const matchesStatus = filters.status === 'all' || lead.status === filters.status
      const matchesSource = filters.source === 'all' || lead.source === filters.source
      const matchesQualification = filters.qualification === 'all' || lead.qualification === filters.qualification
      const matchesInterest = filters.interest === 'all' || lead.interest === filters.interest
      const matchesAssigned = filters.assignedTo === 'all' || lead.assignedTo === filters.assignedTo
      
      return matchesSearch && matchesStatus && matchesSource && matchesQualification && matchesInterest && matchesAssigned
    })
  }, [leads, searchText, filters])

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const clearAllFilters = () => {
    setFilters({
      status: 'all',
      source: 'all',
      qualification: 'all',
      interest: 'all',
      assignedTo: 'all',
      dateRange: 'all'
    })
    setSearchText('')
  }

  const activeFilterCount = Object.values(filters).filter(value => value !== 'all').length + (searchText ? 1 : 0)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Leads</span>
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Filter Leads</h1>
              <p className="text-gray-600 mt-1">
                Apply filters to find specific leads
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Filter className="h-6 w-6 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">Advanced Filters</h2>
          </div>
          {activeFilterCount > 0 && (
            <button
              onClick={clearAllFilters}
              className="text-sm text-red-600 hover:text-red-800 border border-red-200 px-4 py-2 rounded-lg"
            >
              Clear All Filters ({activeFilterCount})
            </button>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Search</label>
            <input
              type="text"
              placeholder="Search by name, email, company, or phone..."
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Status</label>
              <select
                value={filters.status}
                onChange={(e) => updateFilter('status', e.target.value)}
                className="w-full px-3 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="follow-up">Follow Up</option>
                <option value="qualified">Qualified</option>
                <option value="converted">Converted</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="unqualified">Unqualified</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Source</label>
              <select
                value={filters.source}
                onChange={(e) => updateFilter('source', e.target.value)}
                className="w-full px-3 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Sources</option>
                <option value="website">Website</option>
                <option value="social-media">Social Media</option>
                <option value="referral">Referral</option>
                <option value="advertisement">Advertisement</option>
                <option value="event">Event</option>
                <option value="cold-call">Cold Call</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Qualification</label>
              <select
                value={filters.qualification}
                onChange={(e) => updateFilter('qualification', e.target.value)}
                className="w-full px-3 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Qualifications</option>
                {filterOptions.qualifications.map(qual => (
                  <option key={qual} value={qual}>{qual}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Interest Level</label>
              <select
                value={filters.interest}
                onChange={(e) => updateFilter('interest', e.target.value)}
                className="w-full px-3 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Interest Levels</option>
                {filterOptions.interests.map(interest => (
                  <option key={interest} value={interest}>{interest}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Assigned To</label>
              <select
                value={filters.assignedTo}
                onChange={(e) => updateFilter('assignedTo', e.target.value)}
                className="w-full px-3 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Assignees</option>
                <option value="">Unassigned</option>
                {filterOptions.assignees.map(assignee => (
                  <option key={assignee} value={assignee}>{assignee}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Filtered Results ({filteredLeads.length} of {leads.length} leads)
          </h3>
        </div>

        {filteredLeads.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No leads match your current filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredLeads.map((lead) => (
              <div key={lead._id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-gray-900">{lead.name}</h4>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    lead.status === 'follow-up' ? 'bg-yellow-100 text-yellow-800' :
                    lead.status === 'qualified' ? 'bg-green-100 text-green-800' :
                    lead.status === 'converted' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {lead.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-1">{lead.email}</p>
                <p className="text-sm text-gray-600 mb-2">{lead.phone}</p>
                {lead.company && (
                  <p className="text-sm text-gray-500">{lead.company}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default FilterPage