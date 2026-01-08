import React from 'react';
import { Box, Button } from '@mui/material';
import { useNavigate } from 'react-router';

const SubServiceAdd = () => {
  const navigate = useNavigate();
  return (
    <>
      <Box p={2}>
        <Button fullWidth variant="contained" onClick={() => navigate('/apps/subservice/create')}>
          Add New SubService
        </Button>
      </Box>
    </>
  );
};

export default SubServiceAdd;


// import React, { useContext, useState } from 'react';
// import {
//   Box,
//   Button,
//   Dialog,
//   DialogTitle,
//   TextField,
//   FormLabel,
//   DialogContent,
//   DialogContentText,
//   Grid,
//   Stack,
//   FormControlLabel,
//   Checkbox,
// } from '@mui/material';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import { MyContext } from '../../../context/MyContext';

// const SubServiceAdd = () => {
//   const { backendUrl, token, fetchSubServiceList, serviceList } = useContext(MyContext);
//   const [modal, setModal] = useState(false);
//   const toggle = () => setModal(!modal);
//   const [values, setValues] = useState({
//     name: '',
//     description: '',
//     overview: [''],
//     isSurgical: false,
//     mainService: '',
//   });
//   const [image, setImage] = useState(null);
//   const [bgImage, setBgImage] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleOverviewChange = (index, value) => {
//     const updated = [...values.overview];
//     updated[index] = value;
//     setValues((prev) => ({ ...prev, overview: updated }));
//   };

//   const addOverview = () => {
//     if (values.overview.length >= 4) return;
//     setValues((prev) => ({ ...prev, overview: [...prev.overview, ''] }));
//   };

//   const removeOverview = (index) => {
//     setValues((prev) => ({
//       ...prev,
//       overview: prev.overview.filter((_, i) => i !== index),
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const overviewArray = values.overview.map((o) => o.trim()).filter(Boolean);

//     if (overviewArray.length === 0) {
//       toast.error('At least one overview paragraph is required');
//       return;
//     }

//     if (overviewArray.length > 4) {
//       alert('Maximum 4 overview paragraphs allowed');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('name', values.name);
//     formData.append('description', values.description);
//     formData.append('overview', JSON.stringify(overviewArray));
//     formData.append('isSurgical', String(values.isSurgical));
//     formData.append('mainService', values.mainService);
//     formData.append('image', image);
//     formData.append('bgImage', bgImage);

//     try {
//       setLoading(true);

//       const response = await axios.post(`${backendUrl}/api/subservice/create`, formData, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });
//       toast.success(response.data.message || 'Subservice created successfully');
//       toggle();
//       setValues({
//         name: '',
//         description: '',
//         overview: [''],
//         isSurgical: false,
//         mainService: '',
//       });
//       setImage(null);
//       setBgImage(null);
//       fetchSubServiceList();
//     } catch (error) {
//       console.error(error.response?.data || error.message);
//       toast.error(error.response?.data?.message || error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <Box p={2}>
//         <Button fullWidth variant="contained" onClick={toggle}>
//           Add New Subservice
//         </Button>
//       </Box>

//       <Dialog open={modal} onClose={toggle} maxWidth="sm" fullWidth>
//         <DialogTitle>Add New Subservice</DialogTitle>

//         <DialogContent>
//           <DialogContentText>
//             Fill all fields. Overview supports max 4 paragraphs.
//           </DialogContentText>

//           <Box mt={3}>
//             <form onSubmit={handleSubmit}>
//               <Stack container spacing={3}>
//                 {/* Service Name */}
//                 <Box item xs={12}>
//                   <FormLabel>Subservice Name</FormLabel>
//                   <TextField
//                     size="small"
//                     fullWidth
//                     value={values.name}
//                     onChange={(e) => setValues({ ...values, name: e.target.value })}
//                   />
//                 </Box>

//                 {/* Main Service Id */}
//                 <FormLabel>Main Service</FormLabel>
//                 <TextField
//                   select
//                   size="small"
//                   fullWidth
//                   value={values.mainService}
//                   onChange={(e) => setValues({ ...values, mainService: e.target.value })}
//                   SelectProps={{ native: true }}
//                 >
//                   <option value="">Select Service</option>
//                   {serviceList.map((service) => (
//                     <option key={service._id} value={service._id}>
//                       {service.name}
//                     </option>
//                   ))}
//                 </TextField>

//                 {/* Is Surgical */}
//                 <FormControlLabel
//                   control={
//                     <Checkbox
//                       checked={values.isSurgical}
//                       onChange={(e) => setValues({ ...values, isSurgical: e.target.checked })}
//                       color="primary"
//                     />
//                   }
//                   label="Is Surgical?"
//                 />

//                 {/* Description */}
//                 <Box>
//                   <FormLabel>Description</FormLabel>
//                   <TextField
//                     size="small"
//                     multiline
//                     rows={3}
//                     fullWidth
//                     value={values.description}
//                     onChange={(e) => setValues({ ...values, description: e.target.value })}
//                   />
//                 </Box>

//                 {/* Overview */}
//                 <Box>
//                   <FormLabel>Overview</FormLabel>
//                   <Stack spacing={1}>
//                     {values.overview.map((item, index) => (
//                       <Stack key={index} direction="row" spacing={1} alignItems="center">
//                         <TextField
//                           size="small"
//                           multiline
//                           rows={2}
//                           fullWidth
//                           value={item}
//                           onChange={(e) => handleOverviewChange(index, e.target.value)}
//                         />

//                         {values.overview.length > 1 && (
//                           <Button color="error" onClick={() => removeOverview(index)}>
//                             ✕
//                           </Button>
//                         )}
//                       </Stack>
//                     ))}
//                   </Stack>

//                   {values.overview.length < 4 && (
//                     <Button sx={{ mt: 1 }} onClick={addOverview}>
//                       + Add Overview
//                     </Button>
//                   )}
//                 </Box>

//                 {/* Main Image */}
//                 <Box>
//                   <FormLabel>Main Image: </FormLabel>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => setImage(e.target.files[0])}
//                   />
//                 </Box>

//                 {/* Background Image */}
//                 <Box>
//                   <FormLabel>Background Image: </FormLabel>
//                   <input
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => setBgImage(e.target.files[0])}
//                   />
//                 </Box>

//                 {/* Buttons */}
//                 <Box item xs={12}>
//                   <Button
//                     type="submit"
//                     variant="contained"
//                     sx={{ mr: 1 }}
//                     disabled={
//                       !values.name ||
//                       !values.description ||
//                       !values.overview ||
//                       !values.mainService ||
//                       !image ||
//                       !bgImage
//                     }
//                   >
//                     {loading ? 'Submitting...' : 'Submit'}
//                   </Button>
//                   <Button variant="contained" color="error" onClick={toggle}>
//                     Cancel
//                   </Button>
//                 </Box>
//               </Stack>
//             </form>
//           </Box>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// };

// export default SubServiceAdd;
