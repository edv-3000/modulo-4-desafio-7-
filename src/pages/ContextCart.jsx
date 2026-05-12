import { createContext, useState } from "react"
import { Pizzas } from "../pizzass"

export const Carrito = createContext()

export const CarritoProvider = ({ children }) => {

  const [productos, setProductos] = useState(
    Pizzas.map(e => ({ ...e, cantidad: 0 }))
  )

  const sumar = (id) => {
    const nuevo = productos.map(e =>
      e.id === id ? { ...e, cantidad: e.cantidad + 1 } : e
    )
    setProductos(nuevo)
  }

  const restar = (id) => {
    const nuevo = productos.map(e =>
      e.id === id && e.cantidad > 0
        ? { ...e, cantidad: e.cantidad - 1 }
        : e
    )
    setProductos(nuevo)
  }

  const total = productos.reduce(
    (acc, e) => acc + e.price * e.cantidad,
    0
  )

  return (
    <Carrito.Provider value={{ sumar, restar, productos, total }}>
      {children}
    </Carrito.Provider>
  )
}