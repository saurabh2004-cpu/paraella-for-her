import React from 'react';
import { Grid } from '@mui/material';

// components
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';
import PageContainer from 'src/components/container/PageContainer';
import ParentCard from 'src/components/shared/ParentCard';
import RecipeCreateForm from './RecipeCreateForm';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Add Recipe Form',
  },
];

const RecipeCreate = () => {
  return (
    <PageContainer title="Add Recipe Form" description="this is Add Recipe Form page">
      {/* breadcrumb */}
      <Breadcrumb title="Add Recipe Form" items={BCrumb} />
      {/* end breadcrumb */}
      <Grid container spacing={3}>
        <Grid size={12}>
          <ParentCard title="Add Recipe Details">
            <RecipeCreateForm />
          </ParentCard>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default RecipeCreate;
