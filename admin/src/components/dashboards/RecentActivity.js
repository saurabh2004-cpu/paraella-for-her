import React, { useMemo } from 'react';
import DashboardCard from '../shared/DashboardCard';
import { Typography, Box, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';

// Helper: check if date is today
const isToday = (date) => {
  const d = new Date(date);
  const t = new Date();

  return (
    d.getDate() === t.getDate() &&
    d.getMonth() === t.getMonth() &&
    d.getFullYear() === t.getFullYear()
  );
};

const RecentActivity = ({ allData = [] }) => {
  const todaysActivities = useMemo(() => allData.filter((item) => isToday(item.date)), [allData]);

  return (
    <DashboardCard title="Today's Activity" subtitle="Created & Updated Today">
      <Box
        sx={{
          maxHeight: 300,
          overflowY: 'auto',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        {todaysActivities.length === 0 ? (
          <Typography variant="body2" sx={{ p: 2 }}>
            No activity today
          </Typography>
        ) : (
          <Table stickyHeader size="small">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Operation</TableCell>
                <TableCell>Time</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {todaysActivities
                .sort((a, b) => new Date(b.date) - new Date(a.date)) // latest first
                .map((op, idx) => (
                  <TableRow key={`${op.name}-${idx}`}>
                    <TableCell>{op.name}</TableCell>
                    <TableCell>{op.category}</TableCell>
                    <TableCell>{op.type}</TableCell>
                    <TableCell>
                      {new Date(op.date).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        )}
      </Box>
    </DashboardCard>
  );
};

export default RecentActivity;

// import React, { useState, useMemo } from 'react';
// import DashboardCard from '../shared/DashboardCard';
// import CustomSelect from '../forms/theme-elements/CustomSelect';
// import {
//   MenuItem,
//   Typography,
//   Box,
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableRow,
//   TableContainer,
// } from '@mui/material';

// const RecentActivity = ({ allData = [] }) => {
//   const [month, setMonth] = useState('all');

//   const handleChange = (event) => setMonth(event.target.value);

//   // Group operations by month
//   const groupedByMonth = useMemo(() => {
//     const map = {};
//     allData.forEach((item) => {
//       const d = new Date(item.date);
//       const key = `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}`;
//       if (!map[key]) map[key] = [];
//       map[key].push(item);
//     });
//     return map;
//   }, [allData]);

//   // Last 6 months
//   const last6MonthsOps = useMemo(() => {
//     const now = new Date();
//     return Array.from({ length: 6 }, (_, i) => {
//       const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
//       const key = `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}`;
//       return {
//         month: d.toLocaleString('default', { month: 'short', year: 'numeric' }),
//         key,
//         operations: groupedByMonth[key] || [],
//       };
//     });
//   }, [groupedByMonth]);

//   // Filtered operations by selected month
//   const filteredOps = useMemo(() => {
//     if (month === 'all') return last6MonthsOps.flatMap((m) => m.operations);
//     const selected = last6MonthsOps.find((m) => m.key === month);
//     return selected ? selected.operations : [];
//   }, [month, last6MonthsOps]);

//   return (
//     <DashboardCard
//       title="Recent Activity"
//       subtitle="All Entities"
//       action={
//         <CustomSelect size="small" value={month} onChange={handleChange}>
//           <MenuItem value="all">All Months</MenuItem>
//           {last6MonthsOps.map((m) => (
//             <MenuItem key={m.key} value={m.key}>
//               {m.month}
//             </MenuItem>
//           ))}
//         </CustomSelect>
//       }
//     >
//       <Box
//         sx={{
//           maxHeight: 300,
//           overflowY: 'auto',
//           scrollbarWidth: 'none',
//           msOverflowStyle: 'none',
//           '&::-webkit-scrollbar': {
//             display: 'none',
//           },
//         }}
//       >
//         <Table stickyHeader>
//           <TableHead>
//             <TableRow>
//               <TableCell>Name</TableCell>
//               <TableCell>Category</TableCell>
//               <TableCell>Operation</TableCell>
//               <TableCell>Month</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {filteredOps.map((op, idx) => (
//               <TableRow key={`${op.name}-${op.date}-${idx}`}>
//                 <TableCell>{op.name}</TableCell>
//                 <TableCell>{op.category}</TableCell>
//                 <TableCell>{op.type}</TableCell>
//                 <TableCell>
//                   {new Date(op.date).toLocaleString('default', {
//                     month: 'short',
//                     year: 'numeric',
//                   })}
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </Box>
//     </DashboardCard>
//   );
// };

// export default RecentActivity;
