import React, { useContext, useRef, useState } from 'react';
import { Grid, Button, Stack, IconButton, Checkbox, FormControlLabel } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import DeleteIcon from '@mui/icons-material/Delete';
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../../forms/theme-elements/CustomTextField';
import { MyContext } from '../../../context/MyContext';

const RecipeCreateForm = () => {
  const { backendUrl, token } = useContext(MyContext);

  const [values, setValues] = useState({
    name: '',
    description: '',
    category: '',
    author: '',
    isMain: false,
    content: [
      {
        heading: '',
        list: [''],
      },
    ],
  });

  const [image, setImage] = useState(null);
  const [bgImage, setBgImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const BLOG_CATEGORIES = ['ivf', 'nutrition', 'fertility', 'womens-health', 'mens-health'];

  // Content Heading handlers
  const handleHeadingChange = (index, value) => {
    const updated = [...values.content];
    updated[index].heading = value;
    setValues((prev) => ({ ...prev, content: updated }));
  };

  const handleListChange = (sectionIndex, itemIndex, value) => {
    const updated = [...values.content];
    updated[sectionIndex].list[itemIndex] = value;
    setValues((prev) => ({ ...prev, content: updated }));
  };

  const addListItem = (sectionIndex) => {
    const updated = [...values.content];
    updated[sectionIndex].list.push('');
    setValues((prev) => ({ ...prev, content: updated }));
  };

  const removeListItem = (sectionIndex, itemIndex) => {
    const updated = [...values.content];
    updated[sectionIndex].list = updated[sectionIndex].list.filter((_, i) => i !== itemIndex);
    setValues((prev) => ({ ...prev, content: updated }));
  };

  const addContent = () => {
    if (values.content.length >= 3) return;
    setValues((prev) => ({
      ...prev,
      content: [...prev.content, { heading: '', list: [''] }],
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

    const cleanedContent = values.content
      .map((section) => ({
        heading: section.heading.trim(),
        list: section.list.map((p) => p.trim()).filter(Boolean),
      }))
      .filter((s) => s.heading && s.list.length > 0);

    if (
      !values.name.trim() ||
      !values.description.trim() ||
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
    formData.append('description', values.description.trim());
    formData.append('category', values.category.trim());
    formData.append('author', values.author.trim());
    formData.append('content', JSON.stringify(cleanedContent));
    formData.append('image', image);
    formData.append('bgImage', bgImage);

    try {
      setLoading(true);

      const res = await axios.post(`${backendUrl}/api/receipe/create`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success(res.data.message || 'Recipe created successfully');

      setValues({
        name: '',
        description: '',
        category: '',
        author: '',
        isMain: false,
        content: [
          {
            heading: '',
            list: [''],
          },
        ],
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

        {/* Description */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Description *</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            multiline
            minRows={3}
            value={values.description}
            onChange={(e) => setValues((p) => ({ ...p, description: e.target.value }))}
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
            {values.content.map((section, index) => (
              <Stack spacing={1} key={index}>
                <CustomTextField
                  fullWidth
                  placeholder={`Heading ${index + 1}`}
                  value={section.heading}
                  onChange={(e) => handleHeadingChange(index, e.target.value)}
                />

                {section.list.map((item, i) => (
                  <Stack direction="row" spacing={1} key={i}>
                    <CustomTextField
                      fullWidth
                      multiline
                      placeholder={`Point ${i + 1}`}
                      value={item}
                      onChange={(e) => handleListChange(index, i, e.target.value)}
                    />
                    {section.list.length > 1 && (
                      <IconButton color="error" onClick={() => removeListItem(index, i)}>
                        <DeleteIcon />
                      </IconButton>
                    )}
                  </Stack>
                ))}

                <Button size="small" onClick={() => addListItem(index)}>
                  + Add Point
                </Button>

                {values.content.length > 1 && (
                  <Button color="error" size="small" onClick={() => removeContent(index)}>
                    Remove Section
                  </Button>
                )}
              </Stack>
            ))}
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

export default RecipeCreateForm;
