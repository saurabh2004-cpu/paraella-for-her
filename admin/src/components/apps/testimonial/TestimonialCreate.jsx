import React from 'react';
import { Grid } from '@mui/material';

// components
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';
import PageContainer from 'src/components/container/PageContainer';
import ParentCard from 'src/components/shared/ParentCard';
import TestimonialCreateForm from './TestimonialCreateForm';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Add Testimonial Form',
  },
];

const TestimonialCreate = () => {
  return (
    <PageContainer title="Add Testimonial Form" description="this is Add Testimonial Form page">
      {/* breadcrumb */}
      <Breadcrumb title="Add Testimonial Form" items={BCrumb} />
      {/* end breadcrumb */}
      <Grid container spacing={3}>
        <Grid size={12}>
          <ParentCard title="Add Testimonial Details">
            <TestimonialCreateForm />
          </ParentCard>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default TestimonialCreate;
