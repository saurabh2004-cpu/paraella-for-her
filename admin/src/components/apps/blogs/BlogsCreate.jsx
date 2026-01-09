import React from 'react';
import { Grid } from '@mui/material';

// components
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';
import PageContainer from 'src/components/container/PageContainer';
import ParentCard from 'src/components/shared/ParentCard';
import BlogsCreateForm from './BlogsCreateForm';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Add Blog Form',
  },
];

const BlogsCreate = () => {
  return (
    <PageContainer title="Add Blog Form" description="this is Add Blog Form page">
      {/* breadcrumb */}
      <Breadcrumb title="Add Blog Form" items={BCrumb} />
      {/* end breadcrumb */}
      <Grid container spacing={3}>
        <Grid size={12}>
          <ParentCard title="Add Blog Details">
            <BlogsCreateForm />
          </ParentCard>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default BlogsCreate;
