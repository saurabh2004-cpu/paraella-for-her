// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext } from 'react';
import { List } from '@mui/material';
import Scrollbar from 'src/components/custom-scroll/Scrollbar';
import { MyContext } from '../../../context/MyContext';
import PodcastListItem from './PodcastListItem';

const PodcastList = ({ showrightSidebar }) => {
  const { filteredPodcastList, selectPodcast, selectedPodcast } = useContext(MyContext);

  const handlePodcastClick = (podcast) => {
    selectPodcast(podcast);
    showrightSidebar();
  };

  return (
    <List>
      <Scrollbar sx={{ height: { lg: 'calc(100vh - 100px)', md: '100vh' }, maxHeight: '800px' }}>
        {filteredPodcastList.map((item, index) => (
          <PodcastListItem
            key={index}
            active={item._id === selectedPodcast?._id}
            {...item}
            onPodcastClick={() => handlePodcastClick(item)}
          />
        ))}
      </Scrollbar>
    </List>
  );
};

export default PodcastList;
