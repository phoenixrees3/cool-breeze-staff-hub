import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import AIAssistant from './pages/AIAssistant'
import Announcements from './pages/Announcements'
import FieldTechnicians from './pages/FieldTechnicians'
import HumanResources from './pages/HumanResources'
import FinanceAccounting from './pages/FinanceAccounting'
import SafetyCompliance from './pages/SafetyCompliance'
import CustomerService from './pages/CustomerService'
import AdminManagement from './pages/AdminManagement'
import SOPs from './pages/SOPs'
import Onboarding from './pages/Onboarding'
import TeamDirectory from './pages/TeamDirectory'
import EquipmentParts from './pages/EquipmentParts'
import VendorContacts from './pages/VendorContacts'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="ai-assistant" element={<AIAssistant />} />
          <Route path="announcements" element={<Announcements />} />
          <Route path="departments/field-technicians" element={<FieldTechnicians />} />
          <Route path="departments/human-resources" element={<HumanResources />} />
          <Route path="departments/finance-accounting" element={<FinanceAccounting />} />
          <Route path="departments/safety-compliance" element={<SafetyCompliance />} />
          <Route path="departments/customer-service" element={<CustomerService />} />
          <Route path="departments/admin-management" element={<AdminManagement />} />
          <Route path="resources/sops" element={<SOPs />} />
          <Route path="resources/onboarding" element={<Onboarding />} />
          <Route path="resources/team-directory" element={<TeamDirectory />} />
          <Route path="resources/equipment" element={<EquipmentParts />} />
          <Route path="resources/vendors" element={<VendorContacts />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
