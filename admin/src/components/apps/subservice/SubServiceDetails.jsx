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
import SubServiceUpdate from './SubServiceUpdate';

const SubServiceDetails = () => {
  const theme = useTheme();
  const [isEditMode, setIsEditMode] = useState(false);
  const { selectedSubService, fetchSubServiceList, fetchSubServiceDetails, deleteSubService } =
    useContext(MyContext);

  const warningColor = theme.palette.warning.main;

  const handleEditClick = () => {
    setIsEditMode(!isEditMode);
  };

  const handleDelete = () => {
    if (!selectedSubService?._id) return;
    const confirm = window.confirm(`Are you sure you want to delete "${selectedSubService.name}"?`);
    if (confirm) {
      deleteSubService(selectedSubService._id);
    }
  };

  return (
    <>
      {/* Service Detail Part */}
      {selectedSubService && !selectedSubService.deleted ? (
        <>
          {/* Header Part */}
          <Box p={3} py={2} display={'flex'} alignItems="center">
            <Typography variant="h5">Subservice Details</Typography>
            <Stack gap={0} direction="row" ml={'auto'}>
              <Tooltip title={!isEditMode ? 'Edit' : 'Cancel'}>
                <IconButton onClick={handleEditClick}>
                  {!isEditMode ? (
                    <IconPencil size="18" stroke={1.3} />
                  ) : (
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
                  <Avatar
                    variant="rounded"
                    alt={selectedSubService.bgImage}
                    src={selectedSubService.bgImage.url}
                    sx={{
                      width: '100%',
                      height: 220,
                      borderRadius: 2,
                      objectFit: 'cover',
                    }}
                  />

                  <Box display="flex" alignItems="center">
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="h6" mb={1}>
                        {selectedSubService.name}
                      </Typography>
                      <Typography variant="subtitle2" color="text.secondary">
                        {selectedSubService.description}
                      </Typography>
                    </Box>
                  </Box>

                  <Grid container>
                    <Grid
                      mt={4}
                      size={{
                        lg: 12,
                        xs: 12,
                      }}
                    >
                      <Typography variant="subtitle1" fontWeight={600} mb={1}>
                        Overview
                      </Typography>
                      {selectedSubService.overview.map((item, index) => (
                        <Typography key={index} variant="subtitle2" color="text.secondary" mb={0.8}>
                          {item.paragraph}
                        </Typography>
                      ))}
                    </Grid>

                    <Grid
                      mt={4}
                      size={{
                        lg: 6,
                        xs: 12,
                      }}
                    >
                      <Typography variant="subtitle1" fontWeight={600} mb={1}>
                        Why Needed
                      </Typography>
                      {selectedSubService.whyNeeded.map((item, index) => (
                        <Typography key={index} variant="subtitle2">
                          {item.text}
                        </Typography>
                      ))}
                    </Grid>

                    <Grid
                      mt={4}
                      size={{
                        lg: 6,
                        xs: 12,
                      }}
                    >
                      <Avatar
                        variant="rounded"
                        alt={selectedSubService.needImage}
                        src={selectedSubService.needImage?.url}
                        sx={{
                          width: '100%',
                          height: 220,
                          borderRadius: 2,
                          objectFit: 'cover',
                        }}
                      />
                    </Grid>

                    <Grid
                      mt={4}
                      size={{
                        lg: 12,
                        xs: 12,
                      }}
                    >
                      <Typography variant="subtitle1" fontWeight={600} mb={1}>
                        Why Done
                      </Typography>
                      {selectedSubService.whyDone.map((item, index) => (
                        <Typography key={index} variant="subtitle2">
                          {item.text}
                        </Typography>
                      ))}
                    </Grid>

                    <Grid
                      mt={4}
                      size={{
                        lg: 12,
                        xs: 12,
                      }}
                    >
                      <Typography variant="subtitle1" fontWeight={600} mb={1}>
                        FAQs
                      </Typography>
                      {selectedSubService.faqs.map((item, index) => (
                        <div key={index}>
                          <Typography variant="subtitle2">{item.question}</Typography>
                          <Typography variant="subtitle1" color="text.secondary" mb={0.8}>
                            {item.answer}
                          </Typography>
                        </div>
                      ))}
                    </Grid>
                  </Grid>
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
                  <Button
                    color="error"
                    variant="contained"
                    size="small"
                    onClick={() => deleteContact(selectedSubService._id)}
                  >
                    Delete
                  </Button>
                </Box>
              </Box>
            ) : (
              <SubServiceUpdate
                isEditMode={isEditMode}
                setIsEditMode={setIsEditMode}
                fetchSubServiceList={fetchSubServiceList}
                fetchSubServiceDetails={fetchSubServiceDetails}
              />
            )}
          </Box>
        </>
      ) : (
        <Box p={3} height="50vh" display={'flex'} justifyContent="center" alignItems={'center'}>
          {/* If no Service  */}
          <Box>
            <Typography variant="h4">Please Select a Subservice</Typography>
            <br />
            <img src={emailIcon} alt={emailIcon} width={'250px'} />
          </Box>
        </Box>
      )}
    </>
  );
};

export default SubServiceDetails;
