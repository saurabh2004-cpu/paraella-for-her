import React, { useMemo } from 'react';
import Chart from 'react-apexcharts';
import { useTheme } from '@mui/material/styles';
import { Stack, Typography, Avatar } from '@mui/material';
import { IconArrowUpRight, IconArrowDownRight } from '@tabler/icons-react';

import DashboardCard from '../shared/DashboardCard';

const FormEnquiries = ({ forms = [] }) => {
  const theme = useTheme();

  const primary = theme.palette.primary.main;
  const primaryLight = theme.palette.primary.light;
  const successLight = theme.palette.success.light;
  const errorLight = theme.palette.error.light;

  // Group forms by month (YYYY-MM)
  const groupFormsByMonth = (forms) => {
    const map = {};
    forms.forEach((form) => {
      const d = new Date(form.createdAt);
      const key = `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}`;
      map[key] = (map[key] || 0) + 1;
    });
    return map;
  };

  // Generate last 6 months data for chart
  const { labels, data, growth } = useMemo(() => {
    if (!forms || forms.length === 0) return { labels: [], data: [], growth: 0 };

    const grouped = groupFormsByMonth(forms);

    const resultLabels = [];
    const resultData = [];
    const now = new Date();

    // last 6 months including current
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}`;
      const monthName = d.toLocaleString('default', { month: 'short' }); // Jan, Feb
      resultLabels.push(monthName);
      resultData.push(grouped[key] || 0);
    }

    // Calculate month-over-month growth (last month vs previous month)
    const last = resultData[resultData.length - 1];
    const prev = resultData[resultData.length - 2] || 0;
    const growthValue = prev === 0 ? last * 100 : Math.round(((last - prev) / prev) * 100);

    return { labels: resultLabels, data: resultData, growth: growthValue };
  }, [forms]);

  // Chart options
  const options = {
    chart: {
      type: 'area',
      fontFamily: "'Plus Jakarta Sans', sans-serif;",
      foreColor: '#adb0bb',
      toolbar: { show: false },
      height: 80,
      sparkline: { enabled: true },
    },
    stroke: { curve: 'smooth', width: 2 },
    fill: { colors: [primaryLight], type: 'solid', opacity: 0.15 },
    markers: { size: 0 },
    tooltip: {
      theme: theme.palette.mode === 'dark' ? 'dark' : 'light',
      x: { show: true },
    },
    xaxis: { categories: labels },
  };

  const series = [{ name: 'Enquiries', data }];

  return (
    <DashboardCard footer={<Chart options={options} series={series} type="area" height="80px" />}>
      <>
        {/* <Typography variant="subtitle2" color="text.secondary"> */}
        <Typography variant="h6" fontWeight={600}>
          Monthly Form Enquiries
        </Typography>

        {/* <Typography variant="h4">{`Total: ${forms.length}`}</Typography> */}
        <Typography
          variant="subtitle2"
          color="text.secondary"
        >{`Total: ${forms.length}`}</Typography>

        <Stack direction="row" spacing={1} mt={1} alignItems="center">
          <Avatar
            sx={{
              bgcolor: growth >= 0 ? successLight : errorLight,
              width: 24,
              height: 24,
            }}
          >
            {growth >= 0 ? (
              <IconArrowUpRight width={18} color={theme.palette.success.main} />
            ) : (
              <IconArrowDownRight width={18} color={theme.palette.error.main} />
            )}
          </Avatar>

          <Typography variant="subtitle2" fontWeight={600}>
            {growth >= 0 ? '+' : ''}
            {growth}%
          </Typography>
        </Stack>
      </>
    </DashboardCard>
  );
};

export default FormEnquiries;
