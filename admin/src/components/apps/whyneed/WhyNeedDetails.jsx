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
import { IconPencil, IconTrash, IconX } from '@tabler/icons-react';
import emailIcon from 'src/assets/images/breadcrumb/emailSv.png';
import { MyContext } from '../../../context/MyContext';
import WhyNeedUpdate from './WhyNeedUpdate';

const WhyNeedDetails = () => {
  const theme = useTheme();
  const [isEditMode, setIsEditMode] = useState(false);

  const { selectedAllService, whyNeedDetails, fetchWhyNeeded } = useContext(MyContext);

  const warningColor = theme.palette.warning.main;

  const handleEditClick = () => {
    setIsEditMode(!isEditMode);
  };

  return (
    <>
      {/* Service Detail Part */}
      {selectedAllService && !selectedAllService.deleted ? (
        <>
          {/* Header Part */}
          <Box p={3} py={2} display={'flex'} alignItems="center">
            <Typography variant="h5">Service's Why Need Points Details</Typography>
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
            </Stack>
          </Box>
          <Divider />
          {/* Service Table Part */}
          <Box sx={{ overflow: 'auto' }}>
            {!isEditMode ? (
              <Box>
                <Box p={3}>
                  <Grid container>
                    <Grid
                      mt={4}
                      size={{
                        lg: 6,
                        xs: 12,
                      }}
                    >
                      <Typography variant="subtitle1" fontWeight={600} mb={1}>
                        Points :
                      </Typography>
                      {/* {selectedAllService.whyNeeded.map((item, index) => (
                        <Typography key={index} variant="subtitle2">
                          {item.text}
                        </Typography>
                      ))} */}
                      {whyNeedDetails?.whyNeeded?.length > 0 ? (
                        whyNeedDetails.whyNeeded.map((item, index) => (
                          <Typography key={index} variant="subtitle2">
                            {item.text}
                          </Typography>
                        ))
                      ) : (
                        <Typography variant="subtitle2" color="text.secondary">
                          No Why Need points available
                        </Typography>
                      )}
                    </Grid>

                    <Grid
                      mt={4}
                      size={{
                        lg: 6,
                        xs: 12,
                      }}
                    >
                      {/* <Avatar
                        variant="rounded"
                        alt={selectedAllService.needImage}
                        src={selectedAllService.needImage?.url}
                        sx={{
                          width: '100%',
                          height: 220,
                          borderRadius: 2,
                          objectFit: 'cover',
                        }}
                      /> */}
                      {whyNeedDetails?.needImage?.url && (
                        <Avatar
                          variant="rounded"
                          src={whyNeedDetails?.needImage?.url}
                          sx={{ width: '100%', height: 220 }}
                        />
                      )}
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
                </Box>
              </Box>
            ) : (
              <WhyNeedUpdate
                isEditMode={isEditMode}
                setIsEditMode={setIsEditMode}
                fetchWhyNeeded={fetchWhyNeeded}
              />
            )}
          </Box>
        </>
      ) : (
        <Box p={3} height="50vh" display={'flex'} justifyContent="center" alignItems={'center'}>
          {/* If no Service  */}
          <Box>
            <Typography variant="h4">Please Select a Service</Typography>
            <br />
            <img src={emailIcon} alt={emailIcon} width={'250px'} />
          </Box>
        </Box>
      )}
    </>
  );
};

export default WhyNeedDetails;
