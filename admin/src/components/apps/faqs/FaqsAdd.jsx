import React, { useContext, useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  TextField,
  FormLabel,
  Stack,
} from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import { MyContext } from '../../../context/MyContext';

const FaqsAdd = () => {
  const { backendUrl, token, allserviceList, fetchFaqs } = useContext(MyContext);

  const [modal, setModal] = useState(false);
  const toggle = () => setModal((p) => !p);

  const [serviceId, setServiceId] = useState('');
  const [faqs, setFaqs] = useState([{ question: '', answer: '' }]);
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setServiceId('');
    setFaqs([{ question: '', answer: '' }]);
  };

  const handleChange = (index, field, value) => {
    const updated = [...faqs];
    updated[index][field] = value;
    setFaqs(updated);
  };

  const addFaq = () => {
    if (faqs.length >= 10) {
      return toast.error('Maximum 10 FAQs allowed');
    }
    setFaqs([...faqs, { question: '', answer: '' }]);
  };

  const removeFaq = (index) => {
    setFaqs(faqs.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!serviceId) {
      return toast.error('Please select a service');
    }

    const cleanedFaqs = faqs
      .map((f) => ({
        question: f.question.trim(),
        answer: f.answer.trim(),
      }))
      .filter((f) => f.question && f.answer);

    if (!cleanedFaqs.length) {
      return toast.error('At least one FAQ is required');
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${backendUrl}/api/faqs/add`,
        {
          serviceId,
          faqs: cleanedFaqs,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      toast.success(res.data.message || 'FAQs added successfully');
      fetchFaqs(serviceId);
      resetForm();
      toggle();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Box p={2}>
        <Button fullWidth variant="contained" onClick={toggle}>
          Add FAQs
        </Button>
      </Box>

      <Dialog open={modal} onClose={toggle} maxWidth="sm" fullWidth>
        <DialogTitle>Add FAQs</DialogTitle>

        <DialogContent>
          <DialogContentText>Add FAQs (maximum 10)</DialogContentText>

          <Box mt={3}>
            <form onSubmit={handleSubmit}>
              <Stack spacing={3}>
                {/* Service */}
                <Box>
                  <FormLabel>Service</FormLabel>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    SelectProps={{ native: true }}
                  >
                    <option value="">Select Service</option>
                    {allserviceList.map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.name}
                      </option>
                    ))}
                  </TextField>
                </Box>

                {/* FAQs */}
                <Box>
                  <FormLabel>FAQs</FormLabel>

                  <Stack spacing={2}>
                    {faqs.map((f, i) => (
                      <Stack key={i} spacing={1}>
                        <TextField
                          label="Question"
                          size="small"
                          value={f.question}
                          onChange={(e) => handleChange(i, 'question', e.target.value)}
                        />
                        <TextField
                          label="Answer"
                          size="small"
                          multiline
                          rows={3}
                          value={f.answer}
                          onChange={(e) => handleChange(i, 'answer', e.target.value)}
                        />

                        {faqs.length > 1 && (
                          <Button color="error" onClick={() => removeFaq(i)}>
                            Remove
                          </Button>
                        )}
                      </Stack>
                    ))}
                  </Stack>

                  {faqs.length < 10 && (
                    <Button sx={{ mt: 1 }} onClick={addFaq}>
                      + Add FAQ
                    </Button>
                  )}
                </Box>

                {/* Actions */}
                <Box display="flex" gap={2}>
                  <Button type="submit" variant="contained" disabled={loading}>
                    {loading ? 'Submitting...' : 'Submit'}
                  </Button>
                  <Button variant="outlined" color="error" onClick={toggle} disabled={loading}>
                    Cancel
                  </Button>
                </Box>
              </Stack>
            </form>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default FaqsAdd;
