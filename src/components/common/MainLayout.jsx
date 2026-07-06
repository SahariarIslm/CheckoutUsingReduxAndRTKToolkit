import React from 'react'
import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

export default function MainLayout() {
  return (
    <div>
      <Header />

        <Outlet />

      <Footer />
    </div>
  )
}
