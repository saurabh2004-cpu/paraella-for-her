import React, { useContext, useRef, useState } from 'react';
import { Grid, Button, Stack, IconButton, Checkbox, FormControlLabel } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import DeleteIcon from '@mui/icons-material/Delete';
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../../forms/theme-elements/CustomTextField';
import { MyContext } from '../../../context/MyContext';

const BlogsCreateForm = () => {
  const { backendUrl, token } = useContext(MyContext);

  const [values, setValues] = useState({
    name: '',
    category: '',
    author: '',
    isMain: false,
    content: [''],
  });

  const [image, setImage] = useState(null);
  const [bgImage, setBgImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const BLOG_CATEGORIES = ['ivf', 'nutrition', 'fertility', 'womens-health', 'mens-health'];

  // Content handlers
  const handleContentChange = (index, value) => {
    const updated = [...values.content];
    updated[index] = value;
    setValues((prev) => ({ ...prev, content: updated }));
  };

  const addContent = () => {
    if (values.content.length >= 3) return;
    setValues((prev) => ({
      ...prev,
      content: [...prev.content, ''],
    }));
  };

  const removeContent = (index) => {
    setValues((prev) => ({
      ...prev,
      content: prev.content.filter((_, i) => i !== index),
    }));
  };

  const fileRef = useRef(null);
  const bgFileRef = useRef(null);

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanedContent = values.content.map((p) => p.trim()).filter(Boolean);

    if (
      !values.name.trim() ||
      !values.category.trim() ||
      !values.author.trim() ||
      cleanedContent.length === 0 ||
      !image ||
      !bgImage
    ) {
      toast.error('All required fields must be filled');
      return;
    }

    const formData = new FormData();
    formData.append('name', values.name.trim());
    formData.append('category', values.category.trim());
    formData.append('author', values.author.trim());
    formData.append('isMain', values.isMain);
    formData.append('content', JSON.stringify(cleanedContent));
    formData.append('image', image);
    formData.append('bgImage', bgImage);

    try {
      setLoading(true);

      const res = await axios.post(`${backendUrl}/api/blog/create`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success(res.data.message || 'Blog created successfully');

      setValues({
        name: '',
        category: '',
        author: '',
        isMain: false,
        content: [''],
      });
      setImage(null);
      setBgImage(null);

      if (fileRef.current) fileRef.current.value = '';
      if (bgFileRef.current) bgFileRef.current.value = '';

      window.history.back();
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error(err.response?.data?.message || 'Create failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={3}>
        {/* Name */}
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

        {/* Category */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Category *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            select
            fullWidth
            value={values.category}
            onChange={(e) => setValues((p) => ({ ...p, category: e.target.value }))}
            SelectProps={{ native: true }}
          >
            <option value="">Select category</option>
            {BLOG_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat.replace('-', ' ')}
              </option>
            ))}
          </CustomTextField>
        </Grid>

        {/* Author */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Author *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            value={values.author}
            onChange={(e) => setValues((p) => ({ ...p, author: e.target.value }))}
          />
        </Grid>

        {/* Is Main */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Is Main Blog</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <FormControlLabel
            control={
              <Checkbox
                checked={values.isMain}
                onChange={(e) => setValues((p) => ({ ...p, isMain: e.target.checked }))}
              />
            }
            label="Mark as main blog"
          />
        </Grid>

        {/* Content */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Content *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack spacing={2}>
            {values.content.map((item, index) => (
              <Stack direction="row" spacing={1} key={index}>
                <CustomTextField
                  fullWidth
                  multiline
                  placeholder={`Content ${index + 1}`}
                  value={item}
                  onChange={(e) => handleContentChange(index, e.target.value)}
                />
                {values.content.length > 1 && (
                  <IconButton color="error" onClick={() => removeContent(index)}>
                    <DeleteIcon />
                  </IconButton>
                )}
              </Stack>
            ))}

            {values.content.length < 3 && (
              <Button variant="outlined" onClick={addContent}>
                + Add Content
              </Button>
            )}
          </Stack>
        </Grid>

        {/* Images */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Main Image *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Background Image *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <input
            ref={bgFileRef}
            type="file"
            accept="image/*"
            onChange={(e) => setBgImage(e.target.files[0])}
          />
        </Grid>

        {/* Actions */}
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

export default BlogsCreateForm;
