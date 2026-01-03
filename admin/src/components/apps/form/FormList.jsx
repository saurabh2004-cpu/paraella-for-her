// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext } from 'react';
import { List } from '@mui/material';
import Scrollbar from 'src/components/custom-scroll/Scrollbar';
import { MyContext } from '../../../context/MyContext';
import FormListItem from './FormListItem';

const FormList = ({ showrightSidebar }) => {
  const { filteredFormList, selectForm, selectedForm } = useContext(MyContext);

  const handleFormClick = (form) => {
    selectForm(form);
    showrightSidebar();
  };

  return (
    <List>
      <Scrollbar sx={{ height: { lg: 'calc(100vh - 100px)', md: '100vh' }, maxHeight: '800px' }}>
        {filteredFormList.map((item, index) => (
          <FormListItem
            key={index}
            active={item._id === selectedForm?._id}
            {...item}
            onFormClick={() => handleFormClick(item)}
          />
        ))}
      </Scrollbar>
    </List>
  );
};

export default FormList;
