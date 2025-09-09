import React from 'react';
import { Typography, Paper, Box } from '@mui/material';

const OrdersAdmin = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Управление заказами
      </Typography>
      <Paper sx={{ p: 2 }}>
        <Typography>Здесь будет список заказов.</Typography>
      </Paper>
    </Box>
  );
};

export default OrdersAdmin;
