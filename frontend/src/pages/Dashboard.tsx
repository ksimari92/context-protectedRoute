import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import styles from "./Dashboard.module.css";
import NavBarAdmin from "./NavBarAdmin";
import NavBarUser from "./NavBarUser";

interface Stats {
  usuarios: number;
  ventas: number;
  proyectos: number;
}

export default function Dashboard() {
  const { user, token, logout, role } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);


  useEffect(() => {
    // Llamada a ruta protegida con el token JWT
    fetch("http://localhost:4000/api/dashboard-data", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setStats(data.stats);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [token]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (


    <div className={styles.container}>


      <header className={styles.header}>
        <h1>📊 Dashboard</h1>
        {role === "admin" ? (<NavBarAdmin />) : (<NavBarUser />)}

        <div className={styles.userInfo}>

          <span>👤 {user?.name || user?.username}</span>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.welcome}>
          <h2>¡Bienvenido, {user?.username}! 🎉</h2>
          <p>Estás viendo una ruta protegida con AuthGuard.</p>
        </div>

        {loading ? (
          <p>Cargando datos...</p>
        ) : (
          <div className={styles.cards}>
            <div className={styles.card}>
              <span className={styles.icon}>👥</span>
              <div>
                <h3>{stats?.usuarios}</h3>
                <p>Usuarios</p>
              </div>
            </div>
            <div className={styles.card}>
              <span className={styles.icon}>💰</span>
              <div>
                <h3>${stats?.ventas?.toLocaleString()}</h3>
                <p>Ventas</p>
              </div>
            </div>
            <div className={styles.card}>
              <span className={styles.icon}>📁</span>
              <div>
                <h3>{stats?.proyectos}</h3>
                <p>Proyectos</p>
              </div>
            </div>
          </div>
        )}

        <div className={styles.tokenBox}>
          <h3>🔑 Tu JWT Token:</h3>
          <code>{token}</code>
        </div>
      </main>
    </div>
  );
}
