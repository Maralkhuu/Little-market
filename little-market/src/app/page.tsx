import React from 'react'
import { CartProvider } from '../../Provider/CartProvider'
import { Header } from '../../components/Header'

const page = () => {
  return (<CartProvider>
    <div>
      <Header/>
    </div>
  </CartProvider>
  )
}

export default page