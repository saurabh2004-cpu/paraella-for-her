// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext, useEffect, useState } from 'react';
import { Button, Box, Drawer, useMediaQuery } from '@mui/material';

import PageContainer from '../../../components/container/PageContainer';
import Breadcrumb from '../../../layouts/full/shared/breadcrumb/Breadcrumb';
import AppCard from '../../../components/shared/AppCard';

// import PodcastAdd from '../../../components/apps/podcast/PodcastAdd';
// import PodcastSearch from '../../../components/apps/podcast/PodcastSearch';
// import PodcastList from '../../../components/apps/podcast/PodcastList';
// import PodcastDetails from '../../../components/apps/podcast/PodcastDetails';
import { MyContext } from '../../../context/MyContext';
import TestimonialAdd from '../../../components/apps/testimonial/TestimonialAdd';
import TestimonialSearch from '../../../components/apps/testimonial/TestimonialSearch';
import TestimonialList from '../../../components/apps/testimonial/TestimonialList';
import TestimonialDetails from '../../../components/apps/testimonial/TestimonialDetails';

const drawerWidth = 240;
const secdrawerWidth = 320;

const Testimonial = () => {
  const { fetchTestimonialList } = useContext(MyContext);

  useEffect(() => {
    fetchTestimonialList();
  }, []);

  const [isLeftSidebarOpen, setLeftSidebarOpen] = useState(false);
  const [isRightSidebarOpen, setRightSidebarOpen] = useState(false);
  const lgUp = useMediaQuery((theme) => theme.breakpoints.up('lg'));
  const mdUp = useMediaQuery((theme) => theme.breakpoints.up('md'));

  const BCrumb = [
    {
      to: '/',
      title: 'Home',
    },
    {
      title: 'Testimonial',
    },
  ];

  return (
    <PageContainer title="Testimonial" description="this is testimonial page">
      <Breadcrumb title="Testimonial app" items={BCrumb} />
      <AppCard>
        {/* Left Part */}
        <Box
          sx={{
            minWidth: secdrawerWidth,
            width: { xs: '100%', md: secdrawerWidth, lg: secdrawerWidth },
            flexShrink: 0,
          }}
        >
          <TestimonialAdd />
          <TestimonialSearch onClick={() => setLeftSidebarOpen(true)} />
          <TestimonialList showrightSidebar={() => setRightSidebarOpen(true)} />
        </Box>

        {/* Right part */}
        <Drawer
          anchor="right"
          open={isRightSidebarOpen}
          onClose={() => setRightSidebarOpen(false)}
          variant={mdUp ? 'permanent' : 'temporary'}
          sx={{
            width: mdUp ? secdrawerWidth : '100%',
            zIndex: lgUp ? 0 : 1,
            flex: mdUp ? 'auto' : '',
            [`& .MuiDrawer-paper`]: { width: '100%', position: 'relative' },
          }}
        >
          {/* back btn Part */}
          {mdUp ? (
            ''
          ) : (
            <Box sx={{ p: 3 }}>
              <Button
                variant="outlined"
                color="primary"
                size="small"
                onClick={() => setRightSidebarOpen(false)}
                sx={{ mb: 3, display: { xs: 'block', md: 'none', lg: 'none' } }}
              >
                Back{' '}
              </Button>
            </Box>
          )}
          <TestimonialDetails />
        </Drawer>
      </AppCard>
    </PageContainer>
  );
};

export default Testimonial;
