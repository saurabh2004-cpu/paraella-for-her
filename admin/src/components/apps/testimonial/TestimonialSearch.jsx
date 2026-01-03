// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext, useEffect, useState } from 'react';
import { Box, Fab, TextField, InputAdornment } from '@mui/material';
import { IconMenu2, IconSearch } from '@tabler/icons-react';
import { MyContext } from '../../../context/MyContext';

const useDebounce = (value, delay = 300) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};

const TestimonialSearch = ({ onClick }) => {
  const [search, setSearch] = useState('');
  const { testimonialList, setFilteredTestimonialList } = useContext(MyContext);
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    if (!debouncedSearch.trim()) {
      setFilteredTestimonialList(testimonialList);
      return;
    }

    const filtered = testimonialList.filter((testimonial) =>
      testimonial.name.toLowerCase().includes(debouncedSearch.toLowerCase()),
    );

    setFilteredTestimonialList(filtered);
  }, [debouncedSearch, testimonialList, setFilteredTestimonialList]);

  return (
    <Box display="flex" sx={{ p: 2 }}>
      <Fab
        onClick={onClick}
        color="primary"
        size="small"
        sx={{ mr: 1, flexShrink: '0', display: { xs: 'block', lineHeight: '10px', lg: 'none' } }}
      >
        <IconMenu2 width="16" />
      </Fab>
      <TextField
        id="outlined-basic"
        fullWidth
        size="small"
        placeholder="Search Contacts"
        variant="outlined"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconSearch size={'16'} />
              </InputAdornment>
            ),
          },
        }}
      />
    </Box>
  );
};

export default TestimonialSearch;
