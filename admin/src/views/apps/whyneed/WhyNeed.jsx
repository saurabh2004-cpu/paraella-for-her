// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext, useEffect, useState } from 'react';
import { Button, Box, Drawer, useMediaQuery } from '@mui/material';

import PageContainer from '../../../components/container/PageContainer';
import Breadcrumb from '../../../layouts/full/shared/breadcrumb/Breadcrumb';
import AppCard from '../../../components/shared/AppCard';

import WhyNeedAdd from '../../../components/apps/whyneed/WhyNeedAdd';
import WhyNeedSearch from '../../../components/apps/whyneed/WhyNeedSearch';
import WhyNeedList from '../../../components/apps/whyneed/WhyNeedList';
import WhyNeedDetails from '../../../components/apps/whyneed/WhyNeedDetails';

const drawerWidth = 240;
const secdrawerWidth = 320;

const WhyNeed = () => {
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
      title: 'Why Needed Points',
    },
  ];

  return (
    <PageContainer
      title="Service - Why Need"
      description="this is service's why needed points page"
    >
      <Breadcrumb title="Service - Why Need App" items={BCrumb} />
      <AppCard>
        {/* Left Part */}
        <Box
          sx={{
            minWidth: secdrawerWidth,
            width: { xs: '100%', md: secdrawerWidth, lg: secdrawerWidth },
            flexShrink: 0,
          }}
        >
          <WhyNeedAdd />
          <WhyNeedSearch onClick={() => setLeftSidebarOpen(true)} />
          <WhyNeedList showrightSidebar={() => setRightSidebarOpen(true)} />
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
          <WhyNeedDetails />
        </Drawer>
      </AppCard>
    </PageContainer>
  );
};

export default WhyNeed;
