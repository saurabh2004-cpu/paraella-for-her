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

const SubServiceAdd = () => {
  const { backendUrl, token, fetchSubServiceList, serviceList } = useContext(MyContext);
  const [modal, setModal] = useState(false);

  const toggle = () => setModal(!modal);

  const [values, setValues] = useState({
    name: '',
    description: '',
    overview: '',
    isSurgical: false,
    mainService: '',
  });

  const [image, setImage] = useState(null);
  const [bgImage, setBgImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const overviewArray = values.overview
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean);

    if (overviewArray.length > 4) {
      alert('Maximum 4 overview paragraphs allowed');
      return;
    }

    const formData = new FormData();
    formData.append('name', values.name);
    formData.append('description', values.description);
    formData.append('overview', JSON.stringify(overviewArray));
    formData.append('isSurgical', values.isSurgical);
    formData.append('mainService', values.mainService);
    formData.append('image', image);
    formData.append('bgImage', bgImage);

    try {
      const response = await axios.post(`${backendUrl}/api/subservice/create`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      toast.success(response.data.message || 'Subservice created successfully');
      toggle();
      fetchSubServiceList();
      setValues({
        name: '',
        description: '',
        overview: '',
        isSurgical: false,
        mainService: '',
      });
      setImage(null);
      setBgImage(null);
    } catch (error) {
      console.error(error.response?.data || error.message);
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <>
      <Box p={2}>
        <Button fullWidth variant="contained" onClick={toggle}>
          Add New Subservice
        </Button>
      </Box>

      <Dialog open={modal} onClose={toggle} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Subservice</DialogTitle>

        <DialogContent>
          <DialogContentText>
            Fill all fields. Overview supports max 4 paragraphs.
          </DialogContentText>

          <Box mt={3}>
            <form onSubmit={handleSubmit}>
              <Stack container spacing={3}>
                {/* Service Name */}
                <Box item xs={12}>
                  <FormLabel>Subservice Name</FormLabel>
                  <TextField
                    size="small"
                    fullWidth
                    value={values.name}
                    onChange={(e) => setValues({ ...values, name: e.target.value })}
                  />
                </Box>

                {/* Main Service Id */}
                <FormLabel>Main Service</FormLabel>
                <TextField
                  select
                  size="small"
                  fullWidth
                  value={values.mainService}
                  onChange={(e) => setValues({ ...values, mainService: e.target.value })}
                  SelectProps={{ native: true }}
                >
                  <option value="">Select Service</option>
                  {serviceList.map((service) => (
                    <option key={service._id} value={service._id}>
                      {service.name}
                    </option>
                  ))}
                </TextField>

                {/* Is Surgical */}
                <FormLabel>Is Surgical?</FormLabel>
                <TextField
                  select
                  size="small"
                  fullWidth
                  value={values.isSurgical}
                  onChange={(e) =>
                    setValues({
                      ...values,
                      isSurgical: e.target.value === 'true',
                    })
                  }
                  SelectProps={{ native: true }}
                >
                  <option value="false">No</option>
                  <option value="true">Yes</option>
                </TextField>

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
                  <FormLabel>Overview Paragraphs</FormLabel>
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
                <Box>
                  <FormLabel>Main Image</FormLabel>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                  />
                </Box>

                {/* Background Image */}
                <Box>
                  <FormLabel>Background Image</FormLabel>
                  <input
                    type="file"
                    accept="image/*"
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
                      !values.name ||
                      !values.description ||
                      !values.overview ||
                      !values.mainService ||
                      !image ||
                      !bgImage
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

export default SubServiceAdd;
