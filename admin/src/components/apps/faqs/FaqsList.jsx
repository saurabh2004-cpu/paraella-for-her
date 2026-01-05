// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext } from 'react';
import { List } from '@mui/material';
import Scrollbar from 'src/components/custom-scroll/Scrollbar';
import { MyContext } from '../../../context/MyContext';
import FaqsListItem from './FaqsListItem';

const FaqsList = ({ showrightSidebar }) => {
  const { filteredAllServiceList, selectAllService3, selectedAllService3 } = useContext(MyContext);

  const handleServiceClick = (service) => {
    selectAllService3(service);
    showrightSidebar();
  };

  return (
    <List>
      <Scrollbar sx={{ height: { lg: 'calc(100vh - 100px)', md: '100vh' }, maxHeight: '800px' }}>
        {filteredAllServiceList.map((item, index) => (
          <FaqsListItem
            key={index}
            active={item._id === selectedAllService3?._id}
            {...item}
            onServiceClick={() => handleServiceClick(item)}
          />
        ))}
      </Scrollbar>
    </List>
  );
};

export default FaqsList;
