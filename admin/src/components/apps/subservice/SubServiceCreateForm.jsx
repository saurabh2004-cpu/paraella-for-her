import React, { useContext, useState } from 'react';
import {
  Grid,
  Button,
  IconButton,
  Stack,
  Checkbox,
  FormControlLabel,
  MenuItem,
} from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import DeleteIcon from '@mui/icons-material/Delete';
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../../forms/theme-elements/CustomTextField';
import { MyContext } from '../../../context/MyContext';

const SubServiceCreateForm = () => {
  const { backendUrl, token, fetchSubServiceList, serviceList } = useContext(MyContext);

  const [values, setValues] = useState({
    name: '',
    description: '',
    overview: [''],
    mainService: '',
    isSurgical: false,
  });

  const [image, setImage] = useState(null);
  const [bgImage, setBgImage] = useState(null);
  const [loading, setLoading] = useState(false);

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

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const overviewArray = values.overview.map((o) => o.trim()).filter(Boolean);

    if (
      !values.name.trim() ||
      !values.description.trim() ||
      !values.mainService ||
      overviewArray.length === 0 ||
      !image ||
      !bgImage
    ) {
      toast.error('All fields and images are required');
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
    formData.append('mainService', values.mainService);
    formData.append('isSurgical', String(values.isSurgical));
    formData.append('image', image);
    formData.append('bgImage', bgImage);

    try {
      setLoading(true);

      const res = await axios.post(`${backendUrl}/api/subservice/create`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(res.data.message || 'Subservice created successfully');

      setValues({
        name: '',
        description: '',
        overview: [''],
        mainService: '',
        isSurgical: false,
      });
      setImage(null);
      setBgImage(null);

      fetchSubServiceList?.();
    } catch (error) {
      console.error(error.response?.data || error.message);
      toast.error(error.response?.data?.message || 'Creation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={3}>
        {/* Name */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Subservice Name</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            value={values.name}
            onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
          />
        </Grid>

        {/* Main Service */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Main Service</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            select
            fullWidth
            value={values.mainService}
            onChange={(e) => setValues((p) => ({ ...p, mainService: e.target.value }))}
          >
            <MenuItem value="">Select Service</MenuItem>
            {serviceList.map((service) => (
              <MenuItem key={service._id} value={service._id}>
                {service.name}
              </MenuItem>
            ))}
          </CustomTextField>
        </Grid>

        {/* Is Surgical */}
        <Grid size={{ xs: 12, sm: 3 }} />
        <Grid size={{ xs: 12, sm: 9 }}>
          <FormControlLabel
            control={
              <Checkbox
                checked={values.isSurgical}
                onChange={(e) => setValues((p) => ({ ...p, isSurgical: e.target.checked }))}
              />
            }
            label="Is Surgical?"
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
        <Grid size={{ xs: 12, sm: 3 }} alignItems="flex-start">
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

        {/* Images */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Main Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        </Grid>

        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Background Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <input type="file" accept="image/*" onChange={(e) => setBgImage(e.target.files[0])} />
        </Grid>

        {/* Actions */}
        <Grid size={{ xs: 12, sm: 3 }} />
        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack direction="row" spacing={2}>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit'}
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

export default SubServiceCreateForm;
