import React from 'react';
import { Grid } from '@mui/material';

// components
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';
import PageContainer from 'src/components/container/PageContainer';
import ParentCard from 'src/components/shared/ParentCard';
import BlogsUpdateForm from './BlogsUpdateForm';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Update Blog Form',
  },
];

const TestimonialUpdate = () => {
  return (
    <PageContainer title="Update Blog Form" description="this is Add Blog Form page">
      {/* breadcrumb */}
      <Breadcrumb title="Update Blog Form" items={BCrumb} />
      {/* end breadcrumb */}
      <Grid container spacing={3}>
        <Grid size={12}>
          <ParentCard title="Update Blog Details">
            <BlogsUpdateForm />
          </ParentCard>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default TestimonialUpdate;
