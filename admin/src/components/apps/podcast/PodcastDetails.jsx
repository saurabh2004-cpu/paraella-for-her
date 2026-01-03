// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext, useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Avatar,
  Divider,
  IconButton,
  Stack,
  Grid,
  Tooltip,
  useTheme,
} from '@mui/material';

import BlankCard from '../../shared/BlankCard';
import { IconPencil, IconTrash, IconDeviceFloppy, IconX } from '@tabler/icons-react';
import emailIcon from 'src/assets/images/breadcrumb/emailSv.png';
import { MyContext } from '../../../context/MyContext';
import PodcastUpdate from './PodcastUpdate';

const PodcastDetails = () => {
  const theme = useTheme();
  const [isEditMode, setIsEditMode] = useState(false);

  const { selectedPodcast, fetchPodcastList, fetchPodcastDetails, podcastDetails, deletePodcast } =
    useContext(MyContext);

  const warningColor = theme.palette.warning.main;

  const handleEditClick = () => {
    setIsEditMode(!isEditMode);
  };

  const handleDelete = () => {
    if (!selectedPodcast?._id) return;
    const confirm = window.confirm(`Are you sure you want to delete "${selectedPodcast.name}"?`);
    if (confirm) {
      deletePodcast(selectedPodcast._id);
    }
  };

  return (
    <>
      {/* Service Detail Part */}
      {selectedPodcast && podcastDetails && !selectedPodcast.deleted ? (
        <>
          {/* Header Part */}
          <Box p={3} py={2} display={'flex'} alignItems="center">
            <Typography variant="h5">Podcast Details</Typography>
            <Stack gap={0} direction="row" ml={'auto'}>
              <Tooltip title={!isEditMode ? 'Edit' : 'Cancel'}>
                <IconButton onClick={handleEditClick}>
                  {!isEditMode ? (
                    <IconPencil size="18" stroke={1.3} />
                  ) : (
                    // <IconDeviceFloppy size="18" stroke={1.3} />
                    <IconX size="18" stroke={1.3} />
                  )}
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete">
                <IconButton onClick={handleDelete}>
                  <IconTrash size="18" stroke={1.3} />
                </IconButton>
              </Tooltip>
            </Stack>
          </Box>
          <Divider />
          {/* Service Table Part */}
          <Box sx={{ overflow: 'auto' }}>
            {!isEditMode ? (
              <Box>
                <Box p={3}>
                  <Box
                    sx={{
                      width: '100%',
                      aspectRatio: '16 / 9',
                      borderRadius: 2,
                      overflow: 'hidden',
                      position: 'relative',
                      bgcolor: 'black',
                    }}
                  >
                    <iframe
                      src={podcastDetails.source}
                      title={podcastDetails.name}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      style={{
                        width: '100%',
                        height: '100%',
                        border: 0,
                      }}
                    />
                  </Box>

                  <Box display="flex" alignItems="center">
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="h6" mb={1}>
                        {podcastDetails.name}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                <Divider />
                <Box p={3} gap={1} display="flex">
                  <Button
                    color="primary"
                    variant="contained"
                    size="small"
                    onClick={handleEditClick}
                  >
                    Edit
                  </Button>
                  <Button color="error" variant="contained" size="small" onClick={handleDelete}>
                    Delete
                  </Button>
                </Box>
              </Box>
            ) : (
              <PodcastUpdate
                isEditMode={isEditMode}
                setIsEditMode={setIsEditMode}
                fetchPodcastList={fetchPodcastList}
                fetchPodcastDetails={fetchPodcastDetails}
              />
            )}
          </Box>
        </>
      ) : (
        <Box p={3} height="50vh" display={'flex'} justifyContent="center" alignItems={'center'}>
          {/* If no Service  */}
          <Box>
            <Typography variant="h4">Please Select a Podcast</Typography>
            <br />
            <img src={emailIcon} alt={emailIcon} width={'250px'} />
          </Box>
        </Box>
      )}
    </>
  );
};

export default PodcastDetails;
