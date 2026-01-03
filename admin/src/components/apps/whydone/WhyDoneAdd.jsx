import React, { useContext, useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  TextField,
  FormLabel,
  DialogContent,
  DialogContentText,
  Grid,
  Stack,
} from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import { MyContext } from '../../../context/MyContext';

const WhyDoneAdd = () => {
  const { backendUrl, token, allserviceList, fetchWhyDone } = useContext(MyContext);
  const [serviceId, setServiceId] = useState('');
  const [points, setPoints] = useState('');
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggle = () => setModal(!modal);

  const handlePointsChange = (e) => {
    const value = e.target.value;
    const lines = value.split('\n').filter(Boolean);

    if (lines.length > 10) {
      toast.error('Maximum 10 points allowed');
      return;
    }

    setPoints(value);
  };

  const resetForm = () => {
    setServiceId('');
    setPoints('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!serviceId) {
      toast.error('Please select a service');
      return;
    }

    const whyDoneArray = points
      .split('\n')
      .map((p) => p.trim())
      .filter(Boolean);

    if (!whyDoneArray.length) {
      toast.error('At least one point is required');
      return;
    }

    if (whyDoneArray.length > 10) {
      toast.error('Maximum 10 points allowed');
      return;
    }

    const fd = new FormData();
    fd.append('serviceId', serviceId);
    fd.append('whyDone', JSON.stringify(whyDoneArray));

    try {
      setLoading(true);
      const response = await axios.post(
        `${backendUrl}/api/whydone/add`,
        {
          serviceId,
          whyDone: whyDoneArray,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      await fetchWhyDone(serviceId);
      toast.success(response.data.message || 'Why Done points added');
      resetForm();
      toggle();
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Box p={2}>
        <Button fullWidth variant="contained" onClick={toggle}>
          Add New Point
        </Button>
      </Box>

      <Dialog open={modal} onClose={toggle} maxWidth="sm" fullWidth>
        <DialogTitle>Add Why Done Point</DialogTitle>

        <DialogContent>
          <DialogContentText>
            Select a service and enter up to 10 points (one per line)
          </DialogContentText>

          <Box mt={3}>
            <form onSubmit={handleSubmit}>
              <Stack container spacing={3}>
                {/* Service Dropdown */}
                <Box>
                  <FormLabel>Service</FormLabel>
                  <TextField
                    select
                    size="small"
                    fullWidth
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    SelectProps={{ native: true }}
                  >
                    <option value="">Select Service</option>
                    {allserviceList.map((service) => (
                      <option key={service._id} value={service._id}>
                        {service.name}
                      </option>
                    ))}
                  </TextField>
                </Box>

                {/* Why Needed Points */}
                <Box>
                  <FormLabel>Why Done Points</FormLabel>
                  <TextField
                    multiline
                    rows={6}
                    fullWidth
                    size="small"
                    value={points}
                    onChange={handlePointsChange}
                    placeholder="One point per line"
                    helperText={`${points.split('\n').filter(Boolean).length}/10 points`}
                  />
                </Box>

                {/* Buttons */}
                <Box>
                  <Button type="submit" variant="contained" sx={{ mr: 1 }} disabled={loading}>
                    {loading ? 'Submitting...' : 'Submit'}
                  </Button>
                  <Button variant="contained" color="error" onClick={toggle} disabled={loading}>
                    Cancel
                  </Button>
                </Box>
              </Stack>
            </form>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default WhyDoneAdd;
