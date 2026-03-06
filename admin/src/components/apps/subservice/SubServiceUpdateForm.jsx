import React, { useContext, useEffect, useState } from 'react';
import { Grid, Button, Avatar, IconButton, Stack, Checkbox, FormControlLabel } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from 'axios';
import { toast } from 'react-toastify';
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../../forms/theme-elements/CustomTextField';
import { MyContext } from '../../../context/MyContext';

const SubServiceUpdateForm = () => {
  const {
    backendUrl,
    token,
    selectedSubService,
    serviceList,
    fetchSubServiceList,
    fetchSubServiceDetails,
  } = useContext(MyContext);

  const [values, setValues] = useState({
    name: '',
    description: '',
    overview: [''],
    whyNeeded: '',
    whyDone: '',
    isSurgical: false,
    mainService: '',
  });

  const [faqs, setFaqs] = useState([]);
  const [deletedFaqIds, setDeletedFaqIds] = useState([]);
  const [image, setImage] = useState(null);
  const [bgImage, setBgImage] = useState(null);
  const [needImage, setNeedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Initial data load
  useEffect(() => {
    if (!selectedSubService) return;

    setValues({
      name: selectedSubService.name || '',
      description: selectedSubService.description || '',
      overview: selectedSubService.overview?.map((o) => o.paragraph) || [''],
      whyNeeded: selectedSubService.whyNeeded?.map((w) => w.text).join('\n') || '',
      whyDone: selectedSubService.whyDone?.map((w) => w.text).join('\n') || '',
      isSurgical: selectedSubService.isSurgical || false,
      mainService: selectedSubService.mainService || '',
    });

    setFaqs(
      selectedSubService.faqs?.map((f) => ({
        _id: f._id,
        question: f.question,
        answer: f.answer,
      })) || [],
    );
  }, [selectedSubService]);

  // Overview handlers
  const handleOverviewChange = (index, value) => {
    const updated = [...values.overview];
    updated[index] = value;
    setValues((p) => ({ ...p, overview: updated }));
  };

  const addOverview = () => {
    if (values.overview.length >= 4) return;
    setValues((p) => ({ ...p, overview: [...p.overview, ''] }));
  };

  const removeOverview = (index) => {
    setValues((p) => ({
      ...p,
      overview: p.overview.filter((_, i) => i !== index),
    }));
  };

  // FAQ handlers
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
    const item = faqs[index];
    if (item?._id) setDeletedFaqIds((p) => [...p, item._id]);
    setFaqs((p) => p.filter((_, i) => i !== index));
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSubService?._id) return toast.error('Subservice not found');

    const overviewArray = values.overview.map((o) => o.trim()).filter(Boolean);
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
        ...(f._id && { _id: f._id }),
        question: f.question.trim(),
        answer: f.answer.trim(),
      }))
      .filter((f) => f.question && f.answer);

    // Validation
    if (
      !values.name.trim() ||
      !values.description.trim() ||
      overviewArray.length === 0 ||
      !values.mainService
    )
      return toast.error('Name, description, overview and main service are required');
    if (overviewArray.length > 4) return toast.error('Maximum 4 overview paragraphs allowed');
    if (whyNeededArray.length > 10) return toast.error('Maximum 10 Why Needed points allowed');
    if (whyDoneArray.length > 10) return toast.error('Maximum 10 Why Done points allowed');
    if (faqPayload.length > 10) return toast.error('Maximum 10 FAQs allowed');

    const formData = new FormData();
    formData.append('name', values.name.trim());
    formData.append('description', values.description.trim());
    formData.append('overview', JSON.stringify(overviewArray));
    formData.append('mainService', values.mainService);
    formData.append('isSurgical', values.isSurgical);
    if (whyNeededArray.length) formData.append('whyNeeded', JSON.stringify(whyNeededArray));
    if (whyDoneArray.length) formData.append('whyDone', JSON.stringify(whyDoneArray));
    if (faqPayload.length) formData.append('faqs', JSON.stringify(faqPayload));
    if (deletedFaqIds.length) formData.append('faqDeletedIds', JSON.stringify(deletedFaqIds));
    if (image) formData.append('image', image);
    if (bgImage) formData.append('bgImage', bgImage);
    if (needImage) formData.append('needImage', needImage);

    try {
      setLoading(true);
      const res = await axios.put(
        `${backendUrl}/api/subservice/${selectedSubService._id}`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      toast.success(res.data.message || 'Subservice updated');
      fetchSubServiceList?.();
      fetchSubServiceDetails?.(selectedSubService._id);
      window.history.back();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (!selectedSubService) return null;

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={3}>
        {/* Main Image */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Main Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Avatar
            src={selectedSubService.image?.url}
            variant="rounded"
            sx={{ width: 120, height: 80, mb: 1 }}
          />
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        </Grid>

        {/* Background Image */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Background Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Avatar
            src={selectedSubService.bgImage?.url}
            variant="rounded"
            sx={{ width: 120, height: 80, mb: 1 }}
          />
          <input type="file" accept="image/*" onChange={(e) => setBgImage(e.target.files[0])} />
        </Grid>

        {/* Name */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Name</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            value={values.name}
            onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
          />
        </Grid>

        {/* Is Surgical */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Type</CustomFormLabel>
        </Grid>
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

        {/* Main Service */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Main Service</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            select
            SelectProps={{ native: true }}
            fullWidth
            value={values.mainService}
            onChange={(e) => setValues((p) => ({ ...p, mainService: e.target.value }))}
          >
            <option value="">Select Service</option>
            {serviceList.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name}
              </option>
            ))}
          </CustomTextField>
        </Grid>

        {/* Description */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Description</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            multiline
            fullWidth
            value={values.description}
            onChange={(e) => setValues((p) => ({ ...p, description: e.target.value }))}
          />
        </Grid>

        {/* Overview */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Overview</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack spacing={2}>
            {values.overview.map((item, index) => (
              <Stack direction="row" spacing={1} key={index}>
                <CustomTextField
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

        {/* Why Needed */}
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

        {/* Why Needed Image */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Why Needed Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          {selectedSubService.needImage?.url && (
            <Avatar
              src={selectedSubService.needImage.url}
              variant="rounded"
              sx={{ width: 120, height: 80, mb: 1 }}
            />
          )}
          <input type="file" accept="image/*" onChange={(e) => setNeedImage(e.target.files[0])} />
        </Grid>

        {/* Why Done */}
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

        {/* FAQs */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>FAQs</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack spacing={2}>
            {faqs.map((item, index) => (
              <Stack spacing={1} key={index}>
                <CustomTextField
                  fullWidth
                  value={item.question}
                  placeholder={`Question ${index + 1}`}
                  onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
                />
                <CustomTextField
                  fullWidth
                  multiline
                  value={item.answer}
                  placeholder="Answer"
                  onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
                />
                <IconButton color="error" onClick={() => removeFaq(index)}>
                  <DeleteIcon />
                </IconButton>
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
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? 'Updating...' : 'Update'}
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

export default SubServiceUpdateForm;

// import React, { useContext, useEffect, useState } from 'react';
// import { Grid, Button, IconButton, Stack, Avatar, Checkbox, FormControlLabel } from '@mui/material';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import DeleteIcon from '@mui/icons-material/Delete';
// import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
// import CustomTextField from '../../forms/theme-elements/CustomTextField';
// import { MyContext } from '../../../context/MyContext';

// const SubServiceUpdateForm = () => {
//   const {
//     backendUrl,
//     token,
//     selectedSubService,
//     serviceList,
//     fetchSubServiceList,
//     fetchSubServiceDetails,
//   } = useContext(MyContext);

//   const [values, setValues] = useState({
//     name: '',
//     description: '',
//     overview: [''],
//     whyNeeded: [],
//     whyDone: [],
//     isSurgical: false,
//     mainService: '',
//   });

//   const [faqs, setFaqs] = useState([]);
//   const [deletedFaqIds, setDeletedFaqIds] = useState([]);

//   const [deletedWhyIds, setDeletedWhyIds] = useState([]);
//   const [deletedWhyDoneIds, setDeletedWhyDoneIds] = useState([]);
//   const [image, setImage] = useState(null);
//   const [bgImage, setBgImage] = useState(null);
//   const [needImage, setNeedImage] = useState(null);
//   const [loading, setLoading] = useState(false);

//   //  Initial data
//   useEffect(() => {
//     if (selectedSubService) {
//       setValues({
//         name: selectedSubService.name || '',
//         description: selectedSubService.description || '',
//         overview: selectedSubService.overview?.map((o) => o.paragraph) || [''],
//         whyNeeded:
//           selectedSubService.whyNeeded?.map((w) => ({
//             _id: w._id,
//             text: w.text,
//           })) || [],
//         whyDone:
//           selectedSubService.whyDone?.map((w) => ({
//             _id: w._id,
//             text: w.text,
//           })) || [],

//         isSurgical: selectedSubService.isSurgical || false,
//         mainService: selectedSubService.mainService || '',
//       });
//       setFaqs(
//         selectedSubService.faqs?.map((f) => ({
//           _id: f._id,
//           question: f.question,
//           answer: f.answer,
//         })) || [],
//       );
//     }
//   }, [selectedSubService]);

//   //  Overview handlers
//   const handleOverviewChange = (index, value) => {
//     const updated = [...values.overview];
//     updated[index] = value;
//     setValues((p) => ({ ...p, overview: updated }));
//   };

//   const addOverview = () => {
//     if (values.overview.length >= 4) return;
//     setValues((p) => ({ ...p, overview: [...p.overview, ''] }));
//   };

//   const removeOverview = (index) => {
//     setValues((p) => ({
//       ...p,
//       overview: p.overview.filter((_, i) => i !== index),
//     }));
//   };

//   // Why Needed handlers
//   const handleWhyChange = (index, value) => {
//     const updated = [...values.whyNeeded];
//     updated[index].text = value;
//     setValues((p) => ({ ...p, whyNeeded: updated }));
//   };

//   const addWhy = () => {
//     if (values.whyNeeded.length >= 10) return;
//     setValues((p) => ({
//       ...p,
//       whyNeeded: [...p.whyNeeded, { text: '' }],
//     }));
//   };

//   const removeWhy = (index) => {
//     const item = values.whyNeeded[index];
//     if (item?._id) {
//       setDeletedWhyIds((p) => [...p, item._id]);
//     }

//     setValues((p) => ({
//       ...p,
//       whyNeeded: p.whyNeeded.filter((_, i) => i !== index),
//     }));
//   };

//   // Why Done handlers
//   const handleWhyDoneChange = (index, value) => {
//     const updated = [...values.whyDone];
//     updated[index].text = value;
//     setValues((p) => ({ ...p, whyDone: updated }));
//   };

//   const addWhyDone = () => {
//     if (values.whyDone.length >= 10) return;
//     setValues((p) => ({
//       ...p,
//       whyDone: [...p.whyDone, { text: '' }],
//     }));
//   };

//   const removeWhyDone = (index) => {
//     const item = values.whyDone[index];

//     if (item?._id) {
//       setDeletedWhyDoneIds((p) => [...p, item._id]);
//     }

//     setValues((p) => ({
//       ...p,
//       whyDone: p.whyDone.filter((_, i) => i !== index),
//     }));
//   };

//   // Faqs handlers
//   const handleFaqChange = (index, field, value) => {
//     const updated = [...faqs];
//     updated[index][field] = value;
//     setFaqs(updated);
//   };

//   const addFaq = () => {
//     if (faqs.length >= 4) return;
//     setFaqs((p) => [...p, { question: '', answer: '' }]);
//   };

//   const removeFaq = (index) => {
//     const item = faqs[index];
//     if (item?._id) {
//       setDeletedFaqIds((p) => [...p, item._id]);
//     }
//     setFaqs((p) => p.filter((_, i) => i !== index));
//   };

//   //  Submit (UPDATE)
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!selectedSubService?._id) {
//       toast.error('Subservice not found');
//       return;
//     }

//     const overviewArray = values.overview.map((o) => o.trim()).filter(Boolean);
//     const whyPayload = values.whyNeeded
//       .map((w) => ({
//         ...(w._id && { _id: w._id }),
//         text: w.text.trim(),
//       }))
//       .filter((w) => w.text);

//     const whyDonePayload = values.whyDone
//       .map((w) => ({
//         ...(w._id && { _id: w._id }),
//         text: w.text.trim(),
//       }))
//       .filter((w) => w.text);

//     const faqPayload = faqs
//       .map((f) => ({
//         ...(f._id && { _id: f._id }),
//         question: f.question.trim(),
//         answer: f.answer.trim(),
//       }))
//       .filter((f) => f.question && f.answer);

//     if (
//       !values.name.trim() ||
//       !values.description.trim() ||
//       overviewArray.length === 0 ||
//       !values.mainService
//     ) {
//       toast.error('Name, description, overview and main service required');
//       return;
//     }

//     if (overviewArray.length > 4) {
//       toast.error('Maximum 4 overview paragraphs allowed');
//       return;
//     }

//     if (whyPayload.length > 10) {
//       toast.error('Maximum 10 Why Needed points allowed');
//       return;
//     }

//     if (whyDonePayload.length > 10) {
//       toast.error('Maximum 10 Why Done points allowed');
//       return;
//     }

//     if (faqPayload.length > 4) {
//       toast.error('Maximum 4 FAQs allowed');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('name', values.name.trim());
//     formData.append('description', values.description.trim());
//     formData.append('overview', JSON.stringify(overviewArray));
//     formData.append('isSurgical', values.isSurgical);
//     formData.append('mainService', values.mainService);

//     if (whyPayload.length) {
//       formData.append('whyNeeded', JSON.stringify(whyPayload));
//     }

//     if (deletedWhyIds.length) {
//       formData.append('whyDeletedIds', JSON.stringify(deletedWhyIds));
//     }

//     if (whyDonePayload.length) {
//       formData.append('whyDone', JSON.stringify(whyDonePayload));
//     }

//     if (deletedWhyDoneIds.length) {
//       formData.append('whyDoneDeletedIds', JSON.stringify(deletedWhyDoneIds));
//     }

//     if (faqPayload.length) {
//       formData.append('faqs', JSON.stringify(faqPayload));
//     }

//     if (deletedFaqIds.length) {
//       formData.append('faqDeletedIds', JSON.stringify(deletedFaqIds));
//     }

//     if (image) formData.append('image', image);
//     if (bgImage) formData.append('bgImage', bgImage);
//     if (needImage) formData.append('needImage', needImage);

//     try {
//       setLoading(true);

//       const res = await axios.put(
//         `${backendUrl}/api/subservice/${selectedSubService._id}`,
//         formData,
//         { headers: { Authorization: `Bearer ${token}` } },
//       );

//       toast.success(res.data.message || 'Subservice updated');

//       fetchSubServiceList?.();
//       fetchSubServiceDetails?.(selectedSubService._id);
//       window.history.back();
//     } catch (err) {
//       toast.error(err.response?.data?.message || 'Update failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!selectedSubService) return null;

//   return (
//     <form onSubmit={handleSubmit}>
//       <Grid container spacing={3}>
//         {/* Main Image */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Main Image</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Avatar
//             variant="rounded"
//             src={selectedSubService.image?.url}
//             sx={{ width: 120, height: 80, mb: 1 }}
//           />
//           <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
//         </Grid>

//         {/* BG Image */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Background Image</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Avatar
//             variant="rounded"
//             src={selectedSubService.bgImage?.url}
//             sx={{ width: 120, height: 80, mb: 1 }}
//           />
//           <input type="file" accept="image/*" onChange={(e) => setBgImage(e.target.files[0])} />
//         </Grid>

//         {/* Name */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Name</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <CustomTextField
//             fullWidth
//             value={values.name}
//             onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
//           />
//         </Grid>

//         {/* Is Surgical */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Type</CustomFormLabel>
//         </Grid>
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

//         {/* Main Service */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Main Service</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <CustomTextField
//             select
//             SelectProps={{ native: true }}
//             fullWidth
//             value={values.mainService}
//             onChange={(e) => setValues((p) => ({ ...p, mainService: e.target.value }))}
//           >
//             <option value="">Select Service</option>
//             {serviceList.map((s) => (
//               <option key={s._id} value={s._id}>
//                 {s.name}
//               </option>
//             ))}
//           </CustomTextField>
//         </Grid>

//         {/* Description */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Description</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <CustomTextField
//             multiline
//             fullWidth
//             value={values.description}
//             onChange={(e) => setValues((p) => ({ ...p, description: e.target.value }))}
//           />
//         </Grid>

//         {/* Overview */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Overview</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Stack spacing={2}>
//             {values.overview.map((item, index) => (
//               <Stack direction="row" spacing={1} key={index}>
//                 <CustomTextField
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
//                   value={item.text}
//                   onChange={(e) => handleWhyChange(index, e.target.value)}
//                 />
//                 <IconButton color="error" onClick={() => removeWhy(index)}>
//                   <DeleteIcon />
//                 </IconButton>
//               </Stack>
//             ))}
//             {values.whyNeeded.length < 10 && (
//               <Button variant="outlined" onClick={addWhy}>
//                 + Add Why Needed
//               </Button>
//             )}
//           </Stack>
//         </Grid>

//         {/* WHY IMAGE */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Why Needed Image</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           {selectedSubService.needImage?.url && (
//             <Avatar
//               variant="rounded"
//               src={selectedSubService.needImage.url}
//               sx={{ width: 120, height: 80, mb: 1 }}
//             />
//           )}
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
//                   value={item.text}
//                   onChange={(e) => handleWhyDoneChange(index, e.target.value)}
//                 />
//                 <IconButton color="error" onClick={() => removeWhyDone(index)}>
//                   <DeleteIcon />
//                 </IconButton>
//               </Stack>
//             ))}
//             {values.whyDone.length < 10 && (
//               <Button variant="outlined" onClick={addWhyDone}>
//                 + Add Why Done
//               </Button>
//             )}
//           </Stack>
//         </Grid>

//         {/* FAQs */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>FAQs</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Stack spacing={2}>
//             {faqs.map((item, index) => (
//               <Stack spacing={1} key={index}>
//                 <CustomTextField
//                   fullWidth
//                   value={item.question}
//                   placeholder={`Question ${index + 1}`}
//                   onChange={(e) => handleFaqChange(index, 'question', e.target.value)}
//                 />
//                 <CustomTextField
//                   fullWidth
//                   multiline
//                   value={item.answer}
//                   placeholder="Answer"
//                   onChange={(e) => handleFaqChange(index, 'answer', e.target.value)}
//                 />
//                 <IconButton color="error" onClick={() => removeFaq(index)}>
//                   <DeleteIcon />
//                 </IconButton>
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
//             <Button type="submit" variant="contained" disabled={loading}>
//               {loading ? 'Updating...' : 'Update'}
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

// export default SubServiceUpdateForm;
