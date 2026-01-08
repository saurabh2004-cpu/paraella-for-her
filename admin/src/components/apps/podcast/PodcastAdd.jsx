import React from 'react';
import { Box, Button } from '@mui/material';
import { useNavigate } from 'react-router';

const PodcastAdd = () => {
  const navigate = useNavigate();
  return (
    <>
      <Box p={2}>
        <Button fullWidth variant="contained" onClick={() => navigate('/apps/podcast/create')}>
          Add New Podcast
        </Button>
      </Box>
    </>
  );
};

export default PodcastAdd;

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
//   Stack,
// } from '@mui/material';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import { MyContext } from '../../../context/MyContext';

// const PodcastAdd = () => {
//   const { backendUrl, token, fetchPodcastList, setSelectedPodcast } = useContext(MyContext);

//   const [modal, setModal] = useState(false);
//   const toggle = () => setModal((prev) => !prev);

//   const [values, setValues] = useState({
//     name: '',
//     source: '',
//   });
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!values.name.trim() || !values.source.trim()) {
//       toast.error('All fields are required');
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await axios.post(
//         `${backendUrl}/api/podcast/add`,
//         {
//           name: values.name.trim(),
//           source: values.source.trim(),
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             'Content-Type': 'application/json',
//           },
//         },
//       );

//       toast.success(response.data.message || 'Podcast added successfully');
//       setSelectedPodcast(null);
//       setValues({ name: '', source: '' });
//       toggle();
//       await fetchPodcastList();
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
//           Add New Podcast
//         </Button>
//       </Box>

//       <Dialog open={modal} onClose={toggle} maxWidth="sm" fullWidth>
//         <DialogTitle>Add New Podcast</DialogTitle>

//         <DialogContent>
//           <DialogContentText>Enter podcast name and provide video source link.</DialogContentText>

//           <Box mt={3}>
//             <form onSubmit={handleSubmit}>
//               <Stack spacing={3}>
//                 {/* Podcast Name */}
//                 <Box>
//                   <FormLabel>Podcast Name</FormLabel>
//                   <TextField
//                     size="small"
//                     fullWidth
//                     value={values.name}
//                     onChange={(e) => setValues({ ...values, name: e.target.value })}
//                   />
//                 </Box>

//                 {/* Source */}
//                 <Box>
//                   <FormLabel>Source Link</FormLabel>
//                   <TextField
//                     size="small"
//                     fullWidth
//                     multiline
//                     rows={3}
//                     value={values.source}
//                     onChange={(e) => setValues({ ...values, source: e.target.value })}
//                   />
//                 </Box>

//                 {/* Actions */}
//                 <Box display="flex" gap={2}>
//                   <Button type="submit" variant="contained" disabled={loading}>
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

// export default PodcastAdd;
