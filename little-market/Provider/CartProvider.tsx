"use client"

import { error } from "console"
import { createContext, useState, PropsWithChildren, useContext } from "react"

type Item = Product & {quantity: number}

type CartContextValue = {
    items: Item[]
    totalItems: number
    totalPrice: number
    addItem: (product: Product) => void
    removeItem: (productId: number) => void
}

const CartContext = createContext<null>(null)

export const CartProvider = ({children}: PropsWithChildren)=> {
    const [items, setItems] = useState([])

    return <CartContext.Provider value={{items}} >{children} </CartContext.Provider>
}

export const useCart = () => {
    const context = useContext(CartContext)

    if (!context){
        throw new Error("useCart must be used inside CartProvider.")
    }
    
    return context
}
