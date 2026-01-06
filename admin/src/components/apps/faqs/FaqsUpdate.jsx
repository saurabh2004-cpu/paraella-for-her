import React, { useContext, useEffect, useState } from 'react';
import { Box, Button, TextField, Typography, Stack } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import BlankCard from '../../shared/BlankCard';
import Scrollbar from 'src/components/custom-scroll/Scrollbar';
import { MyContext } from '../../../context/MyContext';

const FaqsUpdate = ({ isEditMode, setIsEditMode, fetchFaqs }) => {
  const { backendUrl, token, selectedAllService3, faqDetails } = useContext(MyContext);

  const [faqs, setFaqs] = useState([]);
  const [deletedIds, setDeletedIds] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (faqDetails?.faqs?.length) {
      setFaqs(
        faqDetails.faqs.map((f) => ({
          _id: f._id,
          question: f.question,
          answer: f.answer,
        })),
      );
      setDeletedIds([]);
    }
  }, [faqDetails]);

  const handleChange = (index, field, value) => {
    const updated = [...faqs];
    updated[index][field] = value;
    setFaqs(updated);
  };

  const addFaq = () => {
    if (faqs.length >= 4) return toast.error('Maximum 4 FAQs allowed');
    setFaqs([...faqs, { _id: null, question: '', answer: '' }]);
  };

  const removeFaq = (index) => {
    const faq = faqs[index];
    if (faq._id) setDeletedIds((p) => [...p, faq._id]);
    setFaqs(faqs.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    const cleanedFaqs = faqs
      .map((f) => ({
        _id: f._id,
        question: f.question.trim(),
        answer: f.answer.trim(),
      }))
      .filter((f) => f.question && f.answer);

    if (!cleanedFaqs.length && !deletedIds.length) {
      return toast.error('Nothing to update');
    }

    try {
      setLoading(true);

      await axios.put(
        `${backendUrl}/api/faqs/bulk/${selectedAllService3._id}`,
        {
          faqs: cleanedFaqs,
          deletedIds,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      toast.success('FAQs updated successfully');
      setIsEditMode(false);
      fetchFaqs(selectedAllService3._id);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <BlankCard sx={{ p: 0 }}>
      <Scrollbar sx={{ height: '100vh' }}>
        <Box p={3}>
          <Typography fontWeight={600}>FAQs</Typography>

          <Stack spacing={2} mt={2}>
            {faqs.map((f, i) => (
              <Stack key={i} spacing={1}>
                <TextField
                  label="Question"
                  value={f.question}
                  onChange={(e) => handleChange(i, 'question', e.target.value)}
                />
                <TextField
                  label="Answer"
                  multiline
                  rows={3}
                  value={f.answer}
                  onChange={(e) => handleChange(i, 'answer', e.target.value)}
                />
                <Button color="error" onClick={() => removeFaq(i)}>
                  Remove
                </Button>
              </Stack>
            ))}
          </Stack>

          {isEditMode && (
            <>
              <Button sx={{ mt: 2 }} onClick={addFaq}>
                + Add FAQ
              </Button>

              <Box mt={3} display="flex" gap={2}>
                <Button variant="contained" onClick={handleSave} disabled={loading}>
                  {loading ? 'Saving...' : 'Save'}
                </Button>
                <Button variant="outlined" onClick={() => setIsEditMode(false)}>
                  Cancel
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Scrollbar>
    </BlankCard>
  );
};

export default FaqsUpdate;
