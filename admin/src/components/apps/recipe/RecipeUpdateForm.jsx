import React, { useContext, useEffect, useRef, useState } from 'react';
import { Grid, Button, Stack, Avatar } from '@mui/material';
import axios from 'axios';
import { toast } from 'react-toastify';
import CustomFormLabel from '../../forms/theme-elements/CustomFormLabel';
import CustomTextField from '../../forms/theme-elements/CustomTextField';
import { MyContext } from '../../../context/MyContext';

const RECIPE_CATEGORIES = ['ivf', 'nutrition', 'fertility', 'womens-health', 'mens-health'];

const RecipeUpdateForm = () => {
  const { backendUrl, token, selectedRecipe, fetchRecipeList, fetchRecipeDetails } =
    useContext(MyContext);

  const [values, setValues] = useState({
    name: '',
    description: '',
    category: '',
    author: '',
    // isActive: true,
    content: [
      {
        heading: '',
        list: [''],
      },
    ],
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
    if (selectedRecipe) {
      setValues({
        name: selectedRecipe.name || '',
        description: selectedRecipe.description || '',
        category: selectedRecipe.category || '',
        author: selectedRecipe.author || '',
        // isActive: selectedRecipe.isActive ?? true,
        content:
          selectedRecipe.content?.length > 0
            ? selectedRecipe.content
            : [{ heading: '', list: [''] }],
      });

      setPreview(selectedRecipe.image?.url || '');
      setBgPreview(selectedRecipe.bgImage?.url || '');
    }
  }, [selectedRecipe]);

  // Content handlers
  const handleHeadingChange = (index, value) => {
    const updated = [...values.content];
    updated[index].heading = value;
    setValues((p) => ({ ...p, content: updated }));
  };

  const handleListChange = (sIndex, iIndex, value) => {
    const updated = [...values.content];
    updated[sIndex].list[iIndex] = value;
    setValues((p) => ({ ...p, content: updated }));
  };

  const addListItem = (index) => {
    const updated = [...values.content];
    updated[index].list.push('');
    setValues((p) => ({ ...p, content: updated }));
  };

  const removeListItem = (sIndex, iIndex) => {
    const updated = [...values.content];
    updated[sIndex].list = updated[sIndex].list.filter((_, i) => i !== iIndex);
    setValues((p) => ({ ...p, content: updated }));
  };

  const addContent = () => {
    if (values.content.length >= 3) return;
    setValues((p) => ({
      ...p,
      content: [...p.content, { heading: '', list: [''] }],
    }));
  };

  const removeContent = (index) => {
    setValues((p) => ({
      ...p,
      content: p.content.filter((_, i) => i !== index),
    }));
  };

  // Submit (UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedRecipe?._id) {
      toast.error('Recipe not found');
      return;
    }

    const cleanedContent = values.content
      .map((section) => ({
        heading: section.heading.trim(),
        list: section.list.map((p) => p.trim()).filter(Boolean),
      }))
      .filter((s) => s.heading && s.list.length > 0);

    if (!values.name.trim() || cleanedContent.length === 0) {
      toast.error('Name and content are required');
      return;
    }

    const formData = new FormData();
    formData.append('name', values.name.trim());
    formData.append('description', values.description.trim());
    formData.append('author', values.author);
    formData.append('category', values.category);
    // formData.append('isActive', String(values.isActive));

    formData.append('content', JSON.stringify(cleanedContent));

    if (image) formData.append('image', image);
    if (bgImage) formData.append('bgImage', bgImage);

    try {
      setLoading(true);

      const res = await axios.put(
        `${backendUrl}/api/receipe/update/${selectedRecipe._id}`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      toast.success(res.data.message || 'Recipe updated successfully');

      fetchRecipeList?.();
      fetchRecipeDetails?.(selectedRecipe._id);
      window.history.back();
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (!selectedRecipe) return null;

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

        <Grid size={{ xs: 12, sm: 3 }}>
          <CustomFormLabel>Description</CustomFormLabel>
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
            {RECIPE_CATEGORIES.map((cat) => (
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
                      <Button color="error" onClick={() => removeListItem(index, i)}>
                        Remove
                      </Button>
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

export default RecipeUpdateForm;
