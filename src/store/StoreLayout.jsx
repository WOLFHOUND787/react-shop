import React from "react";
import { Outlet, Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material";

const StoreLayout = () => {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Мой магазин
          </Typography>
          <Button color="inherit" component={Link} to="/">
            Главная
          </Button>
          <Button color="inherit" component={Link} to="/catalog">
            Каталог
          </Button>
          <Button color="inherit" component={Link} to="/cart">
            Корзина
          </Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Outlet />
      </Container>
      {/* Футер */}
      <footer
        style={{ textAlign: "center", padding: "20px", background: "#f0f0f0" }}
      >
        <Typography variant="body2" color="text.secondary">
          © 2025 Мой магазин
        </Typography>
      </footer>
    </>
  );
};

export default StoreLayout;
