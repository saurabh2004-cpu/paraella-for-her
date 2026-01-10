import React from 'react';
import { Grid } from '@mui/material';

// components
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';
import PageContainer from 'src/components/container/PageContainer';
import ParentCard from 'src/components/shared/ParentCard';
import RecipeUpdateForm from './RecipeUpdateForm';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Update Recipe Form',
  },
];

const RecipeUpdate = () => {
  return (
    <PageContainer title="Update Recipe Form" description="this is Add Recipe Form page">
      {/* breadcrumb */}
      <Breadcrumb title="Update Recipe Form" items={BCrumb} />
      {/* end breadcrumb */}
      <Grid container spacing={3}>
        <Grid size={12}>
          <ParentCard title="Update Blog Details">
            <RecipeUpdateForm />
          </ParentCard>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default RecipeUpdate;
