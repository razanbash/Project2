import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import "../style/navBar.css";


export default function Navbar() {
  const pages = ["Home", "Services", "Purchase", "Contact", "About Us"];

  return (
    <div id="navbar">
    <AppBar position="static"  style={{ backgroundColor: "rgb(128, 128, 128)" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          MyWebsite
        </Typography>

        <Box>
          {pages.map((page) => (
            <Button key={page} color="inherit" sx={{ mx: 1 }}>
              {page}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
    </div>
  );
}
