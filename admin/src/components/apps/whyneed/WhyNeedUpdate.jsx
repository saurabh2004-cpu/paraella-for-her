import React, { useContext, useEffect, useState } from 'react';
import { Box, Button, TextField, Typography, Avatar, Stack, Grid } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import BlankCard from '../../shared/BlankCard';
import Scrollbar from 'src/components/custom-scroll/Scrollbar';
import { MyContext } from '../../../context/MyContext';

const WhyNeedUpdate = ({ isEditMode, setIsEditMode, fetchWhyNeeded }) => {
  const { backendUrl, token, selectedAllService, whyNeededList, whyNeedDetails } =
    useContext(MyContext);

  const [points, setPoints] = useState([]);
  const [initialPoints, setInitialPoints] = useState([]);
  const [deletedIds, setDeletedIds] = useState([]);
  const [image, setImage] = useState(null);

  // Init data
  // useEffect(() => {
  //   if (selectedAllService?.whyNeeded) {
  //     const mapped = selectedAllService.whyNeeded.map((w) => ({
  //       _id: w._id,
  //       text: w.text,
  //     }));
  //     setPoints(mapped);
  //     setInitialPoints(mapped);
  //   }
  // }, [selectedAllService]);
  useEffect(() => {
    if (whyNeedDetails?.whyNeeded) {
      const mapped = whyNeedDetails.whyNeeded.map((w) => ({
        _id: w._id,
        text: w.text,
      }));
      setPoints(mapped);
      setInitialPoints(mapped);
    }
  }, [whyNeedDetails]);

  // Handle text field changes
  const handleChange = (index, value) => {
    const updated = [...points];
    updated[index].text = value;
    setPoints(updated);
  };

  const addPoint = () => {
    if (points.length >= 10) return toast.error('Maximum 10 points allowed');
    setPoints([...points, { _id: null, text: '' }]);
  };

  const removePoint = (index) => {
    const point = points[index];
    if (point._id) setDeletedIds((prev) => [...prev, point._id]);
    setPoints(points.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    try {
      const fd = new FormData();

      fd.append(
        'points',
        JSON.stringify(
          points.filter((p) => p.text.trim()).map((p) => ({ _id: p._id, text: p.text.trim() })),
        ),
      );

      fd.append('deletedIds', JSON.stringify(deletedIds));

      if (image) fd.append('needImage', image);

      await axios.put(`${backendUrl}/api/whyneed/bulk/${selectedAllService._id}`, fd, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success('Why Needed updated successfully');
      setIsEditMode(false);
      fetchWhyNeeded(selectedAllService._id);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  const handleCancel = () => {
    setIsEditMode(false);
  };

  if (!selectedAllService) return null;

  return (
    <BlankCard sx={{ p: 0 }}>
      <Scrollbar sx={{ height: '100vh' }}>
        <Box pt={2}>
          {/* Image */}
          <Grid container spacing={2} px={3}>
            <Grid item xs={12} md={6}>
              <Avatar
                variant="rounded"
                src={whyNeedDetails.needImage?.url}
                sx={{ width: '100%', height: 220 }}
              />
              <input type="file" onChange={(e) => setImage(e.target.files[0])} />
            </Grid>
          </Grid>

          {/* Points (Overview-style) */}
          <Box px={3} py={2}>
            <Typography fontWeight={600}>Why Needed Points</Typography>
            <Stack spacing={1}>
              {points.map((p, i) => (
                <Stack key={i} direction="row" spacing={1}>
                  <TextField
                    fullWidth
                    multiline
                    size="small"
                    value={p.text}
                    onChange={(e) => handleChange(i, e.target.value)}
                  />
                  <Button color="error" onClick={() => removePoint(i)}>
                    ✕
                  </Button>
                </Stack>
              ))}
            </Stack>

            {isEditMode && (
              <Button sx={{ mt: 1 }} onClick={addPoint} disabled={points.length >= 10}>
                + Add Point
              </Button>
            )}
          </Box>

          {/* Actions */}
          {isEditMode && (
            <Box px={3} py={3} display="flex" gap={2}>
              <Button variant="contained" onClick={handleSave}>
                Save
              </Button>

              <Button variant="outlined" color="inherit" onClick={handleCancel}>
                Cancel
              </Button>
            </Box>
          )}
        </Box>
      </Scrollbar>
    </BlankCard>
  );
};

export default WhyNeedUpdate;
