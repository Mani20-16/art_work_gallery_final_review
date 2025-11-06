import React from "react";
import { Alert } from "@mui/material";

export default function ErrorBox({ message }) {
  return <Alert severity="error">{message}</Alert>;
}
