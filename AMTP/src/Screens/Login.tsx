import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Container,
  Paper,
  IconButton,
  useMediaQuery,
  useTheme
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { AMTPapi } from "../api/AMTPApi";

interface LoginProps {
  onLogin: (userData: { activo: boolean }) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [user, setUser] = useState<string>("");
  const [pass, setPass] = useState<string>("");
  const [logging, setLogging] = useState<boolean>(false);
  const [showPass, setShowPass] = useState<boolean>(false);

  // Hooks de MUI para estilos responsivos
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  const handleLogin = async () => {
    if (!logging) {
      setLogging(true);
      try {
        // Ajusta la ruta de tu endpoint según corresponda
        const response = await AMTPapi.get<{ activo: boolean }[]>(
          `/AMTP/usuario/${user}/${pass}`
        );

        const data = response.data;
        if (data[0]?.activo) {
          const userData = response.data as { activo: boolean }[];
          console.log("Inicio de sesión exitoso:", userData[0]);
          setUser("");
          setPass("");
          onLogin(response.data[0]);
        } else {
          alert("Usuario o contraseña incorrectos.");
        }
      } catch (error) {
        console.error("Error al conectar con el servidor:", error);
        alert("Error de conexión. No se pudo conectar al servidor.");
      } finally {
        setLogging(false);
      }
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: isSmallScreen ? "column" : "row",
        height: "100vh",
        width: "100vw",
      }}
    >
      {/* Sección de la imagen / branding a la izquierda */}
      <Box
        sx={{
          width: isSmallScreen ? "100%" : "50%",
          height: isSmallScreen ? "40vh" : "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#f2f5f9",
          
          color: "#fff",
          
        }}
      >
        <Box
          component="img"
          src={"src/assets/Logo1.png"}
          alt="Logo"
          sx={{
            maxWidth: "600px",
            marginBottom: 2,
          }}
        />
        <Box
          component="img"
          src={"src/assets/camisa.png"}
          alt="Camisa"
          sx={{
            maxWidth: "400px",
          }}
        />
      </Box>

      {/* Formulario a la derecha */}
      <Box
        sx={{
          width: isSmallScreen ? "100%" : "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
         
          background: `linear-gradient(135deg, #0A2647 30%, #144272 90%)`,
        }}
      >
        <Container
          maxWidth="sm"
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            py: 4,
          }}
        >
          <Paper
            elevation={5}
            sx={{
              padding: 4,
              width: "100%",
              borderRadius: 2,
              backgroundColor: "#fff",
            }}
          >
            <Typography
              variant="h4"
              align="center"
              gutterBottom
              sx={{ color: "#041d34", fontWeight: "bold" }}
            >
              Iniciar sesión
            </Typography>
            <Box mb={3}>
              <TextField
                label="Usuario"
                fullWidth
                variant="outlined"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                required
              />
            </Box>
            <Box
              mb={3}
              sx={{ position: "relative", display: "flex", alignItems: "center" }}
            >
              <TextField
                label="Contraseña"
                type={showPass ? "text" : "password"}
                fullWidth
                variant="outlined"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                required
              />
              <IconButton
                onClick={() => setShowPass(!showPass)}
                edge="end"
                sx={{ position: "absolute", right: 10 }}
              >
                {showPass ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </Box>
            <Button
              variant="contained"
              fullWidth
              onClick={handleLogin}
              disabled={logging}
              sx={{
                bgcolor: "#041d34",
                "&:hover": {
                  bgcolor: "#023155",
                },
                fontWeight: "bold",
                color: "#fff",
                py: 1.5,
              }}
            >
              {logging ? "Iniciando sesión..." : "Iniciar sesión"}
            </Button>
          </Paper>
        </Container>
      </Box>
    </Box>
  );
};

export default Login;
