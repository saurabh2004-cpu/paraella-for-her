// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext, useState } from 'react';
import {
  Box,
  Button,
  Typography,
  Divider,
  Grid,
  useTheme,
  Stack,
  Tooltip,
  IconButton,
  Link,
} from '@mui/material';

import emailIcon from 'src/assets/images/breadcrumb/emailSv.png';
import { MyContext } from '../../../context/MyContext';
import { IconTrash } from '@tabler/icons';

const DetailItem = ({ label, value }) => (
  <Box mb={2}>
    <Typography variant="subtitle2" color="text.secondary">
      {label}
    </Typography>
    <Typography variant="body1">{value || '-'}</Typography>
  </Box>
);

const FormDetails = () => {
  const theme = useTheme();
  const [isEditMode, setIsEditMode] = useState(false);

  const { selectedForm, formDetails, deleteForm } = useContext(MyContext);

  const handleEditClick = () => {
    setIsEditMode(true);
  };

  const handleDelete = () => {
    if (!selectedForm?._id) return;
    const confirm = window.confirm(
      `Are you sure you want to delete form submitted by "${formDetails.firstName} ${formDetails.lastName}"?`,
    );
    if (confirm) {
      deleteForm(selectedForm._id);
    }
  };

  if (!selectedForm || !formDetails) {
    return (
      <Box p={3} height="50vh" display="flex" justifyContent="center" alignItems="center">
        <Box textAlign="center">
          <Typography variant="h4">Please Select a Form</Typography>
          <br />
          <img src={emailIcon} alt="No form selected" width="250px" />
        </Box>
      </Box>
    );
  }

  return (
    <>
      {/* Form Detail Part */}
      {selectedForm && formDetails ? (
        <>
          {/* Header Part */}
          <Box p={3} py={2} display={'flex'} alignItems="center">
            <Typography variant="h5">Form Details</Typography>
            <Stack gap={0} direction="row" ml={'auto'}>
              {/*   <Tooltip title="Edit">
                <IconButton onClick={handleEditClick}>
                  <IconPencil size="18" stroke={1.3} />
                </IconButton>
              </Tooltip> */}

              <Tooltip title="Delete">
                <IconButton onClick={handleDelete}>
                  <IconTrash size="18" stroke={1.3} />
                </IconButton>
              </Tooltip>
            </Stack>
          </Box>
          <Divider />
          {/* Form Table Part */}
          <Box sx={{ overflow: 'auto' }}>
            <Box>
              <Box p={3}>
                {/* <Avatar
                  variant="rounded"
                  alt={selectedBlogs.bgImage}
                  src={selectedBlogs.bgImage.url}
                  sx={{
                    width: '100%',
                    height: 220,
                    borderRadius: 2,
                    objectFit: 'cover',
                  }}
                /> */}

                <Box display="flex" alignItems="center">
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="h6" mb={1}>
                      {`User Name: ${selectedForm.firstName} ${selectedForm.lastName}`}
                    </Typography>

                    <Typography variant="subtitle2" color="text.secondary" mb={0.5}>
                      Email:{' '}
                      <Link href={`mailto:${selectedForm.email}`} underline="hover">
                        {selectedForm.email}
                      </Link>
                    </Typography>

                    <Typography variant="subtitle2" color="text.secondary" mb={0.5}>
                      Phone:{' '}
                      <Link href={`tel:${selectedForm.phone}`} underline="hover">
                        {selectedForm.phone}
                      </Link>
                    </Typography>

                    {selectedForm.specialization && (
                      <Typography variant="subtitle2" color="text.secondary" mb={0.5}>
                        Specialization: {selectedForm.specialization}
                      </Typography>
                    )}

                    {selectedForm.hospitalName && (
                      <Typography variant="subtitle2" color="text.secondary" mb={0.5}>
                        Hospital Name: {selectedForm.hospitalName}
                      </Typography>
                    )}

                    {selectedForm.preferredCourse && (
                      <Typography variant="subtitle2" color="text.secondary" mb={0.5}>
                        Preferred Course: {selectedForm.preferredCourse}
                      </Typography>
                    )}

                    <Typography variant="subtitle2" color="text.secondary" mb={0.5}>
                      Message: {selectedForm.message}
                    </Typography>

                    <Typography variant="subtitle2" color="text.secondary" mb={0.5}>
                      Page Url:{' '}
                      <Link
                        href={selectedForm.pageUrl}
                        underline="hover"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {selectedForm.pageUrl}
                      </Link>
                    </Typography>

                    <Typography variant="subtitle2" color="text.secondary" mb={0.5}>
                      Submitted On: {new Date(formDetails.createdAt).toLocaleString()}
                    </Typography>
                  </Box>
                </Box>
                {/* <Grid container>
                  <Grid
                    mt={4}
                    size={{
                      lg: 12,
                      xs: 12,
                    }}
                  >
                    <Typography variant="subtitle1" fontWeight={600} mb={1}>
                      Content
                    </Typography>
                    {selectedForm.content.map((item, index) => (
                      <Typography key={index} variant="subtitle2" color="text.secondary" mb={0.8}>
                        {item.paragraph}
                      </Typography>
                    ))}
                  </Grid>
                </Grid> */}
              </Box>

              <Divider />
              <Box p={3} gap={1} display="flex">
                {/*  <Button color="primary" variant="contained" size="small" onClick={handleEditClick}>
                  Edit
                </Button> */}
                <Button color="error" variant="contained" size="small" onClick={handleDelete}>
                  Delete
                </Button>
              </Box>
            </Box>
          </Box>
        </>
      ) : (
        <Box p={3} height="50vh" display={'flex'} justifyContent="center" alignItems={'center'}>
          {/* If no Form  */}
          <Box>
            <Typography variant="h4">Please Select a Form</Typography>
            <br />
            <img src={emailIcon} alt={emailIcon} width={'250px'} />
          </Box>
        </Box>
      )}
    </>
  );
};

export default FormDetails;
