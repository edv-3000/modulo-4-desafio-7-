import { Link, NavLink, } from "react-router-dom";
import { useState } from "react";
import { useContext } from "react";
import { Carrito } from "./pages/ContextCart";
import { Estado } from "./pages/ContextToken";

const Navbar = () => {
  const { total } = useContext(Carrito)
  const { Token, Login, Logout } = useContext(Estado)

  return (
    <nav className="navbar navbar-expand-lg bg-secondary">
      <div className="container-fluid">
        <Link to='/' className="navbar-brand text-light" >PIZZERIA MAMMA MIA!</Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav w-100 gap-3">

            <li className="nav-item">
              <Link to='/' className="btn btn-light bg-secondary text-light">Home</Link>
            </li>

            <li className="nav-item">
              <NavLink to={Token ? "/" : "/loginpage"} onClick={() => { Token ? Logout() : Login() }}
                className="btn btn-light bg-secondary text-light nav-item ">
                {Token ? "logout" : "login"}
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-item btn btn-light bg-secondary text-light"
                to={Token ? "/profile" : "/registerpage"}>
                {Token ? "profile" : "register"}
              </NavLink>
            </li>

            <li className="nav-item">
              <Link to='/pizzas' className="btn btn-light bg-secondary text-light">pizza001</Link>
            </li>


            <li className="nav-item">
              <Link to='/notfound' className="btn btn-light bg-secondary text-light">NotFound</Link>
            </li>

            <li className="nav-item ms-auto">
              <Link to='/cart' className="btn btn-info bg-secondary text-info">Total: ${total}</Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar