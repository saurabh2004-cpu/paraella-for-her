import React from 'react';
import { Grid } from '@mui/material';

// components
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';
import PageContainer from 'src/components/container/PageContainer';
import ParentCard from 'src/components/shared/ParentCard';
import ServiceUpdateForm from './ServiceUpdateForm';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Update Service Form',
  },
];

const ServiceUpdate = () => {
  return (
    <PageContainer title="Update Service Form" description="this is Add Service Form page">
      {/* breadcrumb */}
      <Breadcrumb title="Update Service Form" items={BCrumb} />
      {/* end breadcrumb */}
      <Grid container spacing={3}>
        <Grid size={12}>
          <ParentCard title="Update Service Details">
            <ServiceUpdateForm />
          </ParentCard>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default ServiceUpdate;

// import React, { useContext, useEffect, useState } from 'react';
// import { Box, Button, TextField, Typography, Avatar, Stack, Grid } from '@mui/material';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import BlankCard from '../../shared/BlankCard';
// import Scrollbar from 'src/components/custom-scroll/Scrollbar';
// import { MyContext } from '../../../context/MyContext';

// const ServiceUpdate = () => {
//   const { backendUrl, token, selectedService, fetchServiceList, fetchServiceDetails } =
//     useContext(MyContext);

//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     overview: [],
//     image: null,
//     bgImage: null,
//   });

//   // Initialize form when selectedService changes
//   useEffect(() => {
//     if (selectedService) {
//       setFormData({
//         name: selectedService.name,
//         description: selectedService.description,
//         overview: selectedService.overview.map((o) => o.paragraph),
//         image: null,
//         bgImage: null,
//       });
//     }
//   }, [selectedService]);

//   // Handle text field changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   // Handle overview changes
//   const handleOverviewChange = (index, value) => {
//     const updated = [...formData.overview];
//     updated[index] = value;
//     setFormData((prev) => ({ ...prev, overview: updated }));
//   };

//   const addOverview = () => {
//     if (formData.overview.length >= 4) return;
//     setFormData((prev) => ({ ...prev, overview: [...prev.overview, ''] }));
//   };

//   const removeOverview = (index) => {
//     setFormData((prev) => ({
//       ...prev,
//       overview: prev.overview.filter((_, i) => i !== index),
//     }));
//   };

//   const validateForm = () => {
//     if (!formData.name.trim()) return 'Service name is required';
//     if (!formData.description.trim()) return 'Description is required';
//     const validOverview = formData.overview.map((o) => o.trim()).filter(Boolean);
//     if (validOverview.length === 0) return 'At least one overview point is required';
//     if (validOverview.length > 4) return 'Maximum 4 overview points allowed';
//     return null;
//   };

//   const handleSave = async () => {
//     const error = validateForm();
//     if (error) {
//       alert(error);
//       return;
//     }

//     const fd = new FormData();
//     fd.append('name', formData.name.trim());
//     fd.append('description', formData.description.trim());
//     fd.append('overview', JSON.stringify(formData.overview.map((o) => o.trim()).filter(Boolean)));

//     if (formData.image) fd.append('image', formData.image);
//     if (formData.bgImage) fd.append('bgImage', formData.bgImage);

//     try {
//       const response = await axios.put(`${backendUrl}/api/service/${selectedService._id}`, fd, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       toast.success(response.data.message || 'Service updated successfully');
//       setIsEditMode(false);
//       fetchServiceList();
//       fetchServiceDetails(selectedService._id);
//     } catch (err) {
//       console.error(err.response?.data || err.message);
//       toast.error(err);
//     }
//   };

//   const handleCancel = () => {
//     setIsEditMode(false);
//   };

//   if (!selectedService) return null;

//   return (
//     <BlankCard sx={{ p: 0 }}>
//       <Scrollbar sx={{ height: '100vh' }}>
//         <Box pt={2}>
//           {/* Images */}
//           <Grid container spacing={2} px={3}>
//             <Grid item xs={12} md={6}>
//               <Avatar
//                 variant="rounded"
//                 src={selectedService.image.url}
//                 sx={{ width: '100%', height: 220, borderRadius: 2 }}
//               />

//               <input
//                 type="file"
//                 onChange={(e) => setFormData((p) => ({ ...p, image: e.target.files[0] }))}
//               />
//             </Grid>

//             <Grid item xs={12} md={6}>
//               <Avatar
//                 variant="rounded"
//                 src={selectedService.bgImage.url}
//                 sx={{ width: '100%', height: 220, borderRadius: 2 }}
//               />

//               <input
//                 type="file"
//                 onChange={(e) => setFormData((p) => ({ ...p, bgImage: e.target.files[0] }))}
//               />
//             </Grid>
//           </Grid>

//           {/* Name */}
//           <Box px={3} py={2}>
//             <Typography fontWeight={600}>Service Name</Typography>
//             <TextField
//               name="name"
//               fullWidth
//               size="small"
//               value={formData.name}
//               onChange={handleChange}
//             />
//           </Box>

//           {/* Description */}
//           <Box px={3} py={2}>
//             <Typography fontWeight={600}>Description</Typography>
//             <TextField
//               name="description"
//               fullWidth
//               multiline
//               rows={4}
//               size="small"
//               value={formData.description}
//               onChange={handleChange}
//             />
//           </Box>

//           {/* Overview */}
//           <Box px={3} py={2}>
//             <Typography fontWeight={600}>Overview</Typography>
//             <Stack spacing={1}>
//               {formData.overview.map((item, index) => (
//                 <Stack key={index} direction="row" spacing={1} alignItems="center">
//                   <TextField
//                     fullWidth
//                     size="small"
//                     multiline
//                     rows={2}
//                     value={item}
//                     onChange={(e) => handleOverviewChange(index, e.target.value)}
//                   />

//                   <Button color="error" onClick={() => removeOverview(index)}>
//                     ✕
//                   </Button>
//                 </Stack>
//               ))}
//             </Stack>

//             <Button sx={{ mt: 1 }} onClick={addOverview} disabled={formData.overview.length >= 4}>
//               + Add Overview
//             </Button>
//           </Box>

//           {/* Actions */}
//           <Box px={3} py={3} display="flex" gap={2}>
//             <Button variant="contained" onClick={handleSave}>
//               Save
//             </Button>

//             <Button variant="outlined" color="inherit" onClick={handleCancel}>
//               Cancel
//             </Button>
//           </Box>
//         </Box>
//       </Scrollbar>
//     </BlankCard>
//   );
// };

// export default ServiceUpdate;
