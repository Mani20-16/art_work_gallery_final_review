import React, { useState, useContext } from "react";
import { Paper, TextField, Button, Box } from "@mui/material";
import { mockApi } from "../api/mockApi";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const { setUser } = useContext(AppContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await mockApi.login({ email });
      setUser(user);
      navigate("/");
    } catch {
      alert("Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <form onSubmit={submit}>
        <TextField label="Email" fullWidth value={email} onChange={(e) => setEmail(e.target.value)} sx={{ mb: 2 }} required />
        <Box>
          <Button type="submit" variant="contained" disabled={loading}>{loading ? "Logging in..." : "Login"}</Button>
        </Box>
      </form>
    </Paper>
  );
}
