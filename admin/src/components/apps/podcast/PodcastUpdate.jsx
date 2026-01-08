import React from 'react';
import { Grid } from '@mui/material';

// components
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';
import PageContainer from 'src/components/container/PageContainer';
import ParentCard from 'src/components/shared/ParentCard';
import PodcastUpdateForm from './PodcastUpdateForm';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Update Podcast Form',
  },
];

const PodcastUpdate = () => {
  return (
    <PageContainer title="Update Podcast Form" description="this is Add Podcast Form page">
      {/* breadcrumb */}
      <Breadcrumb title="Update Podcast Form" items={BCrumb} />
      {/* end breadcrumb */}
      <Grid container spacing={3}>
        <Grid size={12}>
          <ParentCard title="Update Podcast Details">
            <PodcastUpdateForm />
          </ParentCard>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default PodcastUpdate;

// import React, { useContext, useEffect, useState } from 'react';
// import { Box, Button, TextField, Typography, Avatar, Stack, Grid } from '@mui/material';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import BlankCard from '../../shared/BlankCard';
// import Scrollbar from 'src/components/custom-scroll/Scrollbar';
// import { MyContext } from '../../../context/MyContext';

// const PodcastUpdate = ({ isEditMode, setIsEditMode, fetchPodcastList, fetchPodcastDetails }) => {
//   const { backendUrl, token, selectedPodcast } = useContext(MyContext);

//   const [formData, setFormData] = useState({
//     name: '',
//     source: '',
//   });

//   // Initialize form when selectedService changes
//   useEffect(() => {
//     if (selectedPodcast && isEditMode) {
//       setFormData({
//         name: selectedPodcast.name || '',
//         source: selectedPodcast.source || '',
//       });
//     }

//     if (!isEditMode) {
//       setFormData({
//         name: '',
//         source: '',
//       });
//     }
//   }, [selectedPodcast, isEditMode]);

//   // Handle text field changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const validateForm = () => {
//     if (!formData.name.trim()) return 'Podcast name is required';
//     if (!formData.source.trim()) return 'Source is required';
//     return null;
//   };

//   const handleSave = async () => {
//     const error = validateForm();
//     if (error) {
//       toast.error(error);
//       return;
//     }

//     try {
//       const response = await axios.put(
//         `${backendUrl}/api/podcast/${selectedPodcast._id}`,
//         {
//           name: formData.name.trim(),
//           source: formData.source.trim(),
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'application/json',
//           },
//         },
//       );

//       toast.success(response.data.message);
//       setIsEditMode(false);
//       fetchPodcastList();
//       fetchPodcastDetails(selectedPodcast._id);
//     } catch (err) {
//       toast.error(err.response?.data?.message || 'Update failed');
//     }
//   };

//   const handleCancel = () => {
//     setIsEditMode(false);
//   };

//   if (!selectedPodcast) return null;

//   return (
//     <BlankCard sx={{ p: 0 }}>
//       <Scrollbar sx={{ height: '100vh' }}>
//         <Box pt={2}>
//           {/* Name */}
//           <Box px={3} py={2}>
//             <Typography fontWeight={600}>Podcast Name</Typography>
//             <TextField
//               name="name"
//               fullWidth
//               size="small"
//               disabled={!isEditMode}
//               value={formData.name}
//               onChange={handleChange}
//             />
//           </Box>

//           {/* Description */}
//           <Box px={3} py={2}>
//             <Typography fontWeight={600}>Source Link</Typography>
//             <TextField
//               name="source"
//               fullWidth
//               multiline
//               rows={4}
//               size="small"
//               disabled={!isEditMode}
//               value={formData.source}
//               onChange={handleChange}
//             />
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

// export default PodcastUpdate;
