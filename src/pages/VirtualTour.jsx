import React from "react";
import { Paper, Typography } from "@mui/material";

export default function VirtualTour() {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5">Virtual Tour</Typography>
      <Typography sx={{ mt: 2 }}>This page can host an interactive 3D gallery or a guided slideshow. Integrate WebGL / react-three-fiber for immersive tours.</Typography>
      <img src="https://picsum.photos/seed/tour/1200/500" alt="tour" style={{ width: "100%", borderRadius: 8, marginTop: 12 }} />
    </Paper>
  );
}
