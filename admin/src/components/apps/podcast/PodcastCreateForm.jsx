import React, { useContext, useState } from 'react';
import { Grid, Button, Stack } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../../forms/theme-elements/CustomTextField';
import { MyContext } from '../../../context/MyContext';

const PodcastCreateForm = () => {
  const { backendUrl, token, fetchPodcastList, setSelectedPodcast } = useContext(MyContext);

  const [values, setValues] = useState({
    name: '',
    source: '',
  });

  const [loading, setLoading] = useState(false);

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!values.name.trim() || !values.source.trim()) {
      toast.error('Podcast name and source are required');
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${backendUrl}/api/podcast/add`,
        {
          name: values.name.trim(),
          source: values.source.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        },
      );

      toast.success(res.data.message || 'Podcast added successfully');

      setValues({ name: '', source: '' });
      setSelectedPodcast?.(null);
      fetchPodcastList?.();

      window.history.back();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Creation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={3}>
        {/* Podcast Name */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Podcast Name</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            placeholder="Enter podcast name"
            value={values.name}
            onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
          />
        </Grid>

        {/* Source */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Source Link</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            multiline
            rows={3}
            placeholder="Paste podcast video source link"
            value={values.source}
            onChange={(e) => setValues((p) => ({ ...p, source: e.target.value }))}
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

export default PodcastCreateForm;
