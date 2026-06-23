import { useState } from 'react'
import Dashboard from './components/Dashboard'
import './App.css'

export type ViewType =
  | 'dashboard'
  | 'orders'
  | 'new-order'
  | 'admin-management'
  | 'vendor-management'
  | 'rider-management'
  | 'finance-management'
  | 'operation-pickup'
  | 'operation-dispatch'
  | 'operation-oov'
  | 'operation-return'
  | 'operation-hold'
  | 'operation-loss'
  | 'cx-tickets'
  | 'cx-remarks'

function App() {

  const [view, setView] = useState<ViewType>('new-order')

  // Only render Dashboard and pass setView so all navigation is handled in the sidebar
  return <Dashboard setView={(value) => setView(value)} view={view} />
}

export default App
