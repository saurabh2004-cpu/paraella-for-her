// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext } from 'react';
import { List } from '@mui/material';
import Scrollbar from 'src/components/custom-scroll/Scrollbar';
import { MyContext } from '../../../context/MyContext';
import WhyNeedListItem from './WhyNeedListItem';

const WhyNeedList = ({ showrightSidebar }) => {
  // const { filteredServiceList, selectService, selectedService } = useContext(MyContext);
  const { filteredAllServiceList, selectAllService, selectedAllService, fetchWhyNeeded } =
    useContext(MyContext);

  const handleServiceClick = (service) => {
    selectAllService(service);
    // fetchWhyNeeded(service._id);
    showrightSidebar();
  };

  return (
    <List>
      <Scrollbar sx={{ height: { lg: 'calc(100vh - 100px)', md: '100vh' }, maxHeight: '800px' }}>
        {filteredAllServiceList.map((item, index) => (
          <WhyNeedListItem
            key={index}
            active={item._id === selectedAllService?._id}
            {...item}
            onServiceClick={() => handleServiceClick(item)}
          />
        ))}
      </Scrollbar>
    </List>
  );
};

export default WhyNeedList;
