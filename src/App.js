import React from 'react'
import HeaderPage from './Page/HeaderPage'
import MainPage from './Page/MainPage'
import OverServicesPage from './Page/OverServicesPage'
import OurServicesProject from './Componet/OurServicesProject/OurServicesProject'
import FooterPage from './Page/FooterPage'

function App() {
  return (
    <div className='App'>
      <HeaderPage />
      <MainPage  />
      <OverServicesPage />
      <OurServicesProject/>
      <FooterPage/>
    </div>
  )
}

export default App
