import React from "react";
import { CssBaseline, Container } from "@mui/material";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RoutesView from "./routes";

export default function App() {
  return (
    <>
      <CssBaseline />
      <Navbar />
      <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>
        <RoutesView />
      </Container>
      <Footer />
    </>
  );
}
