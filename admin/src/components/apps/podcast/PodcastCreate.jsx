import React from 'react';
import { Grid } from '@mui/material';

// components
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';
import PageContainer from 'src/components/container/PageContainer';
import ParentCard from 'src/components/shared/ParentCard';
import PodcastCreateForm from './PodcastCreateForm';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Add Podcast Form',
  },
];

const PodcastCreate = () => {
  return (
    <PageContainer title="Add Podcast Form" description="this is Add Podcast Form page">
      {/* breadcrumb */}
      <Breadcrumb title="Add Podcast Form" items={BCrumb} />
      {/* end breadcrumb */}
      <Grid container spacing={3}>
        <Grid size={12}>
          <ParentCard title="Add Podcast Details">
            <PodcastCreateForm />
          </ParentCard>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default PodcastCreate;
