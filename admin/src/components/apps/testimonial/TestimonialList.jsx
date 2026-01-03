// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext } from 'react';
import { List } from '@mui/material';
import Scrollbar from 'src/components/custom-scroll/Scrollbar';
import { MyContext } from '../../../context/MyContext';
import TestimonialListItem from './TestimonialListItem';

const TestimonialList = ({ showrightSidebar }) => {
  const { filteredTestimonialList, selectTestimonial, selectedTestimonial } = useContext(MyContext);

  const handleTestimonialClick = (testimonial) => {
    selectTestimonial(testimonial);
    showrightSidebar();
  };

  return (
    <List>
      <Scrollbar sx={{ height: { lg: 'calc(100vh - 100px)', md: '100vh' }, maxHeight: '800px' }}>
        {filteredTestimonialList.map((item, index) => (
          <TestimonialListItem
            key={index}
            active={item._id === selectedTestimonial?._id}
            {...item}
            onTestimonialClick={() => handleTestimonialClick(item)}
          />
        ))}
      </Scrollbar>
    </List>
  );
};

export default TestimonialList;
