import React from 'react'
import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { Provider } from 'react-redux'
import { store } from '../redux/store.js'

export default function MainLayout() {
  return (
    <Provider store={store}>
      <Header />
        <Outlet />
      <Footer />
    </Provider>
  )
}
