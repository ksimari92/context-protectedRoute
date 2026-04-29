import { NavLink } from "react-router-dom"

const NavBarUser = () => {


    return (
        <nav>
            <ul style={{ display: "flex", gap: "1rem" }}>
                <NavLink to="/dashboard">
                    Dashboard
                </NavLink>
                <NavLink to="/historial">
                    Historial
                </NavLink>
                <NavLink to="/perfil">
                    Mi perfil
                </NavLink>
            </ul>
        </nav>
    )
}

export default NavBarUser