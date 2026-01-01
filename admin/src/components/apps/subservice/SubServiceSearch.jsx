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

const SubServiceSearch = ({ onClick }) => {
  const [search, setSearch] = useState('');
  const { subserviceList, setFilteredSubServiceList } = useContext(MyContext);
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    if (!debouncedSearch.trim()) {
      setFilteredSubServiceList(subserviceList);
      return;
    }

    const filtered = subserviceList.filter((subservice) =>
      subservice.name.toLowerCase().includes(debouncedSearch.toLowerCase()),
    );

    setFilteredSubServiceList(filtered);
  }, [debouncedSearch, subserviceList, setFilteredSubServiceList]);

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
        // value={searchTerm}
        placeholder="Search Contacts"
        variant="outlined"
        // onChange={handleSearchChange}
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

export default SubServiceSearch;
