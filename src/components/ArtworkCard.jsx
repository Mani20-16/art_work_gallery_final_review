import React from "react";
import { Card, CardMedia, CardContent, Typography, CardActions, Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function ArtworkCard({ art }) {
  return (
    <Card>
      <CardMedia component="img" height="200" image={art.image} alt={art.title} />
      <CardContent>
        <Typography gutterBottom variant="h6">{art.title}</Typography>
        <Typography variant="subtitle2" color="text.secondary">{art.artist}</Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>{art.description?.slice(0, 80)}{art.description?.length > 80 ? "..." : ""}</Typography>
      </CardContent>
      <CardActions>
        <Button size="small" component={RouterLink} to={`/artworks/${art.id}`}>View</Button>
        <Button size="small">Like ({art.likes || 0})</Button>
      </CardActions>
    </Card>
  );
}
