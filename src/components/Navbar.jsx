import React, { useContext } from "react";
import { AppBar, Toolbar, Typography, Button, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

export default function Navbar() {
  const { user, setUser, darkMode, setDarkMode } = useContext(AppContext);
  const navigate = useNavigate();

  const logout = () => {
    setUser(null);
    navigate("/");
  };

  return (
    <AppBar position="static" color={darkMode ? "default" : "primary"}>
      <Toolbar>
        <IconButton edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>
        <Typography variant="h6" component={RouterLink} to="/" sx={{ color: "inherit", textDecoration: "none", flexGrow: 1 }}>
          Virtual Art Gallery
        </Typography>

        <Button component={RouterLink} to="/artworks" color="inherit">Artworks</Button>
        <Button component={RouterLink} to="/tour" color="inherit">Virtual Tour</Button>
        <Button component={RouterLink} to="/artist" color="inherit">Artist</Button>

        {user ? (
          <>
            <Typography sx={{ mx: 2 }}>{user.name}</Typography>
            <Button color="inherit" onClick={logout}>Logout</Button>
          </>
        ) : (
          <Button component={RouterLink} to="/login" color="inherit">Login</Button>
        )}

        <Button color="inherit" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light" : "Dark"}
        </Button>
      </Toolbar>
    </AppBar>
  );
}
