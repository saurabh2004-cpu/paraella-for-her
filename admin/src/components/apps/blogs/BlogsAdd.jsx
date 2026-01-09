import React from 'react';
import { Box, Button } from '@mui/material';
import { useNavigate } from 'react-router';

const BlogsAdd = () => {
  const navigate = useNavigate();
  return (
    <>
      <Box p={2}>
        <Button fullWidth variant="contained" onClick={() => navigate('/apps/blogs/create')}>
          Add New Blog
        </Button>
      </Box>
    </>
  );
};

export default BlogsAdd;
