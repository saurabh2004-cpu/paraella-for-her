import React from 'react';
import { Grid } from '@mui/material';

// components
import Breadcrumb from 'src/layouts/full/shared/breadcrumb/Breadcrumb';
import PageContainer from 'src/components/container/PageContainer';
import ParentCard from 'src/components/shared/ParentCard';
import ServiceCreateForm from './ServiceCreateForm';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Add Service Form',
  },
];

const ServiceCreate = () => {
  return (
    <PageContainer title="Add Service Form" description="this is Add Service Form page">
      {/* breadcrumb */}
      <Breadcrumb title="Add Service Form" items={BCrumb} />
      {/* end breadcrumb */}
      <Grid container spacing={3}>
        <Grid size={12}>
          <ParentCard title="Add Service Details">
            <ServiceCreateForm />
          </ParentCard>
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default ServiceCreate;
