import React from "react";
import { Paper, Typography } from "@mui/material";

export default function CuratorDashboard() {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5">Curator Dashboard</Typography>
      <Typography sx={{ mt: 1 }}>Create exhibitions, curate artworks, and add curator notes. (Implement forms and schedule features here.)</Typography>
    </Paper>
  );
}
