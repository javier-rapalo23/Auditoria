// App.tsx
import React, { useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./theme/theme";

// Layout principal
import AppLayout from "./components/AppLayout";
// Pantalla de Login
import Login from "./Screens/Login";

// Rutas que definimos en archivo aparte
import AppRoutes from "./routes/AppRoutes";

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // Al hacer login, cambiamos el estado
  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  return (
    <ThemeProvider theme={theme}>
      {isLoggedIn ? (
        // Si está logueado, mostramos el layout con sus rutas
        <AppLayout>
          <AppRoutes />
        </AppLayout>
      ) : (
        // Si NO está logueado, solo mostramos la pantalla de Login
        <Login onLogin={handleLogin} />
      )}
    </ThemeProvider>
  );
};

export default App;

