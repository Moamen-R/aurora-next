'use client'
import React, { createContext, useContext, useState, useMemo } from 'react'
import { CATALOG } from './data/catalog'

export type CartItem = {
  id: string
  name: string
  price: number
  image: string
  grind?: string
  qty: number
  origin?: string
}

type CartContextType = {
  items: CartItem[]
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (item: Omit<CartItem,'qty'>, qty?: number) => void
  removeItem: (id: string) => void
  updateQty: (id: string, qty: number) => void
  clear: () => void
  count: number
  subtotal: number
  shipping: number
  total: number
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const addItem = (item: Omit<CartItem,'qty'>, qty = 1) => {
    setItems(prev => {
      const found = prev.find(p => p.id === item.id && p.grind === item.grind)
      if (found) {
        return prev.map(p => p.id === found.id && p.grind === found.grind ? { ...p, qty: p.qty + qty } : p)
      }
      return [...prev, { ...item, qty }]
    })
    setIsOpen(true)
  }

  const removeItem = (id: string) => setItems(prev => prev.filter(p => p.id !== id))
  const updateQty = (id: string, qty: number) => {
    if (qty < 1) return removeItem(id)
    setItems(prev => prev.map(p => p.id === id ? { ...p, qty } : p))
  }
  const clear = () => setItems([])

  const count = useMemo(()=> items.reduce((s,i)=>s+i.qty,0), [items])
  const subtotal = useMemo(()=> items.reduce((s,i)=>s+i.price*i.qty,0), [items])
  const shipping = subtotal > 35 || subtotal === 0 ? 0 : 4.5
  const total = subtotal + shipping

  const openCart = () => setIsOpen(true)
  const closeCart = () => setIsOpen(false)

  return (
    <CartContext.Provider value={{ items, isOpen, openCart, closeCart, addItem, removeItem, updateQty, clear, count, subtotal, shipping, total }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(){
  const ctx = useContext(CartContext)
  if(!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

export { CATALOG } from './data/catalog'
