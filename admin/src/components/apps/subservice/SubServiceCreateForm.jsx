import React, { useContext, useState } from 'react';
import {
  Grid,
  Button,
  IconButton,
  Stack,
  Checkbox,
  FormControlLabel,
  MenuItem,
} from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import DeleteIcon from '@mui/icons-material/Delete';
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../../forms/theme-elements/CustomTextField';
import { MyContext } from '../../../context/MyContext';

const SubServiceCreateForm = () => {
  const { backendUrl, token, fetchSubServiceList, serviceList } = useContext(MyContext);

  const [values, setValues] = useState({
    name: '',
    description: '',
    overview: [''],
    whyNeeded: '', // multiline string
    whyDone: '', // multiline string
    mainService: '',
    isSurgical: false,
  });

  const [faqs, setFaqs] = useState([{ question: '', answer: '' }]);
  const [image, setImage] = useState(null);
  const [bgImage, setBgImage] = useState(null);
  const [needImage, setNeedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Overview handlers
  const handleOverviewChange = (index, value) => {
    const updated = [...values.overview];
    updated[index] = value;
    setValues((prev) => ({ ...prev, overview: updated }));
  };

  const addOverview = () => {
    if (values.overview.length >= 4) return;
    setValues((prev) => ({ ...prev, overview: [...prev.overview, ''] }));
  };

  const removeOverview = (index) => {
    setValues((prev) => ({
      ...prev,
      overview: prev.overview.filter((_, i) => i !== index),
    }));
  };

  // FAQs handlers
  const handleFaqChange = (index, field, value) => {
    const updated = [...faqs];
    updated[index][field] = value;
    setFaqs(updated);
  };

  const addFaq = () => {
    if (faqs.length >= 10) return;
    setFaqs((p) => [...p, { question: '', answer: '' }]);
  };

  const removeFaq = (index) => {
    setFaqs((p) => p.filter((_, i) => i !== index));
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const overviewArray = values.overview.map((o) => o.trim()).filter(Boolean);

    // Convert multiline text into arrays
    const whyNeededArray = values.whyNeeded
      .split('\n')
      .map((w) => w.trim())
      .filter(Boolean);

    const whyDoneArray = values.whyDone
      .split('\n')
      .map((w) => w.trim())
      .filter(Boolean);

    const faqPayload = faqs
      .map((f) => ({
        question: f.question.trim(),
        answer: f.answer.trim(),
      }))
      .filter((f) => f.question && f.answer);

    // REQUIRED validation
    if (
      !values.name.trim() ||
      !values.description.trim() ||
      !values.mainService ||
      overviewArray.length === 0 ||
      !image ||
      !bgImage
    ) {
      toast.error('All required fields and images are required');
      return;
    }

    if (overviewArray.length > 4) {
      toast.error('Maximum 4 overview paragraphs allowed');
      return;
    }

    if (whyNeededArray.length > 10) {
      toast.error('Maximum 10 Why Needed points allowed');
      return;
    }

    if (whyDoneArray.length > 10) {
      toast.error('Maximum 10 Why Done points allowed');
      return;
    }

    if (faqPayload.length > 10) {
      toast.error('Maximum 10 FAQs allowed');
      return;
    }

    const formData = new FormData();
    formData.append('name', values.name.trim());
    formData.append('description', values.description.trim());
    formData.append('overview', JSON.stringify(overviewArray));
    formData.append('mainService', values.mainService);
    formData.append('isSurgical', String(values.isSurgical));
    formData.append('image', image);
    formData.append('bgImage', bgImage);

    // OPTIONAL FIELDS
    if (whyNeededArray.length > 0) {
      formData.append('whyNeeded', JSON.stringify(whyNeededArray));
    }

    if (whyDoneArray.length > 0) {
      formData.append('whyDone', JSON.stringify(whyDoneArray));
    }

    if (needImage) {
      formData.append('needImage', needImage);
    }

    if (faqPayload.length) {
      formData.append('faqs', JSON.stringify(faqPayload));
    }

    try {
      setLoading(true);

      const response = await axios.post(`${backendUrl}/api/subservice/create`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(response.data.message || 'Subservice created successfully');

      setValues({
        name: '',
        description: '',
        overview: [''],
        whyNeeded: '',
        whyDone: '',
        mainService: '',
        isSurgical: false,
      });

      setImage(null);
      setBgImage(null);
      setNeedImage(null);
      setFaqs([{ question: '', answer: '' }]);

      fetchSubServiceList?.();
      window.history.back();
    } catch (error) {
      console.error(error.response?.data || error.message);
      toast.error(error.response?.data?.message || 'Creation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={3}>
        {/* Name */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Name *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            placeholder="Enter Subservice Name"
            value={values.name}
            onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
          />
        </Grid>

        {/* Main Service */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Main Service *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            select
            fullWidth
            value={values.mainService}
            onChange={(e) => setValues((p) => ({ ...p, mainService: e.target.value }))}
          >
            <MenuItem value="">Select Service</MenuItem>
            {serviceList.map((service) => (
              <MenuItem key={service._id} value={service._id}>
                {service.name}
              </MenuItem>
            ))}
          </CustomTextField>
        </Grid>

        {/* Is Surgical */}
        <Grid size={{ xs: 12, sm: 3 }} />
        <Grid size={{ xs: 12, sm: 9 }}>
          <FormControlLabel
            control={
              <Checkbox
                checked={values.isSurgical}
                onChange={(e) => setValues((p) => ({ ...p, isSurgical: e.target.checked }))}
              />
            }
            label="Is Surgical?"
          />
        </Grid>

        {/* Description */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Description *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            multiline
            placeholder="Enter Subservice Description"
            value={values.description}
            onChange={(e) => setValues((p) => ({ ...p, description: e.target.value }))}
          />
        </Grid>

        {/* Overview */}
        <Grid size={{ xs: 12, sm: 3 }} alignItems="flex-start">
          <CustomFormLabel>Overview *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack spacing={2}>
            {values.overview.map((item, index) => (
              <Stack direction="row" spacing={1} key={index}>
                <CustomTextField
                  fullWidth
                  multiline
                  placeholder={`Overview ${index + 1}`}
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

        {/* Images */}
        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Main Image *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        </Grid>

        <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
          <CustomFormLabel>Background Image *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <input type="file" accept="image/*" onChange={(e) => setBgImage(e.target.files[0])} />
        </Grid>

        {/* WHY NEEDED (OPTIONAL) */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Why Needed</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            multiline
            minRows={4}
            placeholder="Enter each point on a new line"
            value={values.whyNeeded}
            onChange={(e) => setValues((p) => ({ ...p, whyNeeded: e.target.value }))}
          />
        </Grid>

        {/* WHY IMAGE (OPTIONAL) */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Why Needed Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <input type="file" accept="image/*" onChange={(e) => setNeedImage(e.target.files[0])} />
        </Grid>

        {/* WHY DONE (OPTIONAL) */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Why Done</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            multiline
            minRows={4}
            placeholder="Enter each point on a new line"
            value={values.whyDone}
            onChange={(e) => setValues((p) => ({ ...p, whyDone: e.target.value }))}
          />
        </Grid>

        {/* FAQs (OPTIONAL) */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>FAQs</CustomFormLabel>
        </Grid>

        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack spacing={2}>
            {faqs.map((item, index) => (
              <Stack spacing={1} key={index}>
                <CustomTextField
                  fullWidth
                  placeholder={`Question ${index + 1}`}
                  value={item.question}
                  onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
                />
                <CustomTextField
                  fullWidth
                  multiline
                  placeholder="Answer"
                  value={item.answer}
                  onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
                />
                {faqs.length > 1 && (
                  <IconButton color="error" onClick={() => removeFaq(index)}>
                    <DeleteIcon />
                  </IconButton>
                )}
              </Stack>
            ))}

            {faqs.length < 10 && (
              <Button variant="outlined" onClick={addFaq}>
                + Add FAQ
              </Button>
            )}
          </Stack>
        </Grid>

        {/* Actions */}
        <Grid size={{ xs: 12, sm: 3 }} />
        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack direction="row" spacing={2}>
            <Button
              type="submit"
              variant="contained"
              disabled={
                loading ||
                !values.name ||
                !values.mainService ||
                !values.description ||
                !values.overview ||
                !image ||
                !bgImage
              }
            >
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

export default SubServiceCreateForm;

// import React, { useContext, useState } from 'react';
// import {
//   Grid,
//   Button,
//   IconButton,
//   Stack,
//   Checkbox,
//   FormControlLabel,
//   MenuItem,
// } from '@mui/material';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import DeleteIcon from '@mui/icons-material/Delete';
// import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
// import CustomTextField from '../../forms/theme-elements/CustomTextField';
// import { MyContext } from '../../../context/MyContext';

// const SubServiceCreateForm = () => {
//   const { backendUrl, token, fetchSubServiceList, serviceList } = useContext(MyContext);

//   const [values, setValues] = useState({
//     name: '',
//     description: '',
//     overview: [''],
//     whyNeeded: [''],
//     whyDone: [''],
//     mainService: '',
//     isSurgical: false,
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
//     setValues((prev) => ({ ...prev, overview: [...prev.overview, ''] }));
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
//     setValues((p) => ({ ...p, whyDone: updated }));
//   };

//   const addWhyDone = () => {
//     if (values.whyDone.length >= 10) return;
//     setValues((p) => ({ ...p, whyDone: [...p.whyDone, ''] }));
//   };

//   const removeWhyDone = (index) => {
//     setValues((p) => ({
//       ...p,
//       whyDone: p.whyDone.filter((_, i) => i !== index),
//     }));
//   };

//   // FAQs handlers
//   const handleFaqChange = (index, field, value) => {
//     const updated = [...faqs];
//     updated[index][field] = value;
//     setFaqs(updated);
//   };

//   const addFaq = () => {
//     if (faqs.length >= 10) return;
//     setFaqs((p) => [...p, { question: '', answer: '' }]);
//   };

//   const removeFaq = (index) => {
//     setFaqs((p) => p.filter((_, i) => i !== index));
//   };

//   // Submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const overviewArray = values.overview.map((o) => o.trim()).filter(Boolean);
//     const whyNeededArray = values.whyNeeded.map((w) => w.trim()).filter(Boolean);
//     const whyDoneArray = values.whyDone.map((w) => w.trim()).filter(Boolean);

//     // REQUIRED validation (unchanged)
//     if (
//       !values.name.trim() ||
//       !values.description.trim() ||
//       !values.mainService ||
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

//     if (whyNeededArray.length > 10) {
//       toast.error('Maximum 10 Why Needed points allowed');
//       return;
//     }

//     if (whyDoneArray.length > 10) {
//       toast.error('Maximum 10 Why Done points allowed');
//       return;
//     }

//     const faqPayload = faqs
//       .map((f) => ({
//         question: f.question.trim(),
//         answer: f.answer.trim(),
//       }))
//       .filter((f) => f.question && f.answer);

//     if (faqPayload.length > 10) {
//       toast.error('Maximum 10 FAQs allowed');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('name', values.name.trim());
//     formData.append('description', values.description.trim());
//     formData.append('overview', JSON.stringify(overviewArray));
//     formData.append('mainService', values.mainService);
//     formData.append('isSurgical', String(values.isSurgical));
//     formData.append('image', image);
//     formData.append('bgImage', bgImage);

//     // OPTIONAL FIELDS
//     if (whyNeededArray.length > 0) {
//       formData.append('whyNeeded', JSON.stringify(whyNeededArray));
//     }

//     if (needImage) {
//       formData.append('needImage', needImage);
//     }

//     if (whyDoneArray.length > 0) {
//       formData.append('whyDone', JSON.stringify(whyDoneArray));
//     }

//     if (faqPayload.length) {
//       formData.append('faqs', JSON.stringify(faqPayload));
//     }

//     try {
//       setLoading(true);

//       const response = await axios.post(`${backendUrl}/api/subservice/create`, formData, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       toast.success(response.data.message || 'Subservice created successfully');

//       setValues({
//         name: '',
//         description: '',
//         overview: [''],
//         whyNeeded: [''],
//         whyDone: [''],
//         mainService: '',
//         isSurgical: false,
//       });

//       setImage(null);
//       setBgImage(null);
//       setNeedImage(null);

//       fetchSubServiceList?.();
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
//         <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
//           <CustomFormLabel>Name *</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <CustomTextField
//             fullWidth
//             placeholder="Enter Subservice Name"
//             value={values.name}
//             onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
//           />
//         </Grid>

//         {/* Main Service */}
//         <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
//           <CustomFormLabel>Main Service *</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <CustomTextField
//             select
//             fullWidth
//             value={values.mainService}
//             onChange={(e) => setValues((p) => ({ ...p, mainService: e.target.value }))}
//           >
//             <MenuItem value="">Select Service</MenuItem>
//             {serviceList.map((service) => (
//               <MenuItem key={service._id} value={service._id}>
//                 {service.name}
//               </MenuItem>
//             ))}
//           </CustomTextField>
//         </Grid>

//         {/* Is Surgical */}
//         <Grid size={{ xs: 12, sm: 3 }} />
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <FormControlLabel
//             control={
//               <Checkbox
//                 checked={values.isSurgical}
//                 onChange={(e) => setValues((p) => ({ ...p, isSurgical: e.target.checked }))}
//               />
//             }
//             label="Is Surgical?"
//           />
//         </Grid>

//         {/* Description */}
//         <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
//           <CustomFormLabel>Description *</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <CustomTextField
//             fullWidth
//             multiline
//             // minRows={4}
//             // maxRows={6}
//             placeholder="Enter Subservice Description"
//             value={values.description}
//             onChange={(e) => setValues((p) => ({ ...p, description: e.target.value }))}
//           />
//         </Grid>

//         {/* Overview */}
//         <Grid size={{ xs: 12, sm: 3 }} alignItems="flex-start">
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
//         <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
//           <CustomFormLabel>Main Image *</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
//         </Grid>

//         <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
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

//         {/* Actions */}
//         <Grid size={{ xs: 12, sm: 3 }} />
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Stack direction="row" spacing={2}>
//             <Button
//               type="submit"
//               variant="contained"
//               disabled={
//                 loading ||
//                 !values.name ||
//                 !values.mainService ||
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

// export default SubServiceCreateForm;
