import { useContext, useState } from "react"
import { Pizzas } from "../pizzass"
import { Carrito } from "./ContextCart"
import { Estado } from "./ContextToken"

const Cart = () => {

    const { Token, Login, Logout } = useContext(Estado)
    const{sumar,restar,productos,total}= useContext(Carrito)

    return (
        <div>
            <h1>productos</h1>

            {productos.map((e) => {
                return (
                    <div key={e.id}>
                        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                            <img src={e.img} width="80" />
                            <h4>{e.name}</h4>
                            <h4>${e.price}</h4>

                            <button onClick={() => restar(e.id)} style={{  color: "red" }}>-</button>

                            <h5>{e.cantidad}</h5>

                            <button onClick={() => sumar(e.id)} style={{  color: "blue" }}>+</button>
                        </div>
                    </div>
                )
            })}

            <h2>Total: ${total}</h2>

            {Token ? <button>Pagar</button>:null}
        </div>
    )
}

export default Cart