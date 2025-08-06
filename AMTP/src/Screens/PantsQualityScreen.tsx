import React, { useState, useRef } from "react";
import {
  Typography,
  Box,
  Paper,
  IconButton,
  Snackbar,
  Alert,
  useMediaQuery,
  useTheme,
  Button,
} from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import DeleteIcon from "@mui/icons-material/Delete";
import { AMTPapi } from "../api/AMTPApi";

const TejidoyPuntoScreen: React.FC = () => {
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [files, setFiles] = useState<File[]>([]); // Lista de archivos
  const [notification, setNotification] = useState<string | null>(null);

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  // Referencia para el input de archivo
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = (fileList: FileList | null) => {
    if (!fileList) return;

    const newFiles = Array.from(fileList).filter(
      (file) => !files.some((f) => f.name === file.name) // Evitar duplicados
    );

    setFiles((prevFiles) => [...prevFiles, ...newFiles]);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const fileList = e.dataTransfer.files;
    handleFileUpload(fileList);
  };

  const handleSelectFile = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveFile = (fileName: string) => {
    setFiles((prevFiles) => prevFiles.filter((file) => file.name !== fileName));
  };

  const handleSendFiles = async () => {
    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file, file.name);

      try {
        const response = await AMTPapi.post("/PantsQuality/subirarchivo", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        console.log("Respuesta del servidor:", response.data);
        setNotification(`Archivo ${file.name} subido exitosamente.`);
      } catch (error) {
        console.error("Error al subir el archivo:", error);
        setNotification(`Error al subir el archivo ${file.name}.`);
      }
    }

    // Limpia la lista de archivos después de enviarlos
    setFiles([]);
  };

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Box
        sx={{
          width: isSmallScreen ? "90%" : "60%",
          backgroundColor: "#fff",
          borderRadius: 3,
          boxShadow: 5,
          p: isSmallScreen ? 2 : 4,
          textAlign: "center",
        }}
      >
        <Typography
          variant={isSmallScreen ? "h5" : "h4"}
          sx={{ fontWeight: "bold", mb: 1, color: "#041d34" }}
        >
          Órdenes de Producción
        </Typography>
        <Typography
          variant="subtitle1"
          gutterBottom
          sx={{ color: "#444", mb: 4 }}
        >
          Ingresar archivo de estilo
        </Typography>

        {/* Zona de arrastre y carga */}
        <Paper
          elevation={isDragging ? 6 : 3}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          sx={{
            mx: "auto",
            p: 4,
            border: isDragging ? "2px dashed #144272" : "2px dashed #ccc",
            borderRadius: "8px",
            backgroundColor: isDragging ? "#f0f8ff" : "#ffffff",
            cursor: "pointer",
            transition: "background-color 0.3s ease",
            textAlign: "center",
            "&:hover": {
              backgroundColor: "#f9fafc",
            },
          }}
          onClick={handleSelectFile} // Permite hacer clic en cualquier parte para seleccionar archivo
        >
          <IconButton
            sx={{
              mb: 2,
              "&:hover": { bgcolor: "transparent" },
            }}
            disableRipple
          >
            <UploadFileIcon
              sx={{
                fontSize: 80,
                color: isDragging ? "#134272" : "#144272",
                transition: "color 0.3s ease",
              }}
            />
          </IconButton>
          <Typography variant="h6" sx={{ mb: 2, color: "#333" }}>
            Arrastra y suelta tus archivos aquí
          </Typography>
          <Typography variant="body2" sx={{ mb: 2, color: "#555" }}>
            o haz clic para seleccionarlos manualmente.
          </Typography>
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx, .xls"
            multiple
            hidden
            id="file-upload"
            onChange={(e) => handleFileUpload(e.target.files)}
          />
        </Paper>

        {/* Lista de archivos seleccionados */}
        {files.length > 0 && (
          <Box sx={{ mt: 3, textAlign: "left" }}>
            <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: "bold" }}>
              Archivos seleccionados:
            </Typography>
            {files.map((file) => (
              <Box
                key={file.name}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 1,
                  p: 1,
                  border: "1px solid #ccc",
                  borderRadius: 2,
                  backgroundColor: "#f9f9f9",
                }}
              >
                <Typography variant="body2" sx={{ flexGrow: 1 }}>
                  {file.name}
                </Typography>
                <IconButton
                  color="error"
                  onClick={() => handleRemoveFile(file.name)}
                >
                  <DeleteIcon />
                </IconButton>
              </Box>
            ))}
          </Box>
        )}

        {/* Botón para enviar archivos */}
        <Button
          variant="contained"
          sx={{
            mt: 3,
            fontWeight: "bold",
            backgroundColor: "#144272",
            "&:hover": {
              backgroundColor: "#023155",
            },
          }}
          onClick={handleSendFiles}
          startIcon={<UploadFileIcon />}
          disabled={files.length === 0} // Desactivar si no hay archivos
        >
          Enviar archivos
        </Button>

        {/* Notificación */}
        <Snackbar
          open={!!notification}
          autoHideDuration={3000}
          onClose={() => setNotification(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            severity={notification?.includes("Error") ? "error" : "success"}
            onClose={() => setNotification(null)}
            sx={{ width: "100%" }}
          >
            {notification}
          </Alert>
        </Snackbar>
      </Box>
    </Box>
  );
};

export default TejidoyPuntoScreen;
