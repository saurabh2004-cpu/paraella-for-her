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

const WhyNeedAdd = () => {
  const { backendUrl, token, allserviceList, fetchWhyNeeded } = useContext(MyContext);
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  const [values, setValues] = useState({
    serviceId: '',
    points: [''],
  });
  const [image, setImage] = useState(null);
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

    const whyNeededArray = values.points.map((p) => p.trim()).filter(Boolean);

    if (whyNeededArray.length === 0) {
      toast.error('At least one point is required');
      return;
    }

    if (whyNeededArray.length > 10) {
      toast.error('Maximum 10 points allowed');
      return;
    }

    const fd = new FormData();
    fd.append('serviceId', values.serviceId);
    fd.append('whyNeeded', JSON.stringify(whyNeededArray));
    if (image) fd.append('needImage', image);

    try {
      setLoading(true);

      const response = await axios.post(`${backendUrl}/api/whyneed/add`, fd, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success(response.data.message || 'Why Need Points added successfully');
      await fetchWhyNeeded(values.serviceId);
      toggle();
      setValues({ serviceId: '', points: [''] });
      setImage(null);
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
        <DialogTitle>Add Why Needed Point</DialogTitle>

        <DialogContent>
          <DialogContentText>
            Select a service and why need support max 10 points.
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

                {/* Why Needed Points */}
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
                </Box>

                {/* Image */}
                <Box>
                  <FormLabel>Need Image: </FormLabel>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                  />
                </Box>

                {/* Buttons */}
                <Box item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{ mr: 1 }}
                    disabled={
                      loading ||
                      !values.serviceId ||
                      values.points.every((p) => !p.trim()) ||
                      !image
                    }
                  >
                    {loading ? 'Submitting...' : 'Submit'}
                  </Button>
                  <Button variant="contained" color="error" onClick={toggle}>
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

export default WhyNeedAdd;
