import { useState } from 'react'
import { useLeads } from '../context/LeadContext'
import { Filter, Edit, Trash2, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Pagination from './Pagination'

function LeadList() {
  const { leads, deleteLead, loading, error, clearError } = useLeads()
  const navigate = useNavigate()
  const [searchText, setSearchText] = useState('')
  const [isDeleting, setIsDeleting] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)

  const filteredLeads = leads.filter(lead => {
    const searchLower = searchText.toLowerCase()
    return (
      lead.name.toLowerCase().includes(searchLower) ||
      lead.email.toLowerCase().includes(searchLower) ||
      (lead.company?.toLowerCase() || '').includes(searchLower) ||
      lead.phone.includes(searchText) ||
      (lead.location?.toLowerCase() || '').includes(searchLower) ||
      (lead.source?.toLowerCase() || '').includes(searchLower) ||
      (lead.status?.toLowerCase() || '').includes(searchLower) ||
      (lead.qualification?.toLowerCase() || '').includes(searchLower) ||
      (lead.interest?.toLowerCase() || '').includes(searchLower) ||
      (lead.assignedTo?.toLowerCase() || '').includes(searchLower) ||
      (lead.notes?.toLowerCase() || '').includes(searchLower)
    )
  })

  // Pagination calculations
  const totalItems = filteredLeads.length
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedLeads = filteredLeads.slice(startIndex, endIndex)

  // Reset to first page when search changes
  const handleSearchChange = (value) => {
    setSearchText(value)
    setCurrentPage(1)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      setIsDeleting(id)
      try {
        await deleteLead(id)
      } catch (error) {
        // Error is handled by context
      } finally {
        setIsDeleting(null)
      }
    }
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'new': return 'bg-blue-100 text-blue-800'
      case 'follow-up': return 'bg-yellow-100 text-yellow-800'
      case 'qualified': return 'bg-green-100 text-green-800'
      case 'converted': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Lead Management</h1>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <button 
            onClick={() => navigate('/filter')}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 font-medium transition-colors"
          >
            <Filter className="h-4 w-4" />
            Filter
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex justify-between items-center">
          <span>{error}</span>
          <button 
            onClick={clearError}
            className="text-red-700 hover:text-red-900 font-bold text-lg"
          >
            ×
          </button>
        </div>
      )}

      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search leads by name, email, phone, status, or any field..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            value={searchText}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="block lg:hidden">
        {paginatedLeads.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No leads found. {searchText && 'Try adjusting your search.'}
          </div>
        ) : (
          <div className="space-y-4">
            {paginatedLeads.map((lead) => (
              <div key={lead._id} className="bg-white rounded-lg shadow-sm border p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-lg">{lead.name}</h3>
                    <p className="text-gray-600">{lead.email}</p>
                    <p className="text-gray-600">{lead.phone}</p>
                    {lead.qualification && <p className="text-gray-600 capitalize">{lead.qualification} lead</p>}
                    {lead.interest && <p className="text-gray-600 capitalize">{lead.interest}</p>}
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => navigate(`/edit-lead/${lead._id}`)}
                      className="text-blue-600 hover:text-blue-800 p-1"
                      title="Edit lead"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(lead._id)}
                      disabled={isDeleting === lead._id}
                      className="text-red-600 hover:text-red-800 p-1 disabled:opacity-50"
                      title="Delete lead"
                    >
                      {isDeleting === lead._id ? (
                        <div className="animate-spin h-4 w-4 border-2 border-red-600 border-t-transparent rounded-full"></div>
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="font-medium">Source:</span> {lead.source || '-'}
                  </div>
                  <div>
                    <span className="font-medium">Assigned:</span> {lead.assignedTo || 'Unassigned'}
                  </div>
                  <div className="col-span-2">
                    <span className="font-medium">Status:</span>
                    <span className={`ml-2 px-2 py-1 text-xs rounded-full ${getStatusColor(lead.status)}`}>
                      {lead.status || 'new'}
                    </span>
                  </div>
                  {lead.notes && (
                    <div className="col-span-2">
                      <span className="font-medium">Notes:</span> {lead.notes}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block bg-white rounded-lg shadow-sm border overflow-hidden">
        {paginatedLeads.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No leads found. {searchText && 'Try adjusting your search.'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Phone Number</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Email</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Qualification</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Interest Level</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Source</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Assigned</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {paginatedLeads.map((lead) => (
                  <tr key={lead._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900">{lead.name}</div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {lead.phone}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {lead.email}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 capitalize">
                      {lead.qualification || '-'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 capitalize">
                      {lead.interest || '-'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 capitalize">
                      {lead.source || '-'}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(lead.status)}`}>
                        {lead.status || 'new'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {lead.assignedTo || 'Unassigned'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => navigate(`/edit-lead/${lead._id}`)}
                          className="text-blue-600 hover:text-blue-800 p-1 rounded"
                          title="Edit lead"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(lead._id)}
                          disabled={isDeleting === lead._id}
                          className="text-red-600 hover:text-red-800 p-1 rounded disabled:opacity-50"
                          title="Delete lead"
                        >
                          {isDeleting === lead._id ? (
                            <div className="animate-spin h-4 w-4 border-2 border-red-600 border-t-transparent rounded-full"></div>
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </div>
  )
}

export default LeadList