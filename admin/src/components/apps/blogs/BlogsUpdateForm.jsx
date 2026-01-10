import React, { useContext, useEffect, useRef, useState } from 'react';
import { Grid, Button, Stack, Avatar } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../../forms/theme-elements/CustomTextField';
import { MyContext } from '../../../context/MyContext';

const BLOG_CATEGORIES = ['ivf', 'nutrition', 'fertility', 'womens-health', 'mens-health'];

const BlogsUpdateForm = () => {
  const { backendUrl, token, selectedBlogs, fetchBlogsList, fetchBlogsDetails } =
    useContext(MyContext);

  const [values, setValues] = useState({
    name: '',
    category: '',
    author: '',
    content: [''],
    isMain: false,
    // isActive: true,
  });

  const [image, setImage] = useState(null);
  const [bgImage, setBgImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [bgPreview, setBgPreview] = useState('');
  const [loading, setLoading] = useState(false);

  const imageRef = useRef(null);
  const bgImageRef = useRef(null);

  // Initial Data
  useEffect(() => {
    if (selectedBlogs) {
      setValues({
        name: selectedBlogs.name || '',
        category: selectedBlogs.category || '',
        author: selectedBlogs.author || '',
        content: selectedBlogs.content?.map((c) => c.paragraph) || [''],
        isMain: selectedBlogs.isMain || false,
        // isActive: selectedBlogs.isActive ?? true,
      });

      setPreview(selectedBlogs.image?.url || '');
      setBgPreview(selectedBlogs.bgImage?.url || '');
    }
  }, [selectedBlogs]);

  // Content handlers
  const handleContentChange = (index, value) => {
    const updated = [...values.content];
    updated[index] = value;
    setValues((prev) => ({ ...prev, content: updated }));
  };

  const addContent = () => {
    if (values.content.length >= 4) return;
    setValues((prev) => ({ ...prev, content: [...prev.content, ''] }));
  };

  const removeContent = (index) => {
    setValues((prev) => ({
      ...prev,
      content: prev.content.filter((_, i) => i !== index),
    }));
  };

  //  Submit (UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedBlogs?._id) {
      toast.error('Blog not found');
      return;
    }

    const cleanedContent = values.content.map((p) => p.trim()).filter(Boolean);

    if (!values.name.trim() || cleanedContent.length === 0) {
      toast.error('Name and content are required');
      return;
    }

    const formData = new FormData();
    formData.append('name', values.name.trim());
    formData.append('category', values.category);
    formData.append('author', values.author);
    formData.append('isMain', String(values.isMain));
    // formData.append('isActive', String(values.isActive));
    formData.append('content', JSON.stringify(cleanedContent));

    if (image) formData.append('image', image);
    if (bgImage) formData.append('bgImage', bgImage);

    try {
      setLoading(true);

      const res = await axios.put(`${backendUrl}/api/blog/update/${selectedBlogs._id}`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success(res.data.message || 'Blog updated successfully');

      fetchBlogsList?.();
      fetchBlogsDetails?.(selectedBlogs._id);
      window.history.back();
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (!selectedBlogs) return null;

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={3}>
        {/* Image */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Main Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          {preview && (
            <Avatar
              variant="rounded"
              src={image ? URL.createObjectURL(image) : preview}
              sx={{ width: 100, height: 100, mb: 1 }}
            />
          )}
          <input
            ref={imageRef}
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />
        </Grid>

        {/* Background Image */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Background Image</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          {bgPreview && (
            <Avatar
              variant="rounded"
              src={bgImage ? URL.createObjectURL(bgImage) : bgPreview}
              sx={{ width: 100, height: 100, mb: 1 }}
            />
          )}
          <input
            ref={bgImageRef}
            type="file"
            accept="image/*"
            onChange={(e) => setBgImage(e.target.files?.[0] || null)}
          />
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

        {/* Author */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Author</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <CustomTextField
            fullWidth
            value={values.author}
            onChange={(e) => setValues((p) => ({ ...p, author: e.target.value }))}
          />
        </Grid>

        {/* Category */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Category</CustomFormLabel>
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

        {/* Content */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Content</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack spacing={2}>
            {values.content.map((item, index) => (
              <Stack direction="row" spacing={1} key={index}>
                <CustomTextField
                  fullWidth
                  multiline
                  value={item}
                  placeholder={`Content ${index + 1}`}
                  onChange={(e) => handleContentChange(index, e.target.value)}
                />
                {values.content.length > 1 && (
                  <Button color="error" onClick={() => removeContent(index)}>
                    Remove
                  </Button>
                )}
              </Stack>
            ))}
            {values.content.length < 4 && (
              <Button variant="outlined" onClick={addContent}>
                + Add Content
              </Button>
            )}
          </Stack>
        </Grid>

        {/* Flags */}
        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Status</CustomFormLabel>
        </Grid>
        <Grid size={{ xs: 12, sm: 9 }}>
          <Stack direction="row" spacing={4}>
            <label>
              <input
                type="checkbox"
                checked={values.isMain}
                onChange={(e) => setValues((p) => ({ ...p, isMain: e.target.checked }))}
              />{' '}
              Is Main Blog
            </label>

            {/* <label>
              <input
                type="checkbox"
                checked={values.isActive}
                onChange={(e) => setValues((p) => ({ ...p, isActive: e.target.checked }))}
              />{' '}
              Active
            </label> */}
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

export default BlogsUpdateForm;
