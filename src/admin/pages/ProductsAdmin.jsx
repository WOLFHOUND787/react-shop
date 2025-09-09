import React from 'react';
import { Typography, Paper, Box, Button } from '@mui/material';

const ProductsAdmin = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Управление товарами
      </Typography>
      <Paper sx={{ p: 2, mb: 2 }}>
        <Button variant="contained" color="primary">
          Добавить товар
        </Button>
        <Typography sx={{ mt: 2 }}>Здесь будет список товаров.</Typography>
      </Paper>
    </Box>
  );
};

export default ProductsAdmin;
