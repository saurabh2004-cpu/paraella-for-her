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
  const [serviceId, setServiceId] = useState('');
  const [points, setPoints] = useState('');
  const [image, setImage] = useState(null);
  const [modal, setModal] = useState(false);

  const toggle = () => setModal(!modal);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!serviceId) {
      toast.error('Please select a service');
      return;
    }

    const whyNeededArray = points
      .split('\n')
      .map((p) => p.trim())
      .filter(Boolean);

    if (whyNeededArray.length === 0) {
      toast.error('At least one point is required');
      return;
    }

    if (whyNeededArray.length > 10) {
      toast.error('Maximum 10 points allowed');
      return;
    }

    const fd = new FormData();
    fd.append('serviceId', serviceId);
    fd.append('whyNeeded', JSON.stringify(whyNeededArray));
    if (image) fd.append('needImage', image);

    try {
      const response = await axios.post(`${backendUrl}/api/whyneed/add`, fd, {
        headers: { Authorization: `Bearer ${token}` },
      });
      await fetchWhyNeeded(serviceId);
      toast.success(response.data.message);
      setServiceId('');
      setPoints('');
      setImage(null);
      toggle();
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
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
                  <FormLabel>Why Needed Points</FormLabel>
                  <TextField
                    multiline
                    rows={6}
                    fullWidth
                    size="small"
                    value={points}
                    onChange={(e) => setPoints(e.target.value)}
                    placeholder="One point per line"
                  />
                </Box>

                {/* Image */}
                <Box>
                  <FormLabel>Need Image (optional) </FormLabel>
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
                    disabled={!serviceId || !points}
                  >
                    Submit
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
