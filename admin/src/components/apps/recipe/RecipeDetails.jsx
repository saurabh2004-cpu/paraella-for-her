// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext, useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Avatar,
  Divider,
  IconButton,
  Stack,
  Grid,
  Tooltip,
  useTheme,
} from '@mui/material';

import BlankCard from '../../shared/BlankCard';
import { IconPencil, IconTrash, IconDeviceFloppy, IconX } from '@tabler/icons-react';
import emailIcon from 'src/assets/images/breadcrumb/emailSv.png';
import { MyContext } from '../../../context/MyContext';
import { useNavigate } from 'react-router';

const RecipeDetails = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  const { selectedRecipe, fetchRecipeList, fetchRecipeDetails, recipeDetails, deleteRecipe } =
    useContext(MyContext);

  const warningColor = theme.palette.warning.main;

  const handleEditClick = () => {
    if (!selectedRecipe?._id) return;
    navigate(`/apps/recipe/update`);
  };

  const handleDelete = () => {
    if (!selectedRecipe?._id) return;
    const confirm = window.confirm(`Are you sure you want to delete "${selectedRecipe.name}"?`);
    if (confirm) {
      deleteRecipe(selectedRecipe._id);
    }
  };

  return (
    <>
      {/* Service Detail Part */}
      {selectedRecipe && recipeDetails && !selectedRecipe.deleted ? (
        <>
          {/* Header Part */}
          <Box p={3} py={2} display={'flex'} alignItems="center">
            <Typography variant="h5">Recipe Details</Typography>
            <Stack gap={0} direction="row" ml={'auto'}>
              <Tooltip title="Edit">
                <IconButton onClick={handleEditClick}>
                  <IconPencil size="18" stroke={1.3} />
                </IconButton>
              </Tooltip>

              <Tooltip title="Delete">
                <IconButton onClick={handleDelete}>
                  <IconTrash size="18" stroke={1.3} />
                </IconButton>
              </Tooltip>
            </Stack>
          </Box>
          <Divider />
          {/* Service Table Part */}
          <Box sx={{ overflow: 'auto' }}>
            <Box>
              <Box p={3}>
                <Avatar
                  variant="rounded"
                  alt={selectedRecipe.bgImage}
                  src={selectedRecipe.bgImage.url}
                  sx={{
                    width: '100%',
                    height: 220,
                    borderRadius: 2,
                    objectFit: 'cover',
                  }}
                />

                <Box display="flex" alignItems="center">
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="h6" mb={1}>
                      {selectedRecipe.name}
                    </Typography>

                    <Typography variant="subtitle2" color="text.secondary" mb={0.5}>
                      Author: {selectedRecipe.author}
                    </Typography>

                    <Typography variant="subtitle2" color="text.secondary" mb={0.5}>
                      Category: {selectedRecipe.category}
                    </Typography>
                  </Box>
                </Box>

                <Grid container>
                  <Grid
                    mt={4}
                    size={{
                      lg: 12,
                      xs: 12,
                    }}
                  >
                    <Typography variant="subtitle1" fontWeight={600} mb={1}>
                      Description
                    </Typography>

                    <Typography variant="subtitle2" color="text.secondary" mb={2}>
                      {selectedRecipe.description}
                    </Typography>

                    <Typography variant="subtitle1" fontWeight={600} mb={1}>
                      Content
                    </Typography>
                    {selectedRecipe.content.map((item, index) => (
                      <Box key={index} mb={2}>
                        <Typography variant="subtitle1" fontWeight={600} mb={0.5}>
                          {item.heading}
                        </Typography>

                        {item.list.map((listItem, i) => (
                          <Typography key={i} variant="subtitle2" color="text.secondary" mb={0.5}>
                            • {listItem}
                          </Typography>
                        ))}
                      </Box>
                    ))}
                  </Grid>
                </Grid>
              </Box>

              <Divider />
              <Box p={3} gap={1} display="flex">
                <Button color="primary" variant="contained" size="small" onClick={handleEditClick}>
                  Edit
                </Button>
                <Button color="error" variant="contained" size="small" onClick={handleDelete}>
                  Delete
                </Button>
              </Box>
            </Box>
          </Box>
        </>
      ) : (
        <Box p={3} height="50vh" display={'flex'} justifyContent="center" alignItems={'center'}>
          {/* If no Service  */}
          <Box>
            <Typography variant="h4">Please Select a Recipe</Typography>
            <br />
            <img src={emailIcon} alt={emailIcon} width={'250px'} />
          </Box>
        </Box>
      )}
    </>
  );
};

export default RecipeDetails;
