import React, { useContext, useEffect, useState } from 'react';
import { Grid, Button, IconButton, Stack, Avatar } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import DeleteIcon from '@mui/icons-material/Delete';
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../../forms/theme-elements/CustomTextField';
import { MyContext } from '../../../context/MyContext';

const ServiceUpdateForm = () => {
  const { backendUrl, token, selectedService, fetchServiceList, fetchServiceDetails } =
    useContext(MyContext);

  const [values, setValues] = useState({
    name: '',
    description: '',
    overview: [''],
  });

  const [image, setImage] = useState(null);
  const [bgImage, setBgImage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Initial data
  useEffect(() => {
    if (selectedService) {
      setValues({
        name: selectedService.name || '',
        description: selectedService.description || '',
        overview: selectedService.overview?.map((o) => o.paragraph) || [''],
      });
    }
  }, [selectedService]);

  // Overview handlers
  const handleOverviewChange = (index, value) => {
    const updated = [...values.overview];
    updated[index] = value;
    setValues((prev) => ({ ...prev, overview: updated }));
  };

  const addOverview = () => {
    if (values.overview.length >= 4) return;
    setValues((prev) => ({ ...prev, overview: [...prev.overview, ''] }));
  };

  const removeOverview = (index) => {
    setValues((prev) => ({
      ...prev,
      overview: prev.overview.filter((_, i) => i !== index),
    }));
  };

  // Submit (UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedService?._id) {
      toast.error('Service not found');
      return;
    }

    const overviewArray = values.overview.map((o) => o.trim()).filter(Boolean);

    if (!values.name.trim() || !values.description.trim() || overviewArray.length === 0) {
      toast.error('Name, description and overview are required');
      return;
    }

    if (overviewArray.length > 4) {
      toast.error('Maximum 4 overview paragraphs allowed');
      return;
    }

    const formData = new FormData();
    formData.append('name', values.name.trim());
    formData.append('description', values.description.trim());
    formData.append('overview', JSON.stringify(overviewArray));

    if (image) formData.append('image', image);
    if (bgImage) formData.append('bgImage', bgImage);

    try {
      setLoading(true);

      const res = await axios.put(`${backendUrl}/api/service/${selectedService._id}`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(res.data.message || 'Service updated successfully');

      fetchServiceList?.();
      fetchServiceDetails?.(selectedService._id);

      window.history.back();
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (!selectedService) return null;

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={3}>
        {/* Name */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Name</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            value={values.name}
            onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
          />
        </Grid>

        {/* Description */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Description</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            multiline
            fullWidth
            value={values.description}
            onChange={(e) => setValues((p) => ({ ...p, description: e.target.value }))}
          />
        </Grid>

        {/* Overview */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Overview</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack spacing={2}>
            {values.overview.map((item, index) => (
              <Stack direction="row" spacing={1} key={index}>
                <CustomTextField
                  fullWidth
                  value={item}
                  onChange={(e) => handleOverviewChange(index, e.target.value)}
                />
                {values.overview.length > 1 && (
                  <IconButton color="error" onClick={() => removeOverview(index)}>
                    <DeleteIcon />
                  </IconButton>
                )}
              </Stack>
            ))}
            {values.overview.length < 4 && (
              <Button variant="outlined" onClick={addOverview}>
                + Add Overview
              </Button>
            )}
          </Stack>
        </Grid>

        {/* Main Image */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Main Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Avatar
            variant="rounded"
            src={selectedService.image?.url}
            sx={{ width: 120, height: 80, mb: 1 }}
          />
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        </Grid>

        {/* BG Image */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Background Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Avatar
            variant="rounded"
            src={selectedService.bgImage?.url}
            sx={{ width: 120, height: 80, mb: 1 }}
          />
          <input type="file" accept="image/*" onChange={(e) => setBgImage(e.target.files[0])} />
        </Grid>

        {/* Actions */}
        <Grid size={{ xs: 12, sm: 3 }} />
        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack direction="row" spacing={2}>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? 'Updating...' : 'Update'}
            </Button>
            <Button variant="outlined" color="error" onClick={() => window.history.back()}>
              Cancel
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </form>
  );
};

export default ServiceUpdateForm;
