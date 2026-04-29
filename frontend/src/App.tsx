import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    // AQUI USAREMOS EL BROWSERROUTER PARA PODER NAVEGAR ENTRE PAGINAS
    // USAMOS EL AUTHPROVIDER PARA PODER PROTEGER LAS RUTAS Y PARA QUE EL CONTEXTO FUNCIONE EN TODA LA APP
    <BrowserRouter>

      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route element={<PublicRoute />}>
            <Route path="/login" element={<Login />} />
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

      </AuthProvider>
    </BrowserRouter>


  );
}

export default App;



