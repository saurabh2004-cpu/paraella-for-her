// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext, useEffect, useState } from 'react';
import { Button, Box, Drawer, useMediaQuery } from '@mui/material';

import PageContainer from '../../../components/container/PageContainer';
import Breadcrumb from '../../../layouts/full/shared/breadcrumb/Breadcrumb';
import AppCard from '../../../components/shared/AppCard';

import RecipeAdd from '../../../components/apps/recipe/RecipeAdd';
import RecipeSearch from '../../../components/apps/recipe/RecipeSearch';
import RecipeList from '../../../components/apps/recipe/RecipeList';
import RecipeDetails from '../../../components/apps/recipe/RecipeDetails';

const drawerWidth = 240;
const secdrawerWidth = 320;

const Recipe = () => {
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
      title: 'Recipe',
    },
  ];

  return (
    <PageContainer title="Recipe" description="this is recipe page">
      <Breadcrumb title="Recipe App" items={BCrumb} />
      <AppCard>
        {/* Left Part */}
        <Box
          sx={{
            minWidth: secdrawerWidth,
            width: { xs: '100%', md: secdrawerWidth, lg: secdrawerWidth },
            flexShrink: 0,
          }}
        >
          <RecipeAdd />
          <RecipeSearch onClick={() => setLeftSidebarOpen(true)} />
          <RecipeList showrightSidebar={() => setRightSidebarOpen(true)} />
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
          <RecipeDetails />
        </Drawer>
      </AppCard>
    </PageContainer>
  );
};

export default Recipe;
