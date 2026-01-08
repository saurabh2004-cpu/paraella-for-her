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
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  const [values, setValues] = useState({
    serviceId: '',
    points: [''],
  });
  const [loading, setLoading] = useState(false);

  const handlePointsChange = (index, value) => {
    const updated = [...values.points];
    updated[index] = value;
    setValues((prev) => ({ ...prev, points: updated }));
  };

  const addPoints = () => {
    if (values.points.length >= 10) return;
    setValues((prev) => ({ ...prev, points: [...prev.points, ''] }));
  };

  const removePoints = (index) => {
    setValues((prev) => ({
      ...prev,
      points: prev.points.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!values.serviceId) {
      toast.error('Please select a service or subservice');
      return;
    }

    const whyDoneArray = values.points.map((p) => p.trim()).filter(Boolean);

    if (whyDoneArray.length === 0) {
      toast.error('At least one point is required');
      return;
    }

    if (whyDoneArray.length > 10) {
      toast.error('Maximum 10 points allowed');
      return;
    }

    const fd = new FormData();
    fd.append('serviceId', values.serviceId);
    fd.append('whyDone', JSON.stringify(whyDoneArray));

    try {
      setLoading(true);

      const response = await axios.post(
        `${backendUrl}/api/whydone/add`,
        // fd,
        {
          serviceId: values.serviceId,
          whyDone: whyDoneArray,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        },
      );
      await fetchWhyDone(values.serviceId);
      toast.success(response.data.message || 'Why Done points added successfully');
      toggle();
      setValues({ serviceId: '', points: [''] });
    } catch (error) {
      console.error(error.response?.data || error.message);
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
            Select a service and why done support max 10 points.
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
                    value={values.serviceId}
                    onChange={(e) => setValues({ ...values, serviceId: e.target.value })}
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

                {/* Why Done Points */}
                <Box>
                  <FormLabel>Points</FormLabel>
                  <Stack spacing={1}>
                    {values.points.map((item, index) => (
                      <Stack key={index} direction="row" spacing={1} alignItems="center">
                        <TextField
                          size="small"
                          multiline
                          rows={2}
                          fullWidth
                          value={item}
                          onChange={(e) => handlePointsChange(index, e.target.value)}
                        />

                        {values.points.length > 1 && (
                          <Button color="error" onClick={() => removePoints(index)}>
                            ✕
                          </Button>
                        )}
                      </Stack>
                    ))}
                  </Stack>

                  {values.points.length < 10 && (
                    <Button sx={{ mt: 1 }} onClick={addPoints}>
                      + Add Point
                    </Button>
                  )}

                  {/* <TextField
                    multiline
                    rows={6}
                    fullWidth
                    size="small"
                    value={points}
                    onChange={handlePointsChange}
                    placeholder="One point per line"
                    helperText={`${points.split('\n').filter(Boolean).length}/10 points`}
                  /> */}
                </Box>

                {/* Buttons */}
                <Box>
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{ mr: 1 }}
                    disabled={loading || !values.serviceId || values.points.every((p) => !p.trim())}
                  >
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
