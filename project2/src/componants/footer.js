import React from "react";
import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: "rgba(80, 59, 59, 1)" ,
        color: "#fff",
        textAlign: "center",
        py: 2,
        mt: 5,
        bottom: 0,
        width: "100%",  
       padding: "35px 35px",  
       
      }}
    >
      <Typography variant="body2"
        sx={{ fontSize: "18px" }}>
        © {new Date().getFullYear()} Dolls Store — All Rights Reserved 
      </Typography>
    </Box>
  );
}
