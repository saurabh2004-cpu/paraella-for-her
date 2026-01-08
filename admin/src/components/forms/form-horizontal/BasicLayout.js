import React, { useContext, useState } from 'react';
import { Grid, Button, IconButton, Stack } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import DeleteIcon from '@mui/icons-material/Delete';

import CustomFormLabel from '../theme-elements/CustomFormLabel';
import CustomTextField from '../theme-elements/CustomTextField';
import { MyContext } from '../../../context/MyContext';

const BasicLayout = () => {
  const { backendUrl, token, fetchServiceList, setSelectedService } = useContext(MyContext);

  const [values, setValues] = useState({
    name: '',
    description: '',
    overview: [''],
  });

  const [image, setImage] = useState(null);
  const [bgImage, setBgImage] = useState(null);
  const [loading, setLoading] = useState(false);

  /* ---------------- overview handlers ---------------- */

  const handleOverviewChange = (index, value) => {
    const updated = [...values.overview];
    updated[index] = value;
    setValues((prev) => ({ ...prev, overview: updated }));
  };

  const addOverview = () => {
    if (values.overview.length >= 4) return;
    setValues((prev) => ({
      ...prev,
      overview: [...prev.overview, ''],
    }));
  };

  const removeOverview = (index) => {
    setValues((prev) => ({
      ...prev,
      overview: prev.overview.filter((_, i) => i !== index),
    }));
  };

  /* ---------------- submit ---------------- */

  const handleSubmit = async (e) => {
    e.preventDefault();

    const overviewArray = values.overview.map((o) => o.trim()).filter(Boolean);

    if (
      !values.name.trim() ||
      !values.description.trim() ||
      overviewArray.length === 0 ||
      !image ||
      !bgImage
    ) {
      toast.error('All fields and images are required');
      return;
    }

    if (overviewArray.length > 4) {
      toast.error('Maximum 4 overview paragraphs allowed');
      return;
    }

    const formData = new FormData();
    formData.append('name', values.name.trim());
    formData.append('description', values.description.trim());
    formData.append('overview', JSON.stringify(overviewArray));
    formData.append('image', image);
    formData.append('bgImage', bgImage);

    try {
      setLoading(true);

      const response = await axios.post(`${backendUrl}/api/service/create`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success(response.data.message || 'Service created successfully');

      setValues({
        name: '',
        description: '',
        overview: [''],
      });
      setImage(null);
      setBgImage(null);

      setSelectedService?.(null);
      fetchServiceList?.();
    } catch (error) {
      console.error(error.response?.data || error.message);
      toast.error(error.response?.data?.message || 'Creation failed');
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={3}>
        {/* Name */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Name</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            name="name"
            placeholder="Enter Service Name"
            fullWidth
            value={values.name}
            onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
          />
        </Grid>

        {/* Description */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Description</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            name="description"
            placeholder="Enter Service Description"
            multiline
            fullWidth
            value={values.description}
            onChange={(e) => setValues((p) => ({ ...p, description: e.target.value }))}
          />
        </Grid>

        {/* Overview */}
        <Grid size={{ xs: 12, sm: 3 }} alignItems="flex-start">
          <CustomFormLabel>Overview</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack spacing={2}>
            {values.overview.map((item, index) => (
              <Stack direction="row" spacing={1} key={index}>
                <CustomTextField
                  placeholder={`Overview ${index + 1}`}
                  fullWidth
                  value={item}
                  onChange={(e) => handleOverviewChange(index, e.target.value)}
                />
                {values.overview.length > 1 && (
                  <IconButton color="error" onClick={() => removeOverview(index)}>
                    <DeleteIcon />
                  </IconButton>
                )}
              </Stack>
            ))}
            {values.overview.length < 4 && (
              <Button variant="outlined" onClick={addOverview}>
                + Add Overview
              </Button>
            )}
          </Stack>
        </Grid>

        {/* Image */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Main Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        </Grid>

        {/* BG Image */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Background Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <input type="file" accept="image/*" onChange={(e) => setBgImage(e.target.files[0])} />
        </Grid>

        {/* Submit */}
        <Grid size={{ xs: 12, sm: 3 }} />
        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack direction="row" spacing={2}>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit'}
            </Button>

            <Button variant="outlined" color="error" onClick={() => window.history.back()}>
              Cancel
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </form>
  );
};

export default BasicLayout;

// import React, { useContext, useState } from 'react';
// import { Grid, Button, IconButton, Stack } from '@mui/material';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import DeleteIcon from '@mui/icons-material/Delete';

// import CustomFormLabel from '../theme-elements/CustomFormLabel';
// import CustomTextField from '../theme-elements/CustomTextField';
// import { MyContext } from '../../../context/MyContext';

// const BasicLayout = () => {
//   const { backendUrl, token, fetchServiceList, setSelectedService } = useContext(MyContext);

//   const [values, setValues] = useState({
//     name: '',
//     description: '',
//     overviews: [''],
//     image1: null,
//     image2: null,
//   });
//   const [loading, setLoading] = useState(false);

//   // Handlers
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setValues((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleOverviewChange = (index, value) => {
//     const updated = [...values.overviews];
//     updated[index] = value;
//     setValues((prev) => ({ ...prev, overviews: updated }));
//   };

//   const addOverview = () => {
//     if (values.overviews.length >= 4) return;
//     setValues((prev) => ({
//       ...prev,
//       overviews: [...prev.overviews, ''],
//     }));
//   };

//   const removeOverview = (index) => {
//     const updated = values.overviews.filter((_, i) => i !== index);
//     setValues((prev) => ({ ...prev, overviews: updated }));
//   };

//   const handleImageChange = (e) => {
//     const { name, files } = e.target;
//     setValues((prev) => ({ ...prev, [name]: files[0] }));
//   };

//   // Submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (
//       !values.name.trim() ||
//       !values.description.trim() ||
//       values.overviews.some((o) => !o.trim())
//     ) {
//       toast.error('All fields are required');
//       return;
//     }

//     const overviewArray = values.overviews.map((o) => o.trim()).filter(Boolean);

//     if (overviewArray.length === 0) {
//       toast.error('At least one overview paragraph is required');
//       return;
//     }

//     if (overviewArray.length > 4) {
//       toast.error('Maximum 4 overview paragraphs allowed');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('name', values.name.trim());
//     formData.append('description', values.description.trim());
//     // values.overviews.forEach((item, i) => formData.append(`overviews[${i}]`, item.trim()));
//     formData.append('overviews', JSON.stringify(overviewArray));

//     if (values.image1) formData.append('image1', values.image1);
//     if (values.image2) formData.append('image2', values.image2);

//     try {
//       setLoading(true);

//       const response = await axios.post(`${backendUrl}/api/service/add`, formData, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           'Content-Type': 'multipart/form-data',
//         },
//       });

//       toast.success(response.data.message || 'Service created successfully');

//       setValues({
//         name: '',
//         description: '',
//         overviews: [''],
//         image1: null,
//         image2: null,
//       });

//       setSelectedService?.(null);
//       await fetchServiceList?.();
//     } catch (error) {
//       console.error(error.response?.data || error.message);
//       toast.error(error.response?.data?.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <Grid container spacing={3}>
//         {/* Name */}
//         <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
//           <CustomFormLabel>Name</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <CustomTextField
//             name="name"
//             placeholder="Enter Service Name"
//             fullWidth
//             value={values.name}
//             onChange={handleChange}
//           />
//         </Grid>

//         {/* Description */}
//         <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
//           <CustomFormLabel>Description</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <CustomTextField
//             name="description"
//             placeholder="Enter Service Description"
//             multiline
//             fullWidth
//             value={values.description}
//             onChange={handleChange}
//           />
//         </Grid>

//         {/* Overviews */}
//         <Grid size={{ xs: 12, sm: 3 }} alignItems="flex-start">
//           <CustomFormLabel>Overview Points</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Stack spacing={2}>
//             {values.overviews.map((item, index) => (
//               <Stack direction="row" spacing={1} key={index}>
//                 <CustomTextField
//                   placeholder={`Overview ${index + 1}`}
//                   fullWidth
//                   value={item}
//                   onChange={(e) => handleOverviewChange(index, e.target.value)}
//                 />
//                 {values.overviews.length > 1 && (
//                   <IconButton color="error" onClick={() => removeOverview(index)}>
//                     <DeleteIcon />
//                   </IconButton>
//                 )}
//               </Stack>
//             ))}

//             <Button variant="outlined" onClick={addOverview}>
//               + Add Overview
//             </Button>
//           </Stack>
//         </Grid>

//         {/* Image 1 */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Image 1</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <input type="file" name="image1" onChange={handleImageChange} />
//         </Grid>

//         {/* Image 2 */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Image 2</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <input type="file" name="image2" onChange={handleImageChange} />
//         </Grid>

//         {/* Submit */}
//         <Grid size={{ xs: 12, sm: 3 }} />
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Button type="submit" variant="contained">
//             Send
//           </Button>
//         </Grid>
//       </Grid>
//     </form>
//   );
// };

// export default BasicLayout;
