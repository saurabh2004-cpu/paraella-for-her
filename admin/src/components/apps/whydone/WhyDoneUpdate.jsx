import React, { useContext, useEffect, useState } from 'react';
import { Box, Button, TextField, Typography, Avatar, Stack, Grid } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import BlankCard from '../../shared/BlankCard';
import Scrollbar from 'src/components/custom-scroll/Scrollbar';
import { MyContext } from '../../../context/MyContext';

const WhyDoneUpdate = ({ isEditMode, setIsEditMode, fetchWhyDone }) => {
  const { backendUrl, token, selectedAllService2, whyDoneDetails } = useContext(MyContext);

  const [points, setPoints] = useState([]);
  const [deletedIds, setDeletedIds] = useState([]);
  const [loading, setLoading] = useState(false);

  // Init data
  useEffect(() => {
    if (whyDoneDetails?.whyDone) {
      const mapped = whyDoneDetails.whyDone.map((w) => ({
        _id: w._id,
        text: w.text,
      }));
      setPoints(mapped);
      setDeletedIds(mapped);
    }
  }, [whyDoneDetails]);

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
      const cleanedPoints = points
        .map((p) => ({
          _id: p._id,
          text: p.text.trim(),
        }))
        .filter((p) => p.text);

      if (!cleanedPoints.length && !deletedIds.length) {
        return toast.error('Nothing to update');
      }

      const fd = new FormData();
      fd.append('points', JSON.stringify(cleanedPoints));
      fd.append('deletedIds', JSON.stringify(deletedIds));

      await axios.put(
        `${backendUrl}/api/whydone/bulk/${selectedAllService2._id}`,
        fd,
        // {
        //   points: cleanedPoints,
        //   deletedIds,
        // },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        },
      );

      toast.success('Why Done updated successfully');
      setIsEditMode(false);
      fetchWhyDone(selectedAllService2._id);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditMode(false);
  };

  if (!selectedAllService2) return null;

  return (
    <BlankCard sx={{ p: 0 }}>
      <Scrollbar sx={{ height: '100vh' }}>
        <Box pt={2}>
          {/* Points (Overview-style) */}
          <Box px={3} py={2}>
            <Typography fontWeight={600}>Why Done Points</Typography>
            <Stack spacing={1} mt={1}>
              {points.map((p, i) => (
                <Stack key={i} direction="row" spacing={1}>
                  <TextField
                    fullWidth
                    multiline
                    size="small"
                    value={p.text}
                    onChange={(e) => handleChange(i, e.target.value)}
                  />
                  {isEditMode && (
                    <Button color="error" onClick={() => removePoint(i)}>
                      ✕
                    </Button>
                  )}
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
              <Button variant="contained" onClick={handleSave} disabled={loading}>
                {loading ? 'Saving...' : 'Save'}
              </Button>

              <Button variant="outlined" color="inherit" onClick={handleCancel} disabled={loading}>
                Cancel
              </Button>
            </Box>
          )}
        </Box>
      </Scrollbar>
    </BlankCard>
  );
};

export default WhyDoneUpdate;
