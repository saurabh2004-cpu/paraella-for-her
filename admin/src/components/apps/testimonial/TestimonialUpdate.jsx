import React from 'react';
import { Grid } from '@mui/material';

// components
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';
import PageContainer from 'src/components/container/PageContainer';
import ParentCard from 'src/components/shared/ParentCard';
import TestimonialUpdateForm from './TestimonialUpdateForm';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Update Testimonial Form',
  },
];

const TestimonialUpdate = () => {
  return (
    <PageContainer title="Update Testimonial Form" description="this is Add Testimonial Form page">
      {/* breadcrumb */}
      <Breadcrumb title="Update Testimonial Form" items={BCrumb} />
      {/* end breadcrumb */}
      <Grid container spacing={3}>
        <Grid size={12}>
          <ParentCard title="Update Testimonial Details">
            <TestimonialUpdateForm />
          </ParentCard>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default TestimonialUpdate;

// import React, { useContext, useEffect, useState } from 'react';
// import { Box, Button, TextField, Typography, Stack, Avatar } from '@mui/material';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import BlankCard from '../../shared/BlankCard';
// import Scrollbar from 'src/components/custom-scroll/Scrollbar';
// import { MyContext } from '../../../context/MyContext';

// const TestimonialUpdate = ({
//   isEditMode,
//   setIsEditMode,
//   fetchTestimonialList,
//   fetchTestimonialDetails,
// }) => {
//   const { backendUrl, token, selectedTestimonial, setSelectedTestimonial, setTestimonialDetails } =
//     useContext(MyContext);

//   const [formData, setFormData] = useState({
//     name: '',
//     content: '',
//     location: '',
//   });
//   const [image, setImage] = useState(null); // New image file
//   const [preview, setPreview] = useState(''); // For image preview

//   useEffect(() => {
//     if (selectedTestimonial) {
//       setFormData({
//         name: selectedTestimonial.name || '',
//         content: selectedTestimonial.content || '',
//         location: selectedTestimonial.location || '',
//       });
//       setPreview(selectedTestimonial.image?.url || '');
//     }

//     if (!isEditMode) {
//       setFormData({ name: '', content: '', location: '' });
//       setImage(null);
//       setPreview('');
//     }
//   }, [selectedTestimonial, isEditMode]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     setImage(file);
//     if (file) {
//       setPreview(URL.createObjectURL(file));
//     }
//   };

//   const validateForm = () => {
//     if (!formData.name.trim()) return 'Name is required';
//     if (!formData.content.trim()) return 'Content is required';
//     if (!formData.location.trim()) return 'Location is required';
//     return null;
//   };

//   const handleSave = async () => {
//     const error = validateForm();
//     if (error) {
//       toast.error(error);
//       return;
//     }

//     try {
//       const fd = new FormData();
//       fd.append('name', formData.name.trim());
//       fd.append('content', formData.content.trim());
//       fd.append('location', formData.location.trim());
//       if (image) fd.append('image', image); // Only append if new image chosen

//       const response = await axios.put(
//         `${backendUrl}/api/testimonial/${selectedTestimonial._id}`,
//         fd,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'multipart/form-data',
//           },
//         },
//       );

//       toast.success(response.data.message);
//       setIsEditMode(false);
//       fetchTestimonialList();
//       fetchTestimonialDetails(selectedTestimonial._id);
//     } catch (err) {
//       toast.error(err.response?.data?.message || 'Update failed');
//     }
//   };

//   const handleCancel = () => {
//     setIsEditMode(false);
//   };

//   if (!selectedTestimonial) return null;

//   return (
//     <BlankCard sx={{ p: 0 }}>
//       <Scrollbar sx={{ height: '100vh' }}>
//         <Box pt={2}>
//           {/* Name */}
//           <Box px={3} py={2}>
//             <Typography fontWeight={600}>Name</Typography>
//             <TextField
//               name="name"
//               fullWidth
//               size="small"
//               value={formData.name}
//               onChange={handleChange}
//             />
//           </Box>

//           {/* Content */}
//           <Box px={3} py={2}>
//             <Typography fontWeight={600}>Content</Typography>
//             <TextField
//               name="content"
//               fullWidth
//               multiline
//               rows={4}
//               size="small"
//               value={formData.content}
//               onChange={handleChange}
//             />
//           </Box>

//           {/* Location */}
//           <Box px={3} py={2}>
//             <Typography fontWeight={600}>Location</Typography>
//             <TextField
//               name="location"
//               fullWidth
//               size="small"
//               value={formData.location}
//               onChange={handleChange}
//             />
//           </Box>

//           {/* Image */}
//           <Box px={3} py={2}>
//             <Typography fontWeight={600}>Image</Typography>
//             {preview && (
//               <Box mb={1}>
//                 <Avatar src={preview} variant="rounded" sx={{ width: 120, height: 120 }} />
//               </Box>
//             )}
//             <input type="file" accept="image/*" onChange={handleImageChange} />
//           </Box>

//           {/* Actions */}
//           <Box px={3} py={3} display="flex" gap={2}>
//             <Button variant="contained" onClick={handleSave}>
//               Save
//             </Button>
//             <Button variant="outlined" onClick={handleCancel}>
//               Cancel
//             </Button>
//           </Box>
//         </Box>
//       </Scrollbar>
//     </BlankCard>
//   );
// };

// export default TestimonialUpdate;
