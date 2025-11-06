import React, { useState } from "react";
import { Box, TextField, MenuItem } from "@mui/material";
import GalleryGrid from "../components/GalleryGrid";
import Loader from "../components/Loader";
import ErrorBox from "../components/ErrorBox";
import useFetch from "../hooks/useFetch";
import { mockApi } from "../api/mockApi";

export default function Artworks() {
  const { data: artworks, loading, error, reload } = useFetch(() => mockApi.fetchArtworks(), []);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");

  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} />;

  const categories = [...new Set((artworks || []).map((a) => a.category).filter(Boolean))];

  const filtered = (artworks || []).filter((a) =>
    a.title.toLowerCase().includes(q.toLowerCase()) &&
    (category ? a.category === category : true)
  );

  return (
    <Box>
      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <TextField label="Search" variant="outlined" value={q} onChange={(e) => setQ(e.target.value)} />
        <TextField select label="Category" value={category} onChange={(e) => setCategory(e.target.value)} sx={{ minWidth: 160 }}>
          <MenuItem value="">All</MenuItem>
          {categories.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
        </TextField>
      </Box>

      <GalleryGrid artworks={filtered} />
    </Box>
  );
}
