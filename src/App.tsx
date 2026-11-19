
import React from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'

function App() {
  return (
    <div className='flex h-screen '>
      <Sidebar />

      <div className='flex-1 flex flex-col min-wid-0'>
        <Header />
      </div>

    </div>
  )
}

export default App
