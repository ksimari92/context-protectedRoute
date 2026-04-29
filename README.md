# 🔐 React Auth - Login con Rutas Protegidas (AuthGuard)

## 📁 Estructura del Proyecto

```
proyecto/
├── backend/
│   ├── server.js          ← Mini servidor Express + JWT
│   └── package.json
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── main.jsx                    ← Punto de entrada
        ├── App.jsx                     ← Router principal
        ├── index.css
        ├── context/
        │   └── AuthContext.jsx         ← Estado global de auth
        ├── routes/
        │   ├── ProtectedRoute.jsx      ← AuthGuard (rutas privadas)
        │   └── PublicRoute.jsx         ← Redirige si ya logueado
        ├── pages/
        │   ├── Login.jsx + .module.css
        │   └── Dashboard.jsx + .module.css
        └── hooks/
            └── useApi.js               ← Hook para fetch autenticado
```

---

## 🚀 Paso a Paso para Levantar el Proyecto

### PASO 1 — Instalar dependencias del Backend

```bash
cd backend
npm install
```

### PASO 2 — Iniciar el servidor

```bash
npm start
# ✅ Servidor en http://localhost:4000
# 👤 Usuario: admin | Contraseña: 1234
```

### PASO 3 — Instalar dependencias del Frontend (en otra terminal)

```bash
cd frontend
npm install
```

### PASO 4 — Iniciar la app React

```bash
npm run dev
# ✅ App en http://localhost:3000
```

### PASO 5 — Probar

1. Ir a http://localhost:3000 → redirige al login
2. Intentar ir a http://localhost:3000/dashboard → redirige al login (¡AuthGuard funcionando!)
3. Ingresar con admin / 1234
4. Ver el dashboard con datos de la API
5. Cerrar sesión → vuelve al login

---

## 🔑 Credenciales Demo

| Campo    | Valor |
|----------|-------|
| Usuario  | admin |
| Contraseña | 1234 |

---

## 📦 Librerías Usadas

### Frontend
| Librería | Versión | Para qué |
|----------|---------|----------|
| react | ^18 | Framework UI |
| react-router-dom | ^6 | Enrutamiento + Outlet |
| vite | ^5 | Build tool |

### Backend
| Librería | Versión | Para qué |
|----------|---------|----------|
| express | ^4 | Servidor HTTP |
| jsonwebtoken | ^9 | Generar y verificar JWT |
| cors | ^2 | Permitir requests desde el frontend |

---

## 🧠 Conceptos Clave

- **Context API**: Estado global sin Redux
- **useContext / createContext**: Para compartir el auth en toda la app
- **JWT**: Token que viaja en el header Authorization: Bearer xxx
- **Outlet**: Componente de React Router que renderiza rutas hijas
- **Navigate**: Componente para redireccionar programáticamente
- **localStorage**: Persistir el token entre recargas de página
