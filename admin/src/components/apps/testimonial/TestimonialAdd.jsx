import React from 'react';
import { Box, Button } from '@mui/material';
import { useNavigate } from 'react-router';

const TestimonialAdd = () => {
  const navigate = useNavigate();
  return (
    <>
      <Box p={2}>
        <Button fullWidth variant="contained" onClick={() => navigate('/apps/testimonial/create')}>
          Add New Testimonial
        </Button>
      </Box>
    </>
  );
};

export default TestimonialAdd;

// import React, { useContext, useRef, useState } from 'react';
// import {
//   Box,
//   Button,
//   Dialog,
//   DialogTitle,
//   TextField,
//   FormLabel,
//   DialogContent,
//   DialogContentText,
//   Stack,
// } from '@mui/material';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import { MyContext } from '../../../context/MyContext';

// const TestimonialAdd = () => {
//   const { backendUrl, token, fetchTestimonialList } = useContext(MyContext);
//   const [modal, setModal] = useState(false);
//   const toggle = () => setModal((prev) => !prev);
//   const [values, setValues] = useState({
//     name: '',
//     content: '',
//     location: '',
//   });
//   const [image, setImage] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const fileRef = useRef(null);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!values.name.trim() || !values.content.trim() || !values.location.trim()) {
//       toast.error('All fields except image are required');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('name', values.name.trim());
//     formData.append('content', values.content.trim());
//     formData.append('location', values.location.trim());

//     if (image) {
//       formData.append('image', image);
//     }

//     try {
//       setLoading(true);

//       const { data } = await axios.post(`${backendUrl}/api/testimonial/create`, formData, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       toast.success(data.message);

//       setValues({ name: '', content: '', location: '' });
//       setImage(null);
//       if (fileRef.current) fileRef.current.value = '';
//       toggle();
//       await fetchTestimonialList();
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'Add failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <Box p={2}>
//         <Button fullWidth variant="contained" onClick={toggle}>
//           Add New Testimonial
//         </Button>
//       </Box>

//       <Dialog open={modal} onClose={toggle} maxWidth="sm" fullWidth>
//         <DialogTitle>Add New Testimonial</DialogTitle>

//         <DialogContent>
//           <DialogContentText>Enter testimonial details carefully.</DialogContentText>

//           <Box mt={3}>
//             <form onSubmit={handleSubmit}>
//               <Stack spacing={3}>
//                 <Box>
//                   <FormLabel>Name</FormLabel>
//                   <TextField
//                     size="small"
//                     fullWidth
//                     value={values.name}
//                     onChange={(e) => setValues({ ...values, name: e.target.value })}
//                   />
//                 </Box>

//                 <Box>
//                   <FormLabel>Content</FormLabel>
//                   <TextField
//                     size="small"
//                     fullWidth
//                     multiline
//                     rows={3}
//                     value={values.content}
//                     onChange={(e) => setValues({ ...values, content: e.target.value })}
//                   />
//                 </Box>

//                 <Box>
//                   <FormLabel>Location</FormLabel>
//                   <TextField
//                     size="small"
//                     fullWidth
//                     value={values.location}
//                     onChange={(e) => setValues({ ...values, location: e.target.value })}
//                   />
//                 </Box>

//                 <Box>
//                   <FormLabel>Image (Optional): </FormLabel>
//                   <input
//                     ref={fileRef}
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) => setImage(e.target.files?.[0] || null)}
//                   />
//                 </Box>

//                 <Box display="flex" gap={2}>
//                   <Button
//                     type="submit"
//                     variant="contained"
//                     disabled={loading || !values.name || !values.content || !values.location}
//                   >
//                     {loading ? 'Submitting...' : 'Submit'}
//                   </Button>
//                   <Button variant="outlined" color="error" onClick={toggle}>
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

// export default TestimonialAdd;
