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
import { MyContext } from '../../../context/MyContext';

const ServiceAdd = () => {
  const { backendUrl, token } = useContext(MyContext);
  const [modal, setModal] = useState(false);

  const toggle = () => setModal(!modal);

  const [values, setValues] = useState({
    name: '',
    description: '',
    overview: '',
  });

  const [image, setImage] = useState(null);
  const [bgImage, setBgImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const overviewArray = values.overview
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean);

    const formData = new FormData();
    formData.append('name', values.name);
    formData.append('description', values.description);
    formData.append('overview', JSON.stringify(overviewArray));
    formData.append('image', image);
    formData.append('bgImage', bgImage);

    try {
      await axios.post(`${backendUrl}/api/service/create`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      });

      toggle();
      setValues({ name: '', description: '', overview: '' });
      setImage(null);
      setBgImage(null);
    } catch (error) {
      console.error(error.response?.data || error.message);
    }
  };

  return (
    <>
      <Box p={2}>
        <Button fullWidth variant="contained" onClick={toggle}>
          Add New Service
        </Button>
      </Box>

      <Dialog open={modal} onClose={toggle} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Service</DialogTitle>

        <DialogContent>
          <DialogContentText>
            Fill all fields. Overview supports max 4 points (one per line).
          </DialogContentText>

          <Box mt={3}>
            <form onSubmit={handleSubmit}>
              <Stack container spacing={3}>
                {/* Service Name */}
                <Box item xs={12}>
                  <FormLabel>Service Name</FormLabel>
                  <TextField
                    size="small"
                    fullWidth
                    value={values.name}
                    onChange={(e) => setValues({ ...values, name: e.target.value })}
                  />
                </Box>

                {/* Description */}
                <Box>
                  <FormLabel>Description</FormLabel>
                  <TextField
                    size="small"
                    multiline
                    rows={3}
                    fullWidth
                    value={values.description}
                    onChange={(e) => setValues({ ...values, description: e.target.value })}
                  />
                </Box>

                {/* Overview */}
                <Box item xs={12}>
                  <FormLabel>Overview (one point per line, max 4)</FormLabel>
                  <TextField
                    size="small"
                    multiline
                    rows={4}
                    fullWidth
                    value={values.overview}
                    onChange={(e) => setValues({ ...values, overview: e.target.value })}
                  />
                </Box>

                {/* Main Image */}
                <Box item xs={12}>
                  <FormLabel>Main Image</FormLabel>
                  <TextField
                    type="file"
                    fullWidth
                    inputProps={{ accept: 'image/*' }}
                    onChange={(e) => setImage(e.target.files[0])}
                  />
                </Box>

                {/* Background Image */}
                <Box item xs={12}>
                  <FormLabel>Background Image</FormLabel>
                  <TextField
                    type="file"
                    fullWidth
                    inputProps={{ accept: 'image/*' }}
                    onChange={(e) => setBgImage(e.target.files[0])}
                  />
                </Box>

                {/* Buttons */}
                <Box item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{ mr: 1 }}
                    disabled={
                      !values.name || !values.description || !values.overview || !image || !bgImage
                    }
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

export default ServiceAdd;
