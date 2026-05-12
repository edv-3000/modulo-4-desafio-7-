import { useContext } from "react"
import { Estado } from "./ContextToken"
import { Link } from "react-router-dom"
import { Navigate } from "react-router-dom"


const Profile=()=>{


  const { Token, Login, Logout } = useContext(Estado)
  
    return(Token ?
        <div className="d-flex justify-content-center mt-5">
  <div className="card  shadow p-3">
    <h4 className="text-center">usuario: pruebausuario@gmail.com</h4>

    <Link to="/" className="btn btn-primary w-100" onClick={()=>{Logout()}} >
      cerrar sesion
    </Link>

  </div>
 </div>
 : <Navigate to="/loginpage"/>
    )
}

export default Profile