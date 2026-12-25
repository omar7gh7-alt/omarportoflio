import React, { useState } from "react";
import { Routes, Route, Link, useLocation, Navigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Stack,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import HomePage from "./HomePage";
import AboutPage from "./AboutPage";
import PortfolioPage from "./PortfolioPage";
import ContactPage from "./ContactPage";

const starlitTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#CAA378",
      contrastText: "#0C0805",
    },
    secondary: {
      main: "#DFD1C2",
      contrastText: "#0C0805",
    },
    background: {
      default: "#180D09",
      paper: "#28150D",
    },
    text: {
      primary: "#DFD1C2",
      secondary: "#CAA378",
    },
    divider: "rgba(202, 163, 120, 0.25)",
  },
  typography: {
    fontFamily: "'Lato', 'Poppins', sans-serif",
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
});

const navItems = [
  { label: "Home", path: "/" },
  { label: "About me", path: "/about" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Contact me", path: "/contact" },
];

export default function App() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <ThemeProvider theme={starlitTheme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          bgcolor: "background.default",
        }}
      >
        <AppBar
          position="sticky"
          color="transparent"
          elevation={0}
          sx={{
            py: 1.5,
            bgcolor: "rgba(24, 13, 9, 0.92)",
            backdropFilter: "blur(8px)",
            borderBottom: "1px solid rgba(202, 163, 120, 0.2)",
          }}
        >
          <Container maxWidth="lg">
            <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
              <Typography
                component={Link}
                to="/"
                variant="h5"
                sx={{
                  textDecoration: "none",
                  fontWeight: 800,
                  color: "#DFD1C2",
                  letterSpacing: 1,
                }}
              >
                OMAR
              </Typography>

              <Stack
                direction="row"
                spacing={4}
                sx={{ display: { xs: "none", md: "flex" } }}
              >
                {navItems.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <Typography
                      key={item.path}
                      component={Link}
                      to={item.path}
                      sx={{
                        textDecoration: "none",
                        color: isActive ? "#CAA378" : "#DFD1C2",
                        fontWeight: isActive ? 700 : 500,
                        fontSize: "0.85rem",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        transition: "0.3s",
                        "&:hover": { color: "#CAA378" },
                      }}
                    >
                      {item.label}
                    </Typography>
                  );
                })}
              </Stack>

              <Stack direction="row" spacing={1.5} alignItems="center">
                <Button
                  component={Link}
                  to="/contact"
                  variant="contained"
                  color="primary"
                  sx={{
                    display: { xs: "none", sm: "inline-flex" },
                    px: 3,
                    py: 1,
                    borderRadius: "4px",
                    color: "#0C0805",
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor: "#DFD1C2",
                    },
                  }}
                >
                  Hire Me
                </Button>

                <IconButton
                  color="inherit"
                  aria-label="open navigation menu"
                  onClick={handleDrawerToggle}
                  sx={{
                    display: { xs: "inline-flex", md: "none" },
                    color: "#DFD1C2",
                  }}
                >
                  <MenuIcon />
                </IconButton>
              </Stack>
            </Toolbar>
          </Container>
        </AppBar>

        <Drawer
          anchor="right"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          PaperProps={{
            sx: {
              width: 260,
              bgcolor: "#180D09",
              color: "#DFD1C2",
              borderLeft: "1px solid rgba(202, 163, 120, 0.25)",
            },
          }}
        >
          <Box
            sx={{
              p: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography variant="h6" fontWeight={700} color="#CAA378">
              OMAR
            </Typography>
            <IconButton onClick={handleDrawerToggle} sx={{ color: "#DFD1C2" }}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Divider sx={{ borderColor: "rgba(202, 163, 120, 0.25)" }} />
          <List sx={{ px: 1 }}>
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <ListItem key={item.path} disablePadding sx={{ my: 0.5 }}>
                  <ListItemButton
                    component={Link}
                    to={item.path}
                    onClick={handleDrawerToggle}
                    selected={isActive}
                    sx={{
                      borderRadius: "6px",
                      color: isActive ? "#0C0805" : "#DFD1C2",
                      fontWeight: isActive ? 700 : 500,
                      bgcolor: isActive ? "#CAA378" : "transparent",
                    }}
                  >
                    <ListItemText primary={item.label} />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </Drawer>

        <Box
          component="main"
          sx={{ flex: 1, display: "flex", flexDirection: "column" }}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
