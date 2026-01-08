import React from 'react';
import { Box, Button } from '@mui/material';
import { useNavigate } from 'react-router';

const ServiceAdd = () => {
  const navigate = useNavigate();
  return (
    <>
      <Box p={2}>
        <Button fullWidth variant="contained" onClick={() => navigate('/apps/service/create')}>
          Add New Service
        </Button>
      </Box>
    </>
  );
};

export default ServiceAdd;
