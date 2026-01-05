import React from 'react';
import { Box, CardContent, Typography } from '@mui/material';
import { Grid } from '@mui/material';

const TopCards = ({ topCartData }) => {
  return (
    <Grid container spacing={3}>
      {topCartData.map((topcard, i) => {
        const Icon = topcard.icon;

        return (
          <Grid
            key={i}
            size={{
              xs: 12,
              sm: 6,
              lg: 3,
            }}
          >
            <Box
              bgcolor={`${topcard.bgcolor}.light`}
              textAlign="center"
              borderRadius={2}
              height="100%"
            >
              <CardContent>
                <Icon
                  size={40}
                  stroke={1.8}
                  style={{ color: `var(--mui-palette-${topcard.bgcolor}-main)` }}
                />

                <Typography
                  color={`${topcard.bgcolor}.main`}
                  mt={1}
                  variant="subtitle1"
                  fontWeight={600}
                >
                  {topcard.name}
                </Typography>

                <Typography color={`${topcard.bgcolor}.main`} variant="h4" fontWeight={600}>
                  {topcard.list?.length || 0}
                </Typography>
              </CardContent>
            </Box>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default TopCards;
