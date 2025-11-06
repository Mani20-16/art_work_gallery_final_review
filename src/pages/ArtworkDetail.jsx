import React from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, Button, Paper } from "@mui/material";
import Loader from "../components/Loader";
import ErrorBox from "../components/ErrorBox";
import useFetch from "../hooks/useFetch";
import { mockApi } from "../api/mockApi";

export default function ArtworkDetail() {
  const { id } = useParams();
  const { data: art, loading, error } = useFetch(() => mockApi.fetchArtworkById(id), [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorBox message={error} />;
  if (!art) return <ErrorBox message="Artwork not found." />;

  return (
    <Paper sx={{ p: 3 }}>
      <img src={art.image} alt={art.title} style={{ width: "100%", borderRadius: 8 }} />
      <Box sx={{ mt: 2 }}>
        <Typography variant="h4">{art.title}</Typography>
        <Typography variant="subtitle1" color="text.secondary">{art.artist}</Typography>
        <Typography sx={{ mt: 2 }}>{art.description}</Typography>
        <Typography variant="h6" sx={{ mt: 2 }}>Price: ₹{art.price}</Typography>
        <Button variant="contained" sx={{ mt: 2 }}>Simulate Purchase</Button>
      </Box>
    </Paper>
  );
}
