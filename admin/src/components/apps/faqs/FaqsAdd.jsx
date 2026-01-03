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

  const [serviceId, setServiceId] = useState('');
  const [faqsText, setFaqsText] = useState('');
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggle = () => setModal((prev) => !prev);

  const resetForm = () => {
    setServiceId('');
    setFaqsText('');
  };

  const handleFaqsChange = (e) => {
    const value = e.target.value;
    const lines = value.split('\n').filter(Boolean);

    if (lines.length > 10) {
      toast.error('Maximum 10 FAQs allowed');
      return;
    }

    setFaqsText(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!serviceId) {
      return toast.error('Please select a service');
    }

    const faqs = faqsText
      .split('\n')
      .map((line) => {
        const [question, answer] = line.split('|');
        if (!question || !answer) return null;

        return {
          question: question.trim(),
          answer: answer.trim(),
        };
      })
      .filter(Boolean);

    if (!faqs.length) {
      return toast.error('At least one valid FAQ is required');
    }

    if (faqs.length > 10) {
      return toast.error('Maximum 10 FAQs allowed');
    }

    try {
      setLoading(true);

      const res = await axios.put(
        `${backendUrl}/api/faqs/bulk/${serviceId}`,
        {
          faqs,
          deletedIds: [],
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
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
          <DialogContentText>
            Add FAQs (max 10). Format per line:
            <br />
            <b>Question ? | Answer</b>
          </DialogContentText>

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
                  <TextField
                    multiline
                    rows={6}
                    fullWidth
                    size="small"
                    value={faqsText}
                    onChange={handleFaqsChange}
                    placeholder="What is this? | This is an answer"
                    helperText={`${faqsText.split('\n').filter(Boolean).length}/10 FAQs`}
                  />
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
