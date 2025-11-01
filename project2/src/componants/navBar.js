import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { Link } from "react-router-dom";
import "./style/navBar.css"


export default function Navbar() {
  return (
    <div id="navbar">
      <AppBar
        position="static"
        style={{
          backgroundColor: "rgba(80, 59, 59, 1)",
          color: "rgba(255, 255, 255, 1)",
          height: "100px",
          paddingTop: "15px",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography className="title" variant="h6" sx={{ fontWeight: "bold" }}>
            Dolls Store
          </Typography>

          <Box>
            <ul className="pages">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/purchase">Purchase</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </Box>
        </Toolbar>
      </AppBar>
    </div>
  );
}
