import React, { useContext, useEffect, useMemo } from 'react';
import { Box } from '@mui/material';
import { Grid } from '@mui/material';

import Welcome from 'src/layouts/full/shared/welcome/Welcome';
import { MyContext } from '../../context/MyContext';
import { IconBoxMultiple, IconPackage, IconMessage2, IconAperture } from '@tabler/icons-react';
import TopCards from '../../components/dashboards/TopCards';
import RecentActivity from '../../components/dashboards/RecentActivity';
import Testimonial from '../../components/dashboards/Testimonial';
import FormEnquiries from '../../components/dashboards/FormEnquiries';

const Modern = () => {
  const {
    fetchAllService,
    allserviceList,
    fetchServiceList,
    serviceList,
    fetchSubServiceList,
    subserviceList,
    fetchPodcastList,
    podcastList,
    fetchTestimonialList,
    testimonialList,
    fetchFormList,
    formList,
    fetchBlogsList,
    fetchRecipeList,
  } = useContext(MyContext);

  useEffect(() => {
    fetchAllService();
    fetchServiceList();
    fetchSubServiceList();
    fetchPodcastList();
    fetchTestimonialList();
    fetchFormList();
    fetchBlogsList();
    fetchRecipeList();
  }, []);

  const topCartData = [
    {
      name: 'All Services',
      icon: IconAperture,
      list: allserviceList,
      bgcolor: 'primary',
    },
    {
      name: 'Services',
      icon: IconPackage,
      list: serviceList,
      bgcolor: 'secondary',
    },
    {
      name: 'Subservices',
      icon: IconBoxMultiple,
      list: subserviceList,
      bgcolor: 'primary',
    },
    {
      name: 'Podcast',
      icon: IconMessage2,
      list: podcastList,
      bgcolor: 'secondary',
    },
  ];

  const { labels, data, growth } = useMemo(() => {
    if (!formList || formList.length === 0) return { labels: [], data: [], growth: 0 };

    // Group by month
    const grouped = {}; // { '2025-12': 2, '2025-11': 3, ... }
    formList.forEach((f) => {
      const d = new Date(f.createdAt);
      const key = `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}`; // YYYY-MM
      grouped[key] = (grouped[key] || 0) + 1;
    });

    // Get last 6 months (including current)
    const resultLabels = [];
    const resultData = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}`;
      const monthName = d.toLocaleString('default', { month: 'short' }); // Jan, Feb
      resultLabels.push(monthName);
      resultData.push(grouped[key] || 0);
    }

    // Calculate growth: this month vs previous month
    const last = resultData[resultData.length - 1];
    const prev = resultData[resultData.length - 2] || 0;
    const growthValue = prev === 0 ? last * 100 : Math.round(((last - prev) / prev) * 100);

    return { labels: resultLabels, data: resultData, growth: growthValue };
  }, [formList]);

  // Combine all data into one list for operations
  const combinedItems = [
    ...allserviceList.map((s) => ({ ...s, category: 'Service' })),
    ...podcastList.map((p) => ({ ...p, category: 'Podcast' })),
    ...testimonialList.map((t) => ({ ...t, category: 'Testimonial' })),
    ...formList.map((f) => ({ ...f, category: 'Form' })),
  ];

  // Generate operations (create + update if updatedAt > createdAt)
  const operations = combinedItems
    .map((item) => {
      const ops = [
        {
          name: item.name || item.title || item.email || 'Unnamed',
          type: 'Create',
          date: item.createdAt,
          category: item.category,
        },
      ];

      if (item.updatedAt && new Date(item.updatedAt) > new Date(item.createdAt)) {
        ops.push({
          name: item.name || item.title || item.email || 'Unnamed',
          type: 'Update',
          date: item.updatedAt,
          category: item.category,
        });
      }

      return ops;
    })
    .flat();

  // // Group operations by month
  // const groupedByMonth = {};
  // operations.forEach((op) => {
  //   const d = new Date(op.date);
  //   const key = `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}`;
  //   if (!groupedByMonth[key]) groupedByMonth[key] = [];
  //   groupedByMonth[key].push(op);
  // });

  // // Last 6 months
  // const now = new Date();
  // const last6MonthsOps = [];
  // for (let i = 5; i >= 0; i--) {
  //   const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
  //   const key = `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}`;
  //   last6MonthsOps.push({
  //     month: d.toLocaleString('default', { month: 'short', year: 'numeric' }),
  //     key,
  //     operations: groupedByMonth[key] || [],
  //   });
  // }

  return (
    <Box>
      <Grid container spacing={3}>
        {/* column */}
        <Grid size={12}>
          <TopCards topCartData={topCartData} />
        </Grid>

        {/* column */}
        <Grid size={12}>
          <RecentActivity allData={operations} />
        </Grid>

        {/* column */}
        <Grid size={12} container spacing={3} alignItems="stretch">
          <Grid size={{ xs: 12, sm: 12, md: 6 }} display="flex">
            <Box flex={1} display="flex">
              <Testimonial testimonialData={testimonialList} />
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 12, md: 6 }} display="flex">
            <Box flex={1} display="flex">
              <FormEnquiries forms={formList} />
            </Box>
          </Grid>
        </Grid>
      </Grid>
      <Welcome />
    </Box>
  );
};

export default Modern;
