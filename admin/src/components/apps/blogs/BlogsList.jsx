// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext } from 'react';
import { List } from '@mui/material';
import Scrollbar from 'src/components/custom-scroll/Scrollbar';
import { MyContext } from '../../../context/MyContext';
import BlogsListItem from './BlogsListItem';

const BlogsList = ({ showrightSidebar }) => {
  const { filteredBlogsList, selectBlogs, selectedBlogs } = useContext(MyContext);

  const handleBlogsClick = (blog) => {
    selectBlogs(blog);
    showrightSidebar();
  };

  return (
    <List>
      <Scrollbar sx={{ height: { lg: 'calc(100vh - 100px)', md: '100vh' }, maxHeight: '800px' }}>
        {filteredBlogsList.map((item, index) => (
          <BlogsListItem
            key={index}
            active={item._id === selectedBlogs?._id}
            {...item}
            onBlogsClick={() => handleBlogsClick(item)}
          />
        ))}
      </Scrollbar>
    </List>
  );
};

export default BlogsList;
