import React from 'react';
import { Box, Button } from '@mui/material';
import { useNavigate } from 'react-router';

const RecipeAdd = () => {
  const navigate = useNavigate();
  return (
    <>
      <Box p={2}>
        <Button fullWidth variant="contained" onClick={() => navigate('/apps/recipe/create')}>
          Add New Recipe
        </Button>
      </Box>
    </>
  );
};

export default RecipeAdd;
