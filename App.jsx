import React, { useState } from 'react'
import { Navbar } from './Components/Navbar'
import { Header } from './Components/Header'
import { About } from './Pages/About'

function App() {


  return (
    <>
      <Navbar />
      {/* <Router>
      <Routes>
        <Route/>
      </Routes>
    </Router> */}
      <Header title="Enter the text Area Analysis" />
      {/* <About/> */}

    </>
  )
}

export default App