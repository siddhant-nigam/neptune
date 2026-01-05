import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Document from './components/Document'

function App() {

  return (
    <div className="flex min-h-screen w-full bg-gray-50">
      <Sidebar />
      <Document />
    </div>
  )
}

export default App
