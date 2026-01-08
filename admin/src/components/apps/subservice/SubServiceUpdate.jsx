import React from 'react';
import { Grid } from '@mui/material';

// components
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';
import PageContainer from 'src/components/container/PageContainer';
import ParentCard from 'src/components/shared/ParentCard';
import SubServiceUpdateForm from './SubServiceUpdateForm';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Update Subservice Form',
  },
];

const SubServiceUpdate = () => {
  return (
    <PageContainer title="Update Subservice Form" description="this is Add Subservice Form page">
      {/* breadcrumb */}
      <Breadcrumb title="Update Subservice Form" items={BCrumb} />
      {/* end breadcrumb */}
      <Grid container spacing={3}>
        <Grid size={12}>
          <ParentCard title="Update Subservice Details">
            <SubServiceUpdateForm />
          </ParentCard>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default SubServiceUpdate;

// import React, { useContext, useEffect, useState } from 'react';
// import {
//   Box,
//   Button,
//   TextField,
//   Typography,
//   Avatar,
//   Stack,
//   Grid,
//   FormControlLabel,
//   Checkbox,
// } from '@mui/material';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import BlankCard from '../../shared/BlankCard';
// import Scrollbar from 'src/components/custom-scroll/Scrollbar';
// import { MyContext } from '../../../context/MyContext';

// const SubServiceUpdate = ({
//   isEditMode,
//   setIsEditMode,
//   fetchSubServiceList,
//   fetchSubServiceDetails,
// }) => {
//   const { backendUrl, token, selectedSubService, serviceList } = useContext(MyContext);

//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     overview: [],
//     isSurgical: false,
//     mainService: '',
//     image: null,
//     bgImage: null,
//   });

//   // Initialize form when selectedSubService changes
//   useEffect(() => {
//     if (selectedSubService) {
//       setFormData({
//         name: selectedSubService.name,
//         description: selectedSubService.description,
//         overview: selectedSubService.overview.map((o) => o.paragraph),
//         isSurgical: selectedSubService.isSurgical,
//         mainService: selectedSubService.mainService || '',
//         image: null,
//         bgImage: null,
//       });
//     }
//   }, [selectedSubService]);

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
//       toast.error(error);
//       return;
//     }

//     const fd = new FormData();
//     fd.append('name', formData.name.trim());
//     fd.append('description', formData.description.trim());
//     fd.append('overview', JSON.stringify(formData.overview.map((o) => o.trim()).filter(Boolean)));
//     fd.append('isSurgical', formData.isSurgical);
//     fd.append('mainService', formData.mainService);

//     if (formData.image) fd.append('image', formData.image);
//     if (formData.bgImage) fd.append('bgImage', formData.bgImage);

//     try {
//       const res = await axios.put(`${backendUrl}/api/subservice/${selectedSubService._id}`, fd, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       toast.success(res.data.message);
//       setIsEditMode(false);
//       fetchSubServiceList();
//       fetchSubServiceDetails(selectedSubService._id);
//     } catch (err) {
//       toast.error(err.response?.data?.message || err.message);
//     }
//   };

//   const handleCancel = () => {
//     setIsEditMode(false);
//   };

//   if (!selectedSubService) return null;

//   return (
//     <BlankCard sx={{ p: 0 }}>
//       <Scrollbar sx={{ height: '100vh' }}>
//         <Box pt={2}>
//           {/* Images */}
//           <Grid container spacing={2} px={3}>
//             <Grid item xs={12} md={6}>
//               <Avatar
//                 variant="rounded"
//                 src={selectedSubService.image.url}
//                 sx={{ width: '100%', height: 220, borderRadius: 2 }}
//               />
//               {isEditMode && (
//                 <input
//                   type="file"
//                   onChange={(e) => setFormData((p) => ({ ...p, image: e.target.files[0] }))}
//                 />
//               )}
//             </Grid>

//             <Grid item xs={12} md={6}>
//               <Avatar
//                 variant="rounded"
//                 src={selectedSubService.bgImage.url}
//                 sx={{ width: '100%', height: 220, borderRadius: 2 }}
//               />
//               {isEditMode && (
//                 <input
//                   type="file"
//                   onChange={(e) => setFormData((p) => ({ ...p, bgImage: e.target.files[0] }))}
//                 />
//               )}
//             </Grid>
//           </Grid>

//           {/* Name */}
//           <Box px={3} py={2}>
//             <Typography fontWeight={600}>Service Name</Typography>
//             <TextField
//               name="name"
//               fullWidth
//               size="small"
//               disabled={!isEditMode}
//               value={formData.name}
//               onChange={handleChange}
//             />
//           </Box>

//           {/* Is Surgical */}
//           <Box px={3} py={2}>
//             <FormControlLabel
//               control={
//                 <Checkbox
//                   checked={formData.isSurgical}
//                   disabled={!isEditMode}
//                   onChange={(e) =>
//                     setFormData((p) => ({
//                       ...p,
//                       isSurgical: e.target.checked,
//                     }))
//                   }
//                 />
//               }
//               label="Is Surgical?"
//             />
//           </Box>

//           {/* Main Service */}
//           <Box px={3} py={2}>
//             <Typography fontWeight={600}>Main Service</Typography>
//             <TextField
//               select
//               fullWidth
//               size="small"
//               disabled={!isEditMode}
//               value={formData.mainService}
//               onChange={(e) => setFormData((p) => ({ ...p, mainService: e.target.value }))}
//               SelectProps={{ native: true }}
//             >
//               <option value="">Select Service</option>
//               {serviceList.map((service) => (
//                 <option key={service._id} value={service._id}>
//                   {service.name}
//                 </option>
//               ))}
//             </TextField>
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
//               disabled={!isEditMode}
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
//                     disabled={!isEditMode}
//                     value={item}
//                     onChange={(e) => handleOverviewChange(index, e.target.value)}
//                   />
//                   {isEditMode && (
//                     <Button color="error" onClick={() => removeOverview(index)}>
//                       ✕
//                     </Button>
//                   )}
//                 </Stack>
//               ))}
//             </Stack>
//             {isEditMode && (
//               <Button sx={{ mt: 1 }} onClick={addOverview} disabled={formData.overview.length >= 4}>
//                 + Add Overview
//               </Button>
//             )}
//           </Box>

//           {/* Actions */}
//           {isEditMode && (
//             <Box px={3} py={3} display="flex" gap={2}>
//               <Button variant="contained" onClick={handleSave}>
//                 Save
//               </Button>

//               <Button variant="outlined" color="inherit" onClick={handleCancel}>
//                 Cancel
//               </Button>
//             </Box>
//           )}
//         </Box>
//       </Scrollbar>
//     </BlankCard>
//   );
// };

// export default SubServiceUpdate;
