// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext } from 'react';
import { List } from '@mui/material';
import Scrollbar from 'src/components/custom-scroll/Scrollbar';
import { MyContext } from '../../../context/MyContext';
import ServiceListItem from './ServiceListItem';

const ServiceList = ({ showrightSidebar }) => {
  const { filteredServiceList, selectService, selectedService } = useContext(MyContext);

  const handleServiceClick = (service) => {
    selectService(service);
    showrightSidebar();
  };

  return (
    <List>
      <Scrollbar sx={{ height: { lg: 'calc(100vh - 100px)', md: '100vh' }, maxHeight: '800px' }}>
        {filteredServiceList.map((item, index) => (
          <ServiceListItem
            key={index}
            active={item._id === selectedService?._id}
            {...item}
            onServiceClick={() => handleServiceClick(item)}
          />
        ))}
      </Scrollbar>
    </List>
  );
};

export default ServiceList;
