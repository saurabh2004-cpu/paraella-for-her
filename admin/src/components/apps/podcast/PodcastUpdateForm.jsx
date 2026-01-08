import React, { useContext, useEffect, useState } from 'react';
import { Grid, Button, Stack } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../../forms/theme-elements/CustomTextField';
import { MyContext } from '../../../context/MyContext';

const PodcastUpdateForm = () => {
  const { backendUrl, token, selectedPodcast, fetchPodcastList, fetchPodcastDetails } =
    useContext(MyContext);

  const [values, setValues] = useState({
    name: '',
    source: '',
  });

  const [loading, setLoading] = useState(false);

  //   Initial data
  useEffect(() => {
    if (selectedPodcast) {
      setValues({
        name: selectedPodcast.name || '',
        source: selectedPodcast.source || '',
      });
    }
  }, [selectedPodcast]);

  //   Submit (UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedPodcast?._id) {
      toast.error('Podcast not found');
      return;
    }

    if (!values.name.trim() || !values.source.trim()) {
      toast.error('Podcast name and source are required');
      return;
    }

    try {
      setLoading(true);

      const res = await axios.put(
        `${backendUrl}/api/podcast/${selectedPodcast._id}`,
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

      toast.success(res.data.message || 'Podcast updated successfully');

      fetchPodcastList?.();
      fetchPodcastDetails?.(selectedPodcast._id);

      window.history.back();
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (!selectedPodcast) return null;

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
            multiline
            rows={4}
            fullWidth
            value={values.source}
            onChange={(e) => setValues((p) => ({ ...p, source: e.target.value }))}
          />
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

export default PodcastUpdateForm;
