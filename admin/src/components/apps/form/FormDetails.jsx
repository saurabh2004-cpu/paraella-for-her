// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext, useState } from 'react';
import { Box, Button, Typography, Divider, Grid, useTheme } from '@mui/material';

import BlankCard from '../../shared/BlankCard';
import emailIcon from 'src/assets/images/breadcrumb/emailSv.png';
import { MyContext } from '../../../context/MyContext';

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
    <BlankCard>
      {/* Header */}
      <Box p={3}>
        <Typography variant="h5">Form Details</Typography>
      </Box>
      <Divider />

      {/* Content */}
      <Box p={3}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <DetailItem label="First Name" value={formDetails.firstName} />
          </Grid>

          <Grid item xs={12} md={6}>
            <DetailItem label="Last Name" value={formDetails.lastName} />
          </Grid>

          <Grid item xs={12} md={6}>
            <DetailItem label="Email" value={formDetails.email} />
          </Grid>

          <Grid item xs={12} md={6}>
            <DetailItem label="Phone" value={formDetails.phone} />
          </Grid>

          <Grid item xs={12} md={6}>
            <DetailItem label="Specialization" value={formDetails.specialization} />
          </Grid>

          <Grid item xs={12} md={6}>
            <DetailItem label="Hospital Name" value={formDetails.hospitalName} />
          </Grid>

          <Grid item xs={12} md={6}>
            <DetailItem label="Preferred Course" value={formDetails.preferredCourse} />
          </Grid>

          <Grid item xs={12}>
            <DetailItem label="Message" value={formDetails.message} />
          </Grid>

          <Grid item xs={12} md={6}>
            <DetailItem label="Status" value={formDetails.isActive ? 'Active' : 'Inactive'} />
          </Grid>

          <Grid item xs={12} md={6}>
            <DetailItem
              label="Submitted On"
              value={new Date(formDetails.createdAt).toLocaleString()}
            />
          </Grid>
        </Grid>
      </Box>

      <Divider />

      {/* Actions */}
      <Box p={3} display="flex" gap={2}>
        <Button variant="contained" color="error" onClick={handleDelete}>
          Delete
        </Button>
      </Box>
    </BlankCard>
  );
};

export default FormDetails;
