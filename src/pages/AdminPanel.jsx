import React from "react";
import { Paper, Typography } from "@mui/material";

export default function AdminPanel() {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5">Admin Panel</Typography>
      <Typography sx={{ mt: 1 }}>Manage users, roles, and gallery settings. (Add user management UI here.)</Typography>
    </Paper>
  );
}
