import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import LeadForm from './components/LeadForm'
import EditLeadForm from './components/EditLeadForm'
import LeadList from './components/LeadList'
import FilterPage from './components/FilterPage'
import { LeadProvider } from './context/LeadContext'
import { ToastProvider } from './context/ToastContext'

function App() {
  return (
    <ToastProvider>
      <LeadProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main className="container mx-auto px-4 py-8">
              <Routes>
                <Route path="/" element={<LeadList />} />
                <Route path="/add-lead" element={<LeadForm />} />
                <Route path="/edit-lead/:id" element={<EditLeadForm />} />
                <Route path="/filter" element={<FilterPage />} />
              </Routes>
            </main>
          </div>
        </Router>
      </LeadProvider>
    </ToastProvider>
  )
}

export default App