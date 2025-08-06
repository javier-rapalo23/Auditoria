import React from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  IconButton,
} from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import HistoryIcon from "@mui/icons-material/History";
import GroupIcon from "@mui/icons-material/Group";
import SettingsIcon from "@mui/icons-material/Settings";

const Home: React.FC = () => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        backgroundColor: "#F9FAFB", // Fondo claro
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        p: 4,
      }}
    >
      {/* Título principal */}
      <Typography
        variant="h4"
        sx={{
          fontWeight: "bold",
          mb: 2,
          color: "#144272", // Color principal
        }}
      >
        Bienvenido 
      </Typography>
      <Typography
        variant="subtitle1"
        sx={{
          mb: 4,
          color: "#3B3B3B", // Texto descriptivo
          textAlign: "center",
          maxWidth: "600px",
        }}
      >
        Administra tus órdenes de producción, configura tus parámetros, y accede
        a un histórico completo de archivos cargados. Comienza seleccionando
        una opción a continuación:
      </Typography>

      {/* Botones de acceso rápido */}
      <Grid
        container
        spacing={3}
        justifyContent="center"
        sx={{ maxWidth: "900px", width: "100%" }}
      >
        {/* Botón 1: Ingresar Archivos */}
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={3}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              p: 3,
              borderRadius: 3,
              backgroundColor: "#FFFFFF",
              "&:hover": {
                backgroundColor: "rgba(20, 66, 114, 0.1)", // Efecto hover
              },
            }}
          >
            <IconButton
              sx={{
                backgroundColor: "#144272",
                color: "#FFFFFF",
                mb: 2,
                "&:hover": {
                  backgroundColor: "#0D3A5C",
                },
              }}
            >
              <UploadFileIcon sx={{ fontSize: 40 }} />
            </IconButton>
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                color: "#144272",
              }}
            >
              Ingresar Archivos
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#3B3B3B", textAlign: "center", mt: 1 }}
            >
              Carga y gestiona tus archivos de órdenes de producción.
            </Typography>
          </Paper>
        </Grid>

        {/* Botón 2: Histórico */}
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={3}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              p: 3,
              borderRadius: 3,
              backgroundColor: "#FFFFFF",
              "&:hover": {
                backgroundColor: "rgba(20, 66, 114, 0.1)",
              },
            }}
          >
            <IconButton
              sx={{
                backgroundColor: "#144272",
                color: "#FFFFFF",
                mb: 2,
                "&:hover": {
                  backgroundColor: "#0D3A5C",
                },
              }}
            >
              <HistoryIcon sx={{ fontSize: 40 }} />
            </IconButton>
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                color: "#144272",
              }}
            >
              Histórico
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#3B3B3B", textAlign: "center", mt: 1 }}
            >
              Revisa y administra los archivos cargados previamente.
            </Typography>
          </Paper>
        </Grid>

        {/* Botón 3: Usuarios */}
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={3}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              p: 3,
              borderRadius: 3,
              backgroundColor: "#FFFFFF",
              "&:hover": {
                backgroundColor: "rgba(20, 66, 114, 0.1)",
              },
            }}
          >
            <IconButton
              sx={{
                backgroundColor: "#144272",
                color: "#FFFFFF",
                mb: 2,
                "&:hover": {
                  backgroundColor: "#0D3A5C",
                },
              }}
            >
              <GroupIcon sx={{ fontSize: 40 }} />
            </IconButton>
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                color: "#144272",
              }}
            >
              Usuarios
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#3B3B3B", textAlign: "center", mt: 1 }}
            >
              Gestiona los usuarios y roles del sistema.
            </Typography>
          </Paper>
        </Grid>

        {/* Botón 4: Configuración */}
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={3}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              p: 3,
              borderRadius: 3,
              backgroundColor: "#FFFFFF",
              "&:hover": {
                backgroundColor: "rgba(20, 66, 114, 0.1)",
              },
            }}
          >
            <IconButton
              sx={{
                backgroundColor: "#144272",
                color: "#FFFFFF",
                mb: 2,
                "&:hover": {
                  backgroundColor: "#0D3A5C",
                },
              }}
            >
              <SettingsIcon sx={{ fontSize: 40 }} />
            </IconButton>
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                color: "#144272",
              }}
            >
              Configuración
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#3B3B3B", textAlign: "center", mt: 1 }}
            >
              Ajusta los parámetros generales del sistema.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Home;
