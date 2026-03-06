import React, { useContext, useState } from 'react';
import { Grid, Button, IconButton, Stack } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import DeleteIcon from '@mui/icons-material/Delete';
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../../forms/theme-elements/CustomTextField';
import { MyContext } from '../../../context/MyContext';

const ServiceCreateForm = () => {
  const { backendUrl, token, fetchServiceList, setSelectedService } = useContext(MyContext);

  const [values, setValues] = useState({
    name: '',
    description: '',
    overview: [''],
    whyNeeded: '',
    whyDone: '',
  });

  const [faqs, setFaqs] = useState([{ question: '', answer: '' }]);
  const [image, setImage] = useState(null);
  const [bgImage, setBgImage] = useState(null);
  const [needImage, setNeedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  /* ---------------- OVERVIEW ---------------- */
  const handleOverviewChange = (i, val) => {
    const updated = [...values.overview];
    updated[i] = val;
    setValues((p) => ({ ...p, overview: updated }));
  };

  const addOverview = () => {
    if (values.overview.length >= 4) return;
    setValues((p) => ({ ...p, overview: [...p.overview, ''] }));
  };

  const removeOverview = (i) => {
    setValues((p) => ({
      ...p,
      overview: p.overview.filter((_, idx) => idx !== i),
    }));
  };

  /* ---------------- FAQ ---------------- */
  const handleFaqChange = (i, field, val) => {
    const updated = [...faqs];
    updated[i][field] = val;
    setFaqs(updated);
  };

  const addFaq = () => {
    if (faqs.length >= 10) return;
    setFaqs((p) => [...p, { question: '', answer: '' }]);
  };

  const removeFaq = (i) => {
    setFaqs((p) => p.filter((_, idx) => idx !== i));
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const overviewArray = values.overview.map((o) => o.trim()).filter(Boolean);

    const whyNeededArray = values.whyNeeded
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const whyDoneArray = values.whyDone
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const faqArray = faqs
      .map((f) => ({
        question: f.question.trim(),
        answer: f.answer.trim(),
      }))
      .filter((f) => f.question && f.answer);

    if (
      !values.name.trim() ||
      !values.description.trim() ||
      !overviewArray.length ||
      !image ||
      !bgImage
    ) {
      toast.error('All required fields are mandatory');
      return;
    }

    if (overviewArray.length > 4) {
      toast.error('Max 4 overview points allowed');
      return;
    }

    if (whyNeededArray.length > 10 || whyDoneArray.length > 10) {
      toast.error('Maximum 10 points allowed');
      return;
    }

    if (faqArray.length > 10) {
      toast.error('Maximum 10 FAQs allowed');
      return;
    }

    const formData = new FormData();
    formData.append('name', values.name.trim());
    formData.append('description', values.description.trim());
    formData.append('overview', JSON.stringify(overviewArray));
    formData.append('image', image);
    formData.append('bgImage', bgImage);

    if (whyNeededArray.length) {
      formData.append('whyNeeded', JSON.stringify(whyNeededArray));
    }

    if (whyDoneArray.length) {
      formData.append('whyDone', JSON.stringify(whyDoneArray));
    }

    if (needImage) {
      formData.append('needImage', needImage);
    }

    if (faqArray.length) {
      formData.append('faqs', JSON.stringify(faqArray));
    }

    try {
      setLoading(true);

      const res = await axios.post(`${backendUrl}/api/service/create`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(res.data.message || 'Service created');
      fetchServiceList?.();
      setSelectedService?.(null);
      window.history.back();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Creation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={3}>
        {/* NAME */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Name *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            value={values.name}
            onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
          />
        </Grid>

        {/* DESCRIPTION */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Description *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            multiline
            value={values.description}
            onChange={(e) => setValues((p) => ({ ...p, description: e.target.value }))}
          />
        </Grid>

        {/* OVERVIEW */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Overview *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack spacing={2}>
            {values.overview.map((item, i) => (
              <Stack direction="row" spacing={1} key={i}>
                <CustomTextField
                  fullWidth
                  multiline
                  value={item}
                  onChange={(e) => handleOverviewChange(i, e.target.value)}
                />
                {values.overview.length > 1 && (
                  <IconButton color="error" onClick={() => removeOverview(i)}>
                    <DeleteIcon />
                  </IconButton>
                )}
              </Stack>
            ))}
            {values.overview.length < 4 && <Button onClick={addOverview}>+ Add Overview</Button>}
          </Stack>
        </Grid>

        {/* WHY NEEDED */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Why Needed</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            multiline
            minRows={4}
            placeholder="One point per line"
            value={values.whyNeeded}
            onChange={(e) => setValues((p) => ({ ...p, whyNeeded: e.target.value }))}
          />
        </Grid>

        {/* WHY DONE */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Why Done</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            multiline
            minRows={4}
            placeholder="One point per line"
            value={values.whyDone}
            onChange={(e) => setValues((p) => ({ ...p, whyDone: e.target.value }))}
          />
        </Grid>

        {/* IMAGES */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Main Image *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        </Grid>

        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Background Image *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <input type="file" onChange={(e) => setBgImage(e.target.files[0])} />
        </Grid>

        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Why Needed Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <input type="file" onChange={(e) => setNeedImage(e.target.files[0])} />
        </Grid>

        {/* FAQ */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>FAQs</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack spacing={2}>
            {faqs.map((f, i) => (
              <Stack spacing={1} key={i}>
                <CustomTextField
                  fullWidth
                  placeholder="Question"
                  value={f.question}
                  onChange={(e) => handleFaqChange(i, 'question', e.target.value)}
                />
                <CustomTextField
                  fullWidth
                  multiline
                  placeholder="Answer"
                  value={f.answer}
                  onChange={(e) => handleFaqChange(i, 'answer', e.target.value)}
                />
                {faqs.length > 1 && (
                  <IconButton color="error" onClick={() => removeFaq(i)}>
                    <DeleteIcon />
                  </IconButton>
                )}
              </Stack>
            ))}
            {faqs.length < 10 && <Button onClick={addFaq}>+ Add FAQ</Button>}
          </Stack>
        </Grid>

        {/* SUBMIT */}
        <Grid size={{ xs: 12, sm: 3 }} />
        <Grid size={{ xs: 12, sm: 9 }}>
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit'}
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

export default ServiceCreateForm;

// import React, { useContext, useState } from 'react';
// import { Grid, Button, IconButton, Stack } from '@mui/material';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import DeleteIcon from '@mui/icons-material/Delete';
// import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
// import CustomTextField from '../../forms/theme-elements/CustomTextField';
// import { MyContext } from '../../../context/MyContext';

// const ServiceCreateForm = () => {
//   const { backendUrl, token, fetchServiceList, setSelectedService } = useContext(MyContext);

//   const [values, setValues] = useState({
//     name: '',
//     description: '',
//     overview: [''],
//     whyNeeded: [''],
//     whyDone: [''],
//   });

//   const [faqs, setFaqs] = useState([{ question: '', answer: '' }]);

//   const [image, setImage] = useState(null);
//   const [bgImage, setBgImage] = useState(null);
//   const [needImage, setNeedImage] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // Overview handlers
//   const handleOverviewChange = (index, value) => {
//     const updated = [...values.overview];
//     updated[index] = value;
//     setValues((prev) => ({ ...prev, overview: updated }));
//   };

//   const addOverview = () => {
//     if (values.overview.length >= 4) return;
//     setValues((prev) => ({
//       ...prev,
//       overview: [...prev.overview, ''],
//     }));
//   };

//   const removeOverview = (index) => {
//     setValues((prev) => ({
//       ...prev,
//       overview: prev.overview.filter((_, i) => i !== index),
//     }));
//   };

//   //  Why Needed handlers
//   const handleWhyChange = (index, value) => {
//     const updated = [...values.whyNeeded];
//     updated[index] = value;
//     setValues((prev) => ({ ...prev, whyNeeded: updated }));
//   };

//   const addWhy = () => {
//     if (values.whyNeeded.length >= 10) return;
//     setValues((prev) => ({
//       ...prev,
//       whyNeeded: [...prev.whyNeeded, ''],
//     }));
//   };

//   const removeWhy = (index) => {
//     setValues((prev) => ({
//       ...prev,
//       whyNeeded: prev.whyNeeded.filter((_, i) => i !== index),
//     }));
//   };

//   // Why Done handlers
//   const handleWhyDoneChange = (index, value) => {
//     const updated = [...values.whyDone];
//     updated[index] = value;
//     setValues((prev) => ({ ...prev, whyDone: updated }));
//   };

//   const addWhyDone = () => {
//     if (values.whyDone.length >= 10) return;
//     setValues((prev) => ({
//       ...prev,
//       whyDone: [...prev.whyDone, ''],
//     }));
//   };

//   const removeWhyDone = (index) => {
//     setValues((prev) => ({
//       ...prev,
//       whyDone: prev.whyDone.filter((_, i) => i !== index),
//     }));
//   };

//   // FAQs handlers
//   const handleFaqChange = (index, field, value) => {
//     const updated = [...faqs];
//     updated[index][field] = value;
//     setFaqs(updated);
//   };

//   const addFaq = () => {
//     if (faqs.length >= 4) return;
//     setFaqs((prev) => [...prev, { question: '', answer: '' }]);
//   };

//   const removeFaq = (index) => {
//     setFaqs((prev) => prev.filter((_, i) => i !== index));
//   };

//   // Submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const overviewArray = values.overview.map((o) => o.trim()).filter(Boolean);
//     const whyNeededArray = values.whyNeeded.map((w) => w.trim()).filter(Boolean);
//     const whyDoneArray = values.whyDone.map((w) => w.trim()).filter(Boolean);
//     const faqArray = faqs
//       .map((f) => ({
//         question: f.question.trim(),
//         answer: f.answer.trim(),
//       }))
//       .filter((f) => f.question && f.answer);

//     // REQUIRED validation (unchanged)
//     if (
//       !values.name.trim() ||
//       !values.description.trim() ||
//       overviewArray.length === 0 ||
//       !image ||
//       !bgImage
//     ) {
//       toast.error('All required fields and images are required');
//       return;
//     }

//     if (overviewArray.length > 4) {
//       toast.error('Maximum 4 overview paragraphs allowed');
//       return;
//     }

//     if (whyNeededArray.length > 10) {
//       toast.error('Maximum 10 Why Needed points allowed');
//       return;
//     }

//     if (whyDoneArray.length > 10) {
//       toast.error('Maximum 10 Why Done points allowed');
//       return;
//     }

//     if (faqArray.length > 4) {
//       toast.error('Maximum 4 FAQs allowed');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('name', values.name.trim());
//     formData.append('description', values.description.trim());
//     formData.append('overview', JSON.stringify(overviewArray));
//     formData.append('image', image);
//     formData.append('bgImage', bgImage);

//     // OPTIONAL FIELDS
//     if (whyNeededArray.length > 0) {
//       formData.append('whyNeeded', JSON.stringify(whyNeededArray));
//     }

//     if (whyDoneArray.length > 0) {
//       formData.append('whyDone', JSON.stringify(whyDoneArray));
//     }

//     if (needImage) {
//       formData.append('needImage', needImage);
//     }

//     if (faqArray.length > 0) {
//       formData.append('faqs', JSON.stringify(faqArray));
//     }

//     try {
//       setLoading(true);

//       const response = await axios.post(`${backendUrl}/api/service/create`, formData, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       toast.success(response.data.message || 'Service created successfully');

//       setValues({
//         name: '',
//         description: '',
//         overview: [''],
//         whyNeeded: [''],
//         whyDone: [''],
//       });
//       setFaqs([{ question: '', answer: '' }]);
//       setImage(null);
//       setBgImage(null);
//       setNeedImage(null);

//       setSelectedService?.(null);
//       fetchServiceList?.();
//       window.history.back();
//     } catch (error) {
//       console.error(error.response?.data || error.message);
//       toast.error(error.response?.data?.message || 'Creation failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <Grid container spacing={3}>
//         {/* Name */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Name *</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <CustomTextField
//             fullWidth
//             placeholder="Enter Service Name"
//             value={values.name}
//             onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
//           />
//         </Grid>

//         {/* Description */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Description *</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <CustomTextField
//             fullWidth
//             multiline
//             // minRows={4}
//             // maxRows={6}
//             placeholder="Enter Service Description"
//             value={values.description}
//             onChange={(e) => setValues((p) => ({ ...p, description: e.target.value }))}
//           />
//         </Grid>

//         {/* Overview */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Overview *</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Stack spacing={2}>
//             {values.overview.map((item, index) => (
//               <Stack direction="row" spacing={1} key={index}>
//                 <CustomTextField
//                   fullWidth
//                   multiline
//                   // minRows={4}
//                   // maxRows={6}
//                   placeholder={`Overview ${index + 1}`}
//                   value={item}
//                   onChange={(e) => handleOverviewChange(index, e.target.value)}
//                 />

//                 {values.overview.length > 1 && (
//                   <IconButton color="error" onClick={() => removeOverview(index)}>
//                     <DeleteIcon />
//                   </IconButton>
//                 )}
//               </Stack>
//             ))}
//             {values.overview.length < 4 && (
//               <Button variant="outlined" onClick={addOverview}>
//                 + Add Overview
//               </Button>
//             )}
//           </Stack>
//         </Grid>

//         {/* Images */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Main Image *</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
//         </Grid>

//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Background Image *</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <input type="file" accept="image/*" onChange={(e) => setBgImage(e.target.files[0])} />
//         </Grid>

//         {/* WHY NEEDED (OPTIONAL) */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Why Needed</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Stack spacing={2}>
//             {values.whyNeeded.map((item, index) => (
//               <Stack direction="row" spacing={1} key={index}>
//                 <CustomTextField
//                   fullWidth
//                   placeholder={`Point ${index + 1}`}
//                   value={item}
//                   onChange={(e) => handleWhyChange(index, e.target.value)}
//                 />
//                 {values.whyNeeded.length > 1 && (
//                   <IconButton color="error" onClick={() => removeWhy(index)}>
//                     <DeleteIcon />
//                   </IconButton>
//                 )}
//               </Stack>
//             ))}
//             {values.whyNeeded.length < 10 && (
//               <Button variant="outlined" onClick={addWhy}>
//                 + Add Point
//               </Button>
//             )}
//           </Stack>
//         </Grid>

//         {/* WHY IMAGE (OPTIONAL) */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Why Needed Image</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <input type="file" accept="image/*" onChange={(e) => setNeedImage(e.target.files[0])} />
//         </Grid>

//         {/* WHY DONE (OPTIONAL) */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Why Done</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Stack spacing={2}>
//             {values.whyDone.map((item, index) => (
//               <Stack direction="row" spacing={1} key={index}>
//                 <CustomTextField
//                   fullWidth
//                   placeholder={`Point ${index + 1}`}
//                   value={item}
//                   onChange={(e) => handleWhyDoneChange(index, e.target.value)}
//                 />
//                 {values.whyDone.length > 1 && (
//                   <IconButton color="error" onClick={() => removeWhyDone(index)}>
//                     <DeleteIcon />
//                   </IconButton>
//                 )}
//               </Stack>
//             ))}
//             {values.whyDone.length < 10 && (
//               <Button variant="outlined" onClick={addWhyDone}>
//                 + Add Point
//               </Button>
//             )}
//           </Stack>
//         </Grid>

//         {/* FAQs (OPTIONAL) */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>FAQs</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Stack spacing={2}>
//             {faqs.map((item, index) => (
//               <Stack spacing={1} key={index}>
//                 <CustomTextField
//                   fullWidth
//                   placeholder={`Question ${index + 1}`}
//                   value={item.question}
//                   onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
//                 />
//                 <CustomTextField
//                   fullWidth
//                   multiline
//                   placeholder="Answer"
//                   value={item.answer}
//                   onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
//                 />
//                 {faqs.length > 1 && (
//                   <IconButton color="error" onClick={() => removeFaq(index)}>
//                     <DeleteIcon />
//                   </IconButton>
//                 )}
//               </Stack>
//             ))}

//             {faqs.length < 10 && (
//               <Button variant="outlined" onClick={addFaq}>
//                 + Add FAQ
//               </Button>
//             )}
//           </Stack>
//         </Grid>

//         {/* Submit */}
//         <Grid size={{ xs: 12, sm: 3 }} />
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Stack direction="row" spacing={2}>
//             <Button
//               type="submit"
//               variant="contained"
//               disabled={
//                 loading ||
//                 !values.name ||
//                 !values.description ||
//                 !values.overview ||
//                 !image ||
//                 !bgImage
//               }
//             >
//               {loading ? 'Submitting...' : 'Submit'}
//             </Button>
//             <Button variant="outlined" color="error" onClick={() => window.history.back()}>
//               Cancel
//             </Button>
//           </Stack>
//         </Grid>
//       </Grid>
//     </form>
//   );
// };

// export default ServiceCreateForm;

// import React, { useContext, useState } from 'react';
// import { Grid, Button, IconButton, Stack } from '@mui/material';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import DeleteIcon from '@mui/icons-material/Delete';
// import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
// import CustomTextField from '../../forms/theme-elements/CustomTextField';
// import { MyContext } from '../../../context/MyContext';

// const ServiceForm = () => {
//   const { backendUrl, token, fetchServiceList, setSelectedService } = useContext(MyContext);
//   const [values, setValues] = useState({
//     name: '',
//     description: '',
//     overview: [''],
//   });
//   const [image, setImage] = useState(null);
//   const [bgImage, setBgImage] = useState(null);
//   const [loading, setLoading] = useState(false);

//   //    overview handlers
//   const handleOverviewChange = (index, value) => {
//     const updated = [...values.overview];
//     updated[index] = value;
//     setValues((prev) => ({ ...prev, overview: updated }));
//   };

//   const addOverview = () => {
//     if (values.overview.length >= 4) return;
//     setValues((prev) => ({
//       ...prev,
//       overview: [...prev.overview, ''],
//     }));
//   };

//   const removeOverview = (index) => {
//     setValues((prev) => ({
//       ...prev,
//       overview: prev.overview.filter((_, i) => i !== index),
//     }));
//   };

//   //   submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const overviewArray = values.overview.map((o) => o.trim()).filter(Boolean);

//     if (
//       !values.name.trim() ||
//       !values.description.trim() ||
//       overviewArray.length === 0 ||
//       !image ||
//       !bgImage
//     ) {
//       toast.error('All fields and images are required');
//       return;
//     }

//     if (overviewArray.length > 4) {
//       toast.error('Maximum 4 overview paragraphs allowed');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('name', values.name.trim());
//     formData.append('description', values.description.trim());
//     formData.append('overview', JSON.stringify(overviewArray));
//     formData.append('image', image);
//     formData.append('bgImage', bgImage);

//     try {
//       setLoading(true);

//       const response = await axios.post(`${backendUrl}/api/service/create`, formData, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       toast.success(response.data.message || 'Service created successfully');

//       setValues({
//         name: '',
//         description: '',
//         overview: [''],
//       });
//       setImage(null);
//       setBgImage(null);

//       setSelectedService?.(null);
//       fetchServiceList?.();
//     } catch (error) {
//       console.error(error.response?.data || error.message);
//       toast.error(error.response?.data?.message || 'Creation failed');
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
//             onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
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
//             onChange={(e) => setValues((p) => ({ ...p, description: e.target.value }))}
//           />
//         </Grid>

//         {/* Overview */}
//         <Grid size={{ xs: 12, sm: 3 }} alignItems="flex-start">
//           <CustomFormLabel>Overview</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Stack spacing={2}>
//             {values.overview.map((item, index) => (
//               <Stack direction="row" spacing={1} key={index}>
//                 <CustomTextField
//                   placeholder={`Overview ${index + 1}`}
//                   fullWidth
//                   value={item}
//                   onChange={(e) => handleOverviewChange(index, e.target.value)}
//                 />
//                 {values.overview.length > 1 && (
//                   <IconButton color="error" onClick={() => removeOverview(index)}>
//                     <DeleteIcon />
//                   </IconButton>
//                 )}
//               </Stack>
//             ))}
//             {values.overview.length < 4 && (
//               <Button variant="outlined" onClick={addOverview}>
//                 + Add Overview
//               </Button>
//             )}
//           </Stack>
//         </Grid>

//         {/* Image */}
//         <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
//           <CustomFormLabel>Main Image</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
//         </Grid>

//         {/* BG Image */}
//         <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
//           <CustomFormLabel>Background Image</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <input type="file" accept="image/*" onChange={(e) => setBgImage(e.target.files[0])} />
//         </Grid>

//         {/* Submit */}
//         <Grid size={{ xs: 12, sm: 3 }} />
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Stack direction="row" spacing={2}>
//             <Button
//               type="submit"
//               variant="contained"
//               disabled={
//                 loading ||
//                 !values.name ||
//                 !values.description ||
//                 !values.overview ||
//                 !image ||
//                 !bgImage
//               }
//             >
//               {loading ? 'Submitting...' : 'Submit'}
//             </Button>

//             <Button variant="outlined" color="error" onClick={() => window.history.back()}>
//               Cancel
//             </Button>
//           </Stack>
//         </Grid>
//       </Grid>
//     </form>
//   );
// };

// export default ServiceForm;
