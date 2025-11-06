import React from "react";
import { Box, Typography, Button, Paper } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function Home() {
  return (
    <Box>
      <Paper sx={{ p: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>Welcome to the Virtual Art Gallery</Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          Explore artworks, take virtual tours, and manage exhibitions. Built for your SDP review.
        </Typography>
        <Button variant="contained" component={RouterLink} to="/artworks">Browse Artworks</Button>
      </Paper>

      <Typography variant="h5" sx={{ mb: 2 }}>Featured Collections</Typography>
      <img src="https://picsum.photos/seed/hero/1200/300" alt="hero" style={{ width: "100%", borderRadius: 8 }} />
    </Box>
  );
}
