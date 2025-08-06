import React from "react";
import {
  Box,
  CssBaseline,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  useTheme,
  useMediaQuery,
  Avatar,
  Tooltip,
  Menu,
  MenuItem,
  Typography
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import HistoryIcon from "@mui/icons-material/History";
import GroupIcon from "@mui/icons-material/Group";
import { styled } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import { useNavigate } from "react-router-dom";
const drawerWidth = 240;

const StyledAppBar = styled(AppBar)(({ theme }) => ({
    zIndex: theme.zIndex.drawer + 1,
    // transition: theme.transitions.create(["width", "margin"], {
    //   easing: theme.transitions.easing.sharp,
    //   duration: theme.transitions.duration.leavingScreen,
    // }),
  }));

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Estado para menú de usuario (ejemplo)
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const openUserMenu = Boolean(anchorEl);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Manejo de menú de usuario (ejemplo)
  const handleAvatarClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleUserMenuClose = () => {
    setAnchorEl(null);
  };

  // Contenido de la barra lateral
  const drawer = (
    <Box
      sx={{
        height: "100%",
        backgroundColor: "rgba(236, 252, 255, 0.2)",
        color: "#rgb(100, 100, 100)",
        display: "flex",

        flexDirection: "column",
        borderRight: "1px solid rgba(0, 0, 0, 0.2)",
      }}
    >
      {/* Sección de logo / branding */}
       <Box
        sx={{
          p: 2,
         
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
        }}
      >
        <img
         onClick={() => navigate("/")}
          src="/src/assets/Logo1.png"
          alt="Intermoda"
          style={{ maxWidth: drawerWidth - 32 }}
        />
      </Box> 
      <Typography
    sx={{
      p: 2,
      fontWeight: 600,
      color: "rgb(100, 100, 100)", // Color rojo consistente
      fontSize: "16px",
      textTransform: "uppercase", // Texto en mayúsculas para estilo
      letterSpacing: "0.5px",
    }}
  >
    Ingresar Archivos
  </Typography>
  <List sx={{ flexGrow: 0 ,  p: 0, mt: 1}}>
    <ListItemButton
    onClick={() => navigate("/uploadTejidoPunto")}
      sx={{
        "&:hover": {
          backgroundColor: "rgba(0, 0, 0, 0.05)", // Hover más sutil
        },
        borderRadius: 1, // Bordes redondeados para botones
        mx: 1, // Margen horizontal
        my: 0.5, // Margen vertical
      }}
    >
      <ListItemIcon sx={{ color: "rgb(100, 100, 100)" }}>
        <UploadFileIcon />
      </ListItemIcon>
      <ListItemText
        primary="Tejido y Punto"
        primaryTypographyProps={{
          sx: { fontSize: "14px", fontWeight: 500, color: "rgb(100, 100, 100)" },
        }}
      />
    </ListItemButton>
    <ListItemButton
    onClick={() => navigate("/uploadDenim")}
      sx={{
        "&:hover": {
          backgroundColor: "rgba(0, 0, 0, 0.05)",
        },
        borderRadius: 1,
        mx: 1,
        my: 0.5,
      }}
    >
      <ListItemIcon sx={{ color: "rgb(100, 100, 100)" }}>
        <UploadFileIcon />
      </ListItemIcon>
      <ListItemText
        primary="Denim"
        primaryTypographyProps={{
          sx: { fontSize: "14px", fontWeight: 500, color: "rgb(100, 100, 100)" },
        }}
      />
    </ListItemButton>
  </List>

  {/* Sección de configuración */}
  <Typography
    sx={{
      p: 2,
      fontWeight: 600,
      color: "rgb(100, 100, 100)",
      fontSize: "16px",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
    }}
  >
    Configuración
  </Typography>
  <List  sx={{ flexGrow: 1 ,p: 0, mt: 1 }}>
    <ListItemButton
      sx={{
        "&:hover": {
          backgroundColor: "rgba(0, 0, 0, 0.05)",
        },
        borderRadius: 1,
        mx: 1,
        my: 0.5,
      }}
    >
      <ListItemIcon sx={{ color: "rgb(100, 100, 100)" }}>
        <HistoryIcon />
      </ListItemIcon>
      <ListItemText
        primary="Histórico"
        primaryTypographyProps={{
          sx: { fontSize: "14px", fontWeight: 500, color: "rgb(100, 100, 100)" },
        }}
      />
    </ListItemButton>
    <ListItemButton
      sx={{
        "&:hover": {
          backgroundColor: "rgba(0, 0, 0, 0.05)",
        },
        borderRadius: 1,
        mx: 1,
        my: 0.5,
      }}
    >
      <ListItemIcon sx={{ color: "rgb(100, 100, 100)" }}>
        <GroupIcon />
      </ListItemIcon>
      <ListItemText
        primary="Usuarios"
        primaryTypographyProps={{
          sx: { fontSize: "14px", fontWeight: 500, color: "rgb(100, 100, 100)" },
        }}
      />
    </ListItemButton>
  </List>

      {/* Pie de página con copyright */}
      
    </Box>
  );

  return (
    <Box sx={{  display: "flex", minHeight: "100vh",flexDirection: "row", width: "100vw",}}>
      <CssBaseline />

      {/* Barra superior */}
      <StyledAppBar position="fixed" elevation={0} sx={{backgroundColor: "#ffffff",borderBottom:"1px solid rgba(0, 0, 0, 0.2)",zIndex: (theme) => theme.zIndex.drawer - 1}}>
        <Toolbar
          sx={{
            backgroundColor: "#fff",
            color: "#000",
            display: "flex",
            justifyContent: "space-between", // Espacio entre icono y avatar
            alignItems: "center",
            minHeight: "64px",
            px: 2,
          }}
        >
          {/* Menú hamburguesa + Logo */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { md: "none" } }} // Solo visible en pantallas pequeñas
            >
              <MenuIcon />
            </IconButton>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <img
                src="/src/assets/Logo1.png"
                alt="Intermoda"
                style={{ maxHeight: "40px", marginRight: "1rem" }}
              />
              
            </Box>
          </Box>

          {/* Avatar o menú de usuario (opcional) */}
          <Box>
            <Tooltip title="Abrir menú de usuario">
              <IconButton onClick={handleAvatarClick}>
                <Avatar
                  alt="User"
                  src="/src/assets/avatar_sample.png" // Cambia la ruta de tu avatar
                />
              </IconButton>
            </Tooltip>
            <Menu
              anchorEl={anchorEl}
              open={openUserMenu}
              onClose={handleUserMenuClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
            >
              <MenuItem onClick={handleUserMenuClose}>Perfil</MenuItem>
              <MenuItem onClick={handleUserMenuClose}>Cerrar sesión</MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </StyledAppBar>

      {/* Drawer permanente en pantallas grandes */}
      {!isSmallScreen && (
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            [`& .MuiDrawer-paper`]: {
              width: drawerWidth,
              boxSizing: "border-box",
              borderRight: "none", // Para ocultar línea divisoria
            },
          }}
        >
          {drawer}
        </Drawer>
      )}

      {/* Drawer temporal en pantallas pequeñas */}
      {isSmallScreen && (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            [`& .MuiDrawer-paper`]: {
              width: drawerWidth,
              boxSizing: "border-box",
              borderRight: "none",
            },
          }}
        >
          {drawer}
        </Drawer>
      )}

      {/* Contenido principal */}
      <Box
        sx={{
            flexGrow: 1,
            width: isSmallScreen ? "100%" : `calc(100% - ${drawerWidth}px)`,
            minHeight: "calc(100vh - ${drawerWidth}px)",
            p: 3,
            backgroundColor: "#f2f2f2",
            mt: "64px",
          }}
      >
        {children}
      </Box>
      
    </Box>
  );
};

export default AppLayout;
