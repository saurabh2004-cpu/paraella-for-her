import React, { useContext, useEffect, useRef, useState } from 'react';
import { Grid, Button, Stack, Avatar } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../../forms/theme-elements/CustomTextField';
import { MyContext } from '../../../context/MyContext';

const TestimonialUpdateForm = () => {
  const {
    backendUrl,
    token,
    selectedTestimonial,
    fetchTestimonialList,
    fetchTestimonialDetails,
  } = useContext(MyContext);

  const [values, setValues] = useState({
    name: '',
    content: '',
    location: '',
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const fileRef = useRef(null);

  /* ---------------- Initial Data ---------------- */
  useEffect(() => {
    if (selectedTestimonial) {
      setValues({
        name: selectedTestimonial.name || '',
        content: selectedTestimonial.content || '',
        location: selectedTestimonial.location || '',
      });

      setPreview(selectedTestimonial.image?.url || '');
    }
  }, [selectedTestimonial]);

  /* ---------------- Submit (UPDATE) ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedTestimonial?._id) {
      toast.error('Testimonial not found');
      return;
    }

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

      const res = await axios.put(
        `${backendUrl}/api/testimonial/${selectedTestimonial._id}`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success(res.data.message || 'Testimonial updated successfully');

      fetchTestimonialList?.();
      fetchTestimonialDetails?.(selectedTestimonial._id);

      window.history.back();
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (!selectedTestimonial) return null;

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
            onChange={(e) =>
              setValues((p) => ({ ...p, name: e.target.value }))
            }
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
            onChange={(e) =>
              setValues((p) => ({ ...p, content: e.target.value }))
            }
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
            onChange={(e) =>
              setValues((p) => ({ ...p, location: e.target.value }))
            }
          />
        </Grid>

        {/* Image */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          {preview && (
            <Avatar
              variant="rounded"
              src={image ? URL.createObjectURL(image) : preview}
              sx={{ width: 100, height: 100, mb: 1 }}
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
              {loading ? 'Updating...' : 'Update'}
            </Button>
            <Button
              variant="outlined"
              color="error"
              onClick={() => window.history.back()}
            >
              Cancel
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </form>
  );
};

export default TestimonialUpdateForm;
