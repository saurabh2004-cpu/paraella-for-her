import React from 'react';
import { Grid } from '@mui/material';

// components
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';
import PageContainer from 'src/components/container/PageContainer';
import ParentCard from 'src/components/shared/ParentCard';
import SubServiceCreateForm from './SubServiceCreateForm';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Add Subservice Form',
  },
];

const SubServiceCreate = () => {
  return (
    <PageContainer title="Add Subservice Form" description="this is Add Subservice Form page">
      {/* breadcrumb */}
      <Breadcrumb title="Add Subservice Form" items={BCrumb} />
      {/* end breadcrumb */}
      <Grid container spacing={3}>
        <Grid size={12}>
          <ParentCard title="Add Subservice Details">
            <SubServiceCreateForm />
          </ParentCard>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default SubServiceCreate;
