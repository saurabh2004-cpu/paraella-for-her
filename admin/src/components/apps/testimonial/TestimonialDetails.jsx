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
import TestimonialUpdate from './TestimonialUpdate';

const TestimonialDetails = () => {
  const theme = useTheme();
  const [isEditMode, setIsEditMode] = useState(false);

  const {
    selectedTestimonial,
    fetchTestimonialList,
    fetchTestimonialDetails,
    testimonialDetails,
    deleteTestimonial,
  } = useContext(MyContext);

  const warningColor = theme.palette.warning.main;

  const handleEditClick = () => {
    setIsEditMode(!isEditMode);
  };

  const handleDelete = () => {
    if (!selectedTestimonial?._id) return;
    const confirm = window.confirm(
      `Are you sure you want to delete "${selectedTestimonial.name}"?`,
    );
    if (confirm) {
      deleteTestimonial(selectedTestimonial._id);
    }
  };

  return (
    <>
      {/* Service Detail Part */}
      {selectedTestimonial && testimonialDetails && !selectedTestimonial.deleted ? (
        <>
          {/* Header Part */}
          <Box p={3} py={2} display={'flex'} alignItems="center">
            <Typography variant="h5">Testimonial Details</Typography>
            <Stack gap={0} direction="row" ml={'auto'}>
              <Tooltip title={!isEditMode ? 'Edit' : 'Cancel'}>
                <IconButton onClick={handleEditClick}>
                  {!isEditMode ? (
                    <IconPencil size="18" stroke={1.3} />
                  ) : (
                    // <IconDeviceFloppy size="18" stroke={1.3} />
                    <IconX size="18" stroke={1.3} />
                  )}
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
            {!isEditMode ? (
              <Box>
                <Grid container>
                  <Grid
                    mt={4}
                    size={{
                      lg: 6,
                      xs: 12,
                    }}
                  >
                    <Box display="flex" alignItems="center" sx={{ m: 2, ml: 3 }}>
                      <Typography variant="h6" mb={1}>
                        Name :{' '}
                      </Typography>
                      <Typography variant="subtitle1" fontWeight={600} mb={1}>
                        {testimonialDetails.name}
                      </Typography>
                    </Box>
                    <Box display="flex" alignItems="center" sx={{ m: 2, ml: 3 }}>
                      <Typography variant="h6" mb={1}>
                        Location :{' '}
                      </Typography>
                      <Typography variant="subtitle1" fontWeight={600} mb={1}>
                        {testimonialDetails.location}
                      </Typography>
                    </Box>
                    <Box display="" alignItems="left" sx={{ m: 2, ml: 3 }}>
                      <Typography variant="h6" mb={1}>
                        Content :{' '}
                      </Typography>
                      <Typography variant="subtitle1" fontWeight={600} mb={1}>
                        {testimonialDetails.content}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid
                    mt={4}
                    size={{
                      lg: 6,
                      xs: 12,
                    }}
                  >
                    <Avatar
                      variant="rounded"
                      src={testimonialDetails?.image?.url}
                      sx={{ width: '100%', height: 220 }}
                    />
                  </Grid>
                </Grid>

                <Divider />
                <Box p={3} gap={1} display="flex">
                  <Button
                    color="primary"
                    variant="contained"
                    size="small"
                    onClick={handleEditClick}
                  >
                    Edit
                  </Button>
                  <Button color="error" variant="contained" size="small" onClick={handleDelete}>
                    Delete
                  </Button>
                </Box>
              </Box>
            ) : (
              <TestimonialUpdate
                isEditMode={isEditMode}
                setIsEditMode={setIsEditMode}
                fetchTestimonialList={fetchTestimonialList}
                fetchTestimonialDetails={fetchTestimonialDetails}
              />
            )}
          </Box>
        </>
      ) : (
        <Box p={3} height="50vh" display={'flex'} justifyContent="center" alignItems={'center'}>
          {/* If no Service  */}
          <Box>
            <Typography variant="h4">Please Select a Testimonial</Typography>
            <br />
            <img src={emailIcon} alt={emailIcon} width={'250px'} />
          </Box>
        </Box>
      )}
    </>
  );
};

export default TestimonialDetails;
