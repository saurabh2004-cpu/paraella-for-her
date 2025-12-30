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
import { IconPencil, IconStar, IconTrash, IconDeviceFloppy } from '@tabler/icons-react';
import Scrollbar from 'src/components/custom-scroll/Scrollbar';
import emailIcon from 'src/assets/images/breadcrumb/emailSv.png';
import { ContactContext } from 'src/context/ConatactContext';
import { MyContext } from '../../../context/MyContext';

const ContactDetails = () => {
  const theme = useTheme();
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState(null);

  const { selectedContact, toggleStarred, updateContact, deleteContact } =
    useContext(ContactContext);

  const { selectedService } = useContext(MyContext);

  const warningColor = theme.palette.warning.main;

  const tableData = [
    {
      id: 1,
      title: 'Firstname',
      alias: 'firstname',
      gdata: selectedContact ? selectedContact.firstname : '',
      type: 'text',
    },
    {
      id: 2,
      title: 'Lastname',
      alias: 'lastname',
      gdata: selectedContact ? selectedContact.lastname : '',
      type: 'text',
    },
    {
      id: 3,
      title: 'Company',
      alias: 'company',
      gdata: selectedContact ? selectedContact.company : '',
      type: 'text',
    },
    {
      id: 4,
      title: 'Department',
      alias: 'department',
      gdata: selectedContact ? selectedContact.department : '',
      type: 'text',
    },
    {
      id: 5,
      title: 'Email',
      alias: 'email',
      gdata: selectedContact ? selectedContact.email : '',
      type: 'email',
    },
    {
      id: 6,
      title: 'Phone',
      alias: 'phone',
      gdata: selectedContact ? selectedContact.phone : '',
      type: 'phone',
    },
    {
      id: 7,
      title: 'Address',
      alias: 'address',
      gdata: selectedContact ? selectedContact.address : '',
      type: 'text',
    },
    {
      id: 8,
      title: 'Notes',
      alias: 'notes',
      gdata: selectedContact ? selectedContact.notes : '',
      type: 'text',
    },
  ];

  const handleEditClick = () => {
    setIsEditMode(!isEditMode);

    // If entering edit mode, initialize formData with selected contact data
    if (!isEditMode && selectedContact) {
      setFormData({ ...selectedContact });
    }
  };

  const handleSaveClick = () => {
    if (formData) {
      updateContact(formData);
    }
    setIsEditMode(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (formData) {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  return (
    <>
      {/* Service Detail Part */}
      {selectedService && !selectedService.deleted ? (
        <>
          {/* Header Part */}
          <Box p={3} py={2} display={'flex'} alignItems="center">
            <Typography variant="h5">Service Details</Typography>
            <Stack gap={0} direction="row" ml={'auto'}>
              <Tooltip title={!isEditMode ? 'Edit' : 'Save'}>
                <IconButton onClick={isEditMode ? handleSaveClick : handleEditClick}>
                  {!isEditMode ? (
                    <IconPencil size="18" stroke={1.3} />
                  ) : (
                    <IconDeviceFloppy size="18" stroke={1.3} />
                  )}
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete">
                <IconButton onClick={() => deleteContact(selectedService._id)}>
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
                    alt={selectedService.bgImage}
                    src={selectedService.bgImage.url}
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
                        {selectedService.name}
                      </Typography>
                      <Typography variant="subtitle2" color="text.secondary">
                        {selectedService.description}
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
                      {/* <Typography key={index} variant="subtitle1" mb={0.5}> */}
                      {selectedService.overview.map((item, index) => (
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
                      {selectedService.whyNeeded.map((item, index) => (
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
                        alt={selectedService.needImage}
                        src={selectedService.needImage?.url}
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
                      {selectedService.whyDone.map((item, index) => (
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
                      {selectedService.faqs.map((item, index) => (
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
                    onClick={() => deleteContact(selectedService._id)}
                  >
                    Delete
                  </Button>
                </Box>
              </Box>
            ) : (
              <>
                <BlankCard sx={{ p: 0 }}>
                  <Scrollbar sx={{ height: { lg: 'calc(100vh - 360px)', md: '100vh' } }}>
                    <Box pt={1}>
                      <Grid container spacing={2} px={3} py={1.5}>
                        <Grid
                          py={1.5}
                          size={{
                            lg: 6,
                            xs: 12,
                          }}
                        >
                          <Avatar
                            variant="rounded"
                            alt={selectedService.image}
                            src={selectedService.image.url}
                            sx={{
                              width: '100%',
                              height: 220,
                              borderRadius: 2,
                              objectFit: 'cover',
                            }}
                          />
                        </Grid>
                        <Grid
                          py={1.5}
                          size={{
                            lg: 6,
                            xs: 12,
                          }}
                        >
                          <Avatar
                            variant="rounded"
                            alt={selectedService.bgImage}
                            src={selectedService.bgImage.url}
                            sx={{
                              width: '100%',
                              height: 220,
                              borderRadius: 2,
                              objectFit: 'cover',
                            }}
                          />
                        </Grid>
                      </Grid>

                      <Box px={3} py={1.5}>
                        <Typography variant="subtitle1" fontWeight={600} mb={0.5}>
                          {selectedService.name}
                        </Typography>
                        <TextField
                          // id={selectedService.name}
                          size="small"
                          fullWidth
                          // type={data.type}
                          // name={data.alias}
                          value={selectedService.name}
                          onChange={handleInputChange}
                        />
                      </Box>
                      <Box px={3} py={1.5}>
                        <Typography variant="subtitle1" fontWeight={600} mb={0.5}>
                          Description
                        </Typography>
                        <TextField
                          // id={selectedService.name}
                          size="small"
                          fullWidth
                          multiline
                          rows={6}
                          // type={data.type}
                          // name={data.alias}
                          value={selectedService.description}
                          onChange={handleInputChange}
                        />
                      </Box>

                      <Box px={3} py={1.5}>
                        <Typography variant="subtitle1" fontWeight={600} mb={0.5}>
                          Overview
                        </Typography>
                        <Stack spacing={1}>
                          {selectedService.overview.map((item, index) => (
                            <TextField
                              key={index}
                              // id={selectedService.name}
                              size="small"
                              fullWidth
                              multiline
                              rows={6}
                              // type={data.type}
                              // name={data.alias}
                              value={item.paragraph}
                              onChange={handleInputChange}
                            />
                          ))}
                        </Stack>
                      </Box>

                      <Box p={3}>
                        <Button color="primary" variant="contained" onClick={handleSaveClick}>
                          Save Contact
                        </Button>
                      </Box>
                    </Box>
                  </Scrollbar>
                </BlankCard>
              </>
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

export default ContactDetails;
