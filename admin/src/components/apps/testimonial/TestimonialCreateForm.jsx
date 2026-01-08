import React, { useContext, useRef, useState } from 'react';
import { Grid, Button, Stack, Avatar } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../../forms/theme-elements/CustomTextField';
import { MyContext } from '../../../context/MyContext';

const TestimonialCreateForm = () => {
  const { backendUrl, token, fetchTestimonialList } = useContext(MyContext);

  const [values, setValues] = useState({
    name: '',
    content: '',
    location: '',
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef(null);

  /* ---------------- Submit (CREATE) ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!values.name.trim() || !values.content.trim() || !values.location.trim()) {
      toast.error('Name, content and location are required');
      return;
    }

    const formData = new FormData();
    formData.append('name', values.name.trim());
    formData.append('content', values.content.trim());
    formData.append('location', values.location.trim());

    if (image) formData.append('image', image);

    try {
      setLoading(true);

      const res = await axios.post(`${backendUrl}/api/testimonial/create`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(res.data.message || 'Testimonial added successfully');

      setValues({ name: '', content: '', location: '' });
      setImage(null);
      if (fileRef.current) fileRef.current.value = '';

      fetchTestimonialList?.();

      window.history.back();
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error(err.response?.data?.message || 'Add failed');
    } finally {
      setLoading(false);
    }
  };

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

        {/* Content */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Content</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            multiline
            rows={3}
            fullWidth
            value={values.content}
            onChange={(e) => setValues((p) => ({ ...p, content: e.target.value }))}
          />
        </Grid>

        {/* Location */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Location</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            value={values.location}
            onChange={(e) => setValues((p) => ({ ...p, location: e.target.value }))}
          />
        </Grid>

        {/* Image */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Image (Optional)</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          {image && (
            <Avatar
              variant="rounded"
              src={URL.createObjectURL(image)}
              sx={{ width: 80, height: 80, mb: 1 }}
            />
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />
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

export default TestimonialCreateForm;
