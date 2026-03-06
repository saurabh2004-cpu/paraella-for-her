// import React, { useContext, useEffect, useState } from 'react';
// import { Grid, Button, IconButton, Stack, Avatar } from '@mui/material';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import DeleteIcon from '@mui/icons-material/Delete';
// import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
// import CustomTextField from '../../forms/theme-elements/CustomTextField';
// import { MyContext } from '../../../context/MyContext';

// const ServiceUpdateForm = () => {
//   const { backendUrl, token, selectedService, fetchServiceList, fetchServiceDetails } =
//     useContext(MyContext);

//   const [values, setValues] = useState({
//     name: '',
//     description: '',
//     overview: [''],
//     whyNeeded: [],
//     whyDone: [],
//   });
//   const [faqs, setFaqs] = useState([]);
//   const [deletedWhyIds, setDeletedWhyIds] = useState([]);
//   const [deletedWhyDoneIds, setDeletedWhyDoneIds] = useState([]);
//   const [deletedFaqIds, setDeletedFaqIds] = useState([]);
//   const [image, setImage] = useState(null);
//   const [bgImage, setBgImage] = useState(null);
//   const [needImage, setNeedImage] = useState(null);
//   const [loading, setLoading] = useState(false);

//   //  Initial data
//   useEffect(() => {
//     if (!selectedService) return;

//     setValues({
//       name: selectedService.name || '',
//       description: selectedService.description || '',
//       overview: selectedService.overview?.map((o) => o.paragraph) || [''],
//       whyNeeded:
//         selectedService.whyNeeded?.map((w) => ({
//           _id: w._id,
//           text: w.text,
//         })) || [],
//       whyDone:
//         selectedService.whyDone?.map((w) => ({
//           _id: w._id,
//           text: w.text,
//         })) || [],
//     });
//     setFaqs(
//       selectedService.faqs?.map((f) => ({
//         _id: f._id,
//         question: f.question,
//         answer: f.answer,
//       })) || [],
//     );
//   }, [selectedService]);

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

//   // FAQs handlers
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

//     if (!selectedService?._id) {
//       toast.error('Service not found');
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

//     if (!values.name.trim() || !values.description.trim() || !overviewArray.length) {
//       toast.error('Name, description and overview are required');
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
//       formData.append('deletedIds', JSON.stringify(deletedFaqIds));
//     }

//     if (image) formData.append('image', image);
//     if (bgImage) formData.append('bgImage', bgImage);
//     if (needImage) formData.append('needImage', needImage);

//     try {
//       setLoading(true);

//       const res = await axios.put(`${backendUrl}/api/service/${selectedService._id}`, formData, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       toast.success(res.data.message || 'Service updated successfully');

//       fetchServiceList?.();
//       fetchServiceDetails?.(selectedService._id);
//       window.history.back();
//     } catch (err) {
//       console.error(err.response?.data || err.message);
//       toast.error(err.response?.data?.message || 'Update failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!selectedService) return null;

//   return (
//     <form onSubmit={handleSubmit}>
//       <Grid container spacing={3}>
//         {/* MAIN IMAGE */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Main Image</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Avatar
//             variant="rounded"
//             src={selectedService.image?.url}
//             sx={{ width: 120, height: 80, mb: 1 }}
//           />
//           <input type="file" onChange={(e) => setImage(e.target.files[0])} />
//         </Grid>

//         {/* BG IMAGE */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Background Image</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Avatar
//             variant="rounded"
//             src={selectedService.bgImage?.url}
//             sx={{ width: 120, height: 80, mb: 1 }}
//           />
//           <input type="file" onChange={(e) => setBgImage(e.target.files[0])} />
//         </Grid>

//         {/* NAME */}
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

//         {/* DESCRIPTION */}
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

//         {/* OVERVIEW */}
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
//           {selectedService.needImage?.url && (
//             <Avatar
//               variant="rounded"
//               src={selectedService.needImage.url}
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
//                 <IconButton color="error" onClick={() => removeFaq(index)}>
//                   <DeleteIcon />
//                 </IconButton>
//               </Stack>
//             ))}

