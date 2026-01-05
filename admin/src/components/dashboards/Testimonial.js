import React from 'react';
import { Stack, Typography, Avatar, Box, AvatarGroup } from '@mui/material';

import DashboardCard from '../shared/DashboardCard';
import ProfileImg from '../../assets/images/profile/user-1.jpg';

const getAvatarSrc = (item) =>
  item?.image?.url && item.image.url.trim() !== '' ? item.image.url : ProfileImg;

const Testimonial = ({ testimonialData = [] }) => {
  const firstTestimonial = testimonialData[0];

  return (
    <DashboardCard>
      {!firstTestimonial ? (
        <Typography variant="subtitle2" color="text.secondary">
          No testimonials available
        </Typography>
      ) : (
        <>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar
              src={getAvatarSrc(firstTestimonial)}
              alt={firstTestimonial.name}
              sx={{ borderRadius: 2, width: 70, height: 70 }}
            />

            <Box>
              <Typography variant="h6" fontWeight={600}>
                “{firstTestimonial.content?.slice(0, 45)}
                {firstTestimonial.content?.length > 45 ? '...' : ''}”
              </Typography>

              <Typography variant="subtitle2" color="text.secondary">
                — {firstTestimonial.name}
              </Typography>

              <Typography variant="caption" color="text.secondary">
                {new Date(firstTestimonial.createdAt).toLocaleDateString()}
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" justifyContent="space-between" mt={4}>
            <AvatarGroup max={3}>
              {testimonialData?.slice(0, 3).map((item, index) => (
                <Avatar key={index} alt={item.name} src={getAvatarSrc(item)} />
              ))}
            </AvatarGroup>
          </Stack>
        </>
      )}
    </DashboardCard>
  );
};

export default Testimonial;
