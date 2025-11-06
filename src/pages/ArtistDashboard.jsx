import React, { useState } from "react";
import { Box, TextField, Button, Paper } from "@mui/material";
import { mockApi } from "../api/mockApi";
import Loader from "../components/Loader";

export default function ArtistDashboard() {
  const [form, setForm] = useState({ title: "", artist: "", image: "", description: "", price: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await mockApi.createArtwork({ ...form, price: Number(form.price) });
      setMessage("Artwork uploaded successfully.");
      setForm({ title: "", artist: "", image: "", description: "", price: "" });
    } catch (err) {
      setMessage("Error uploading.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <form onSubmit={onSubmit}>
        <TextField fullWidth label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} sx={{ mb: 2 }} required />
        <TextField fullWidth label="Artist" value={form.artist} onChange={(e) => setForm({ ...form, artist: e.target.value })} sx={{ mb: 2 }} required />
        <TextField fullWidth label="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} sx={{ mb: 2 }} required />
        <TextField multiline rows={4} fullWidth label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} sx={{ mb: 2 }} />
        <TextField fullWidth label="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} sx={{ mb: 2 }} required />
        <Button type="submit" variant="contained" disabled={loading}>{loading ? "Uploading..." : "Upload Artwork"}</Button>
      </form>

      {loading && <Loader />}
      {message && <Box sx={{ mt: 2 }}>{message}</Box>}
    </Paper>
  );
}