//             {faqs.length < 4 && (
//               <Button variant="outlined" onClick={addFaq}>
//                 + Add FAQ
//               </Button>
//             )}
//           </Stack>
//         </Grid>

//         {/* ACTIONS */}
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

// export default ServiceUpdateForm;

import React, { useContext, useEffect, useState } from 'react';
import { Grid, Button, IconButton, Stack, Avatar } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import DeleteIcon from '@mui/icons-material/Delete';
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../../forms/theme-elements/CustomTextField';
import { MyContext } from '../../../context/MyContext';

const ServiceUpdateForm = () => {
  const { backendUrl, token, selectedService, fetchServiceList, fetchServiceDetails } =
    useContext(MyContext);

  const [values, setValues] = useState({
    name: '',
    description: '',
    overview: [''],
    whyNeededText: '',
    whyDoneText: '',
  });

  const [faqs, setFaqs] = useState([]);
  const [image, setImage] = useState(null);
  const [bgImage, setBgImage] = useState(null);
  const [needImage, setNeedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  /* ================= INITIAL DATA ================= */
  useEffect(() => {
    if (!selectedService) return;

    setValues({
      name: selectedService.name || '',
      description: selectedService.description || '',
      overview: selectedService.overview?.map((o) => o.paragraph) || [''],
      whyNeededText: selectedService.whyNeeded?.map((w) => w.text).join('\n') || '',
      whyDoneText: selectedService.whyDone?.map((w) => w.text).join('\n') || '',
    });

    setFaqs(
      selectedService.faqs?.map((f) => ({
        question: f.question,
        answer: f.answer,
      })) || [],
    );
  }, [selectedService]);

  /* ================= OVERVIEW ================= */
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

  /* ================= FAQs ================= */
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

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedService?._id) {
      toast.error('Service not found');
      return;
    }

    const overviewArray = values.overview.map((o) => o.trim()).filter(Boolean);

    const whyNeededArray = values.whyNeededText
      .split('\n')
      .map((t) => t.trim())
      .filter(Boolean);

    const whyDoneArray = values.whyDoneText
      .split('\n')
      .map((t) => t.trim())
      .filter(Boolean);

    const faqArray = faqs
      .map((f) => ({
        question: f.question.trim(),
        answer: f.answer.trim(),
      }))
      .filter((f) => f.question && f.answer);

    if (!values.name.trim() || !values.description.trim() || !overviewArray.length) {
      toast.error('Name, description and overview are required');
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

    if (faqArray.length > 10) {
      toast.error('Maximum 10 FAQs allowed');
      return;
    }

    const formData = new FormData();
    formData.append('name', values.name.trim());
    formData.append('description', values.description.trim());
    formData.append('overview', JSON.stringify(overviewArray));

    if (whyNeededArray.length) {
      formData.append('whyNeeded', JSON.stringify(whyNeededArray));
    }

    if (whyDoneArray.length) {
      formData.append('whyDone', JSON.stringify(whyDoneArray));
    }

    if (faqArray.length) {
      formData.append('faqs', JSON.stringify(faqArray));
    }

    if (image) formData.append('image', image);
    if (bgImage) formData.append('bgImage', bgImage);
    if (needImage) formData.append('needImage', needImage);

    try {
      setLoading(true);

      const res = await axios.put(`${backendUrl}/api/service/${selectedService._id}`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(res.data.message || 'Service updated successfully');

      fetchServiceList?.();
      fetchServiceDetails?.(selectedService._id);
      window.history.back();
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (!selectedService) return null;

  /* ================= UI ================= */
  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={3}>
        {/* MAIN IMAGE */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Main Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Avatar
            variant="rounded"
            src={selectedService.image?.url}
            sx={{ width: 120, height: 80, mb: 1 }}
          />
          <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        </Grid>

        {/* BG IMAGE */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Background Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Avatar
            variant="rounded"
            src={selectedService.bgImage?.url}
            sx={{ width: 120, height: 80, mb: 1 }}
          />
          <input type="file" onChange={(e) => setBgImage(e.target.files[0])} />
        </Grid>

        {/* NAME */}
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

        {/* DESCRIPTION */}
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

        {/* OVERVIEW */}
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

        {/* WHY NEEDED */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Why Needed (one per line)</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            multiline
            minRows={4}
            value={values.whyNeededText}
            onChange={(e) => setValues((p) => ({ ...p, whyNeededText: e.target.value }))}
            placeholder={`Reason 1\nReason 2\nReason 3`}
          />
        </Grid>

        {/* WHY IMAGE */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Why Needed Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          {selectedService.needImage?.url && (
            <Avatar
              variant="rounded"
              src={selectedService.needImage.url}
              sx={{ width: 120, height: 80, mb: 1 }}
            />
          )}
          <input type="file" onChange={(e) => setNeedImage(e.target.files[0])} />
        </Grid>

        {/* WHY DONE */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Why Done (one per line)</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            multiline
            minRows={4}
            value={values.whyDoneText}
            onChange={(e) => setValues((p) => ({ ...p, whyDoneText: e.target.value }))}
            placeholder={`Step 1\nStep 2\nStep 3`}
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

        {/* ACTIONS */}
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

export default ServiceUpdateForm;

// import React, { useContext, useEffect, useState } from 'react';
// import { Grid, Button, IconButton, Stack, Avatar } from '@mui/material';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import DeleteIcon from '@mui/icons-material/Delete';
// import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
// import CustomTextField from '../../forms/theme-elements/CustomTextField';
// import { MyContext } from '../../../context/MyContext';

// const ServiceUpdateForm = () => {
//   const { backendUrl, token, selectedService, fetchServiceList, fetchServiceDetails } =
//     useContext(MyContext);

//   const [values, setValues] = useState({
//     name: '',
//     description: '',
//     overview: [''],
//   });

//   const [image, setImage] = useState(null);
//   const [bgImage, setBgImage] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // Initial data
//   useEffect(() => {
//     if (selectedService) {
//       setValues({
//         name: selectedService.name || '',
//         description: selectedService.description || '',
//         overview: selectedService.overview?.map((o) => o.paragraph) || [''],
//       });
//     }
//   }, [selectedService]);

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

//   // Submit (UPDATE)
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!selectedService?._id) {
//       toast.error('Service not found');
//       return;
//     }

//     const overviewArray = values.overview.map((o) => o.trim()).filter(Boolean);

//     if (!values.name.trim() || !values.description.trim() || overviewArray.length === 0) {
//       toast.error('Name, description and overview are required');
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

//     if (image) formData.append('image', image);
//     if (bgImage) formData.append('bgImage', bgImage);

//     try {
//       setLoading(true);

//       const res = await axios.put(`${backendUrl}/api/service/${selectedService._id}`, formData, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       toast.success(res.data.message || 'Service updated successfully');

//       fetchServiceList?.();
//       fetchServiceDetails?.(selectedService._id);

//       window.history.back();
//     } catch (err) {
//       console.error(err.response?.data || err.message);
//       toast.error(err.response?.data?.message || 'Update failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!selectedService) return null;

//   return (
//     <form onSubmit={handleSubmit}>
//       <Grid container spacing={3}>
//         {/* Name */}
//         <Grid size={{ xs: 12, sm: 3 }} display="flex" alignItems="center">
//           <CustomFormLabel>Name</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <CustomTextField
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

//         {/* Main Image */}
//         <Grid size={{ xs: 12, sm: 3 }}>
//           <CustomFormLabel>Main Image</CustomFormLabel>
//         </Grid>
//         <Grid size={{ xs: 12, sm: 9 }}>
//           <Avatar
//             variant="rounded"
//             src={selectedService.image?.url}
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
//             src={selectedService.bgImage?.url}
//             sx={{ width: 120, height: 80, mb: 1 }}
//           />
//           <input type="file" accept="image/*" onChange={(e) => setBgImage(e.target.files[0])} />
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

// export default ServiceUpdateForm;
