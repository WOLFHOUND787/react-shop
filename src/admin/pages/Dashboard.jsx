import React from 'react';
import { Typography, Paper, Box } from '@mui/material';

const Dashboard = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Панель управления
      </Typography>
      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography>Здесь будет краткая статистика по заказам и товарам.</Typography>
      </Paper>
    </Box>
  );
};

export default Dashboard;
