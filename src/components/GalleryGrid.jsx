import React from "react";
import { Grid } from "@mui/material";
import ArtworkCard from "./ArtworkCard";

export default function GalleryGrid({ artworks }) {
  return (
    <Grid container spacing={3}>
      {artworks.map((a) => (
        <Grid item key={a.id} xs={12} sm={6} md={4}>
          <ArtworkCard art={a} />
        </Grid>
      ))}
    </Grid>
  );
}
