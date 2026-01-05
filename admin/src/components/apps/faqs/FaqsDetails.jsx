// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext, useState } from 'react';
import {
  Box,
  Button,
  Typography,
  Divider,
  IconButton,
  Stack,
  Grid,
  Tooltip,
  useTheme,
} from '@mui/material';

import BlankCard from '../../shared/BlankCard';
import { IconPencil, IconX } from '@tabler/icons-react';
import emailIcon from 'src/assets/images/breadcrumb/emailSv.png';
import { MyContext } from '../../../context/MyContext';
import FaqsUpdate from './FaqsUpdate';

const FaqsDetails = () => {
  const theme = useTheme();
  const [isEditMode, setIsEditMode] = useState(false);

  const { selectedAllService3, faqDetails, fetchFaqs } = useContext(MyContext);

  const handleEditClick = () => {
    setIsEditMode((prev) => !prev);
  };

  return (
    <>
      {selectedAllService3 && !selectedAllService3.deleted ? (
        <>
          {/* Header */}
          <Box p={3} py={2} display="flex" alignItems="center">
            <Typography variant="h5">Service FAQs Details</Typography>

            <Stack direction="row" ml="auto">
              <Tooltip title={!isEditMode ? 'Edit' : 'Cancel'}>
                <IconButton onClick={handleEditClick}>
                  {!isEditMode ? (
                    <IconPencil size={18} stroke={1.3} />
                  ) : (
                    <IconX size={18} stroke={1.3} />
                  )}
                </IconButton>
              </Tooltip>
            </Stack>
          </Box>

          <Divider />

          {/* Content */}
          <Box sx={{ overflow: 'auto' }}>
            {!isEditMode ? (
              <Box>
                <Box p={3}>
                  <Grid container>
                    <Grid mt={4} size={{ lg: 12, xs: 12 }}>
                      <Typography variant="subtitle1" fontWeight={600} mb={1}>
                        FAQs :
                      </Typography>

                      {faqDetails?.faqs?.length > 0 ? (
                        faqDetails.faqs.map((faq, index) => (
                          <Box key={index} mb={1}>
                            <Typography variant="subtitle2" fontWeight={600}>
                              Q. {faq.question}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {faq.answer}
                            </Typography>
                          </Box>
                        ))
                      ) : (
                        <Typography variant="subtitle2" color="text.secondary">
                          No FAQs available
                        </Typography>
                      )}
                    </Grid>
                  </Grid>
                </Box>

                <Divider />

                <Box p={3}>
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
              <FaqsUpdate
                isEditMode={isEditMode}
                setIsEditMode={setIsEditMode}
                fetchFaqs={fetchFaqs}
              />
            )}
          </Box>
        </>
      ) : (
        <Box p={3} height="50vh" display="flex" justifyContent="center" alignItems="center">
          <Box textAlign="center">
            <Typography variant="h4">Please Select a Service</Typography>
            <br />
            <img src={emailIcon} alt="no-service" width="250px" />
          </Box>
        </Box>
      )}
    </>
  );
};

export default FaqsDetails;
