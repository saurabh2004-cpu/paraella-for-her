// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext } from 'react';
import { List } from '@mui/material';
import Scrollbar from 'src/components/custom-scroll/Scrollbar';
import { MyContext } from '../../../context/MyContext';
import SubServiceListItem from './SubServiceListItem';

const SubServiceList = ({ showrightSidebar }) => {
  const { filteredSubServiceList, selectSubService, selectedSubService } = useContext(MyContext);

  const handleSUbServiceClick = (service) => {
    selectSubService(service);
    showrightSidebar();
  };

  return (
    <List>
      <Scrollbar sx={{ height: { lg: 'calc(100vh - 100px)', md: '100vh' }, maxHeight: '800px' }}>
        {filteredSubServiceList.map((item, index) => (
          <SubServiceListItem
            key={index}
            active={item._id === selectedSubService?._id}
            {...item}
            onSubServiceClick={() => {
              handleSUbServiceClick(item);
            }}
          />
        ))}
      </Scrollbar>
    </List>
  );
};

export default SubServiceList;
