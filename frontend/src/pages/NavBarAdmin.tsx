import { NavLink } from "react-router-dom"

const NavBarAdmin = () => {
    return (
        <nav>
            <ul style={{ display: "flex", gap: "1rem" }}>
                <NavLink to="/dashboard">
                    Dashboard
                </NavLink>
                <NavLink to="/clientes">
                    Clientes
                </NavLink>
                <NavLink to="/turnos">
                    Gestion de turnos
                </NavLink>
                <NavLink to="/reportes">
                    Reportes
                </NavLink>
            </ul>
        </nav>
    )
}

export default NavBarAdmin