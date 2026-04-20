import React from 'react'
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom'
// import NavbarSection from '../layout/NavbarSection'
import Home from '../pages/Home'

// import Error404 from '../pages/Error404'
// import FooterSection from '../layout/footerSection'

const Routing = () => {

  return (
    <Router>
      {/* <NavbarSection /> */}
      <Routes>
        <Route path='/' element={<Home />} />
        

        {/* <Route path='*' element={<Error404 />} /> */}
      </Routes>
      {/* <FooterSection /> */}
    </Router>
  )
}

export default Routing