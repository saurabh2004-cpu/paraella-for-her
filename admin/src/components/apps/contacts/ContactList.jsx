// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useContext, useEffect, useState } from 'react';
import { List } from '@mui/material';
import { ContactContext } from 'src/context/ConatactContext/index';
import Scrollbar from 'src/components/custom-scroll/Scrollbar';
import ContactListItem from './ContactListItem';
import { MyContext } from '../../../context/MyContext';

const ContactList = ({ showrightSidebar }) => {
  const {
    selectedDepartment,
    contacts,
    deleteContact,
    starredContacts,
    toggleStarred,
    setSelectedContact,
    selectedContact,
    searchTerm,
  } = useContext(ContactContext);

  const { filteredServiceList, selectService, selectedService, fetchServiceDetails } =
    useContext(MyContext);

  // Filter contacts based on selected department and search query
  // const filterContacts = (contacts, selectedDepartment, search) => {
  //   let filteredContacts = [...contacts];
  //   if (selectedDepartment !== 'All') {
  //     if (selectedDepartment === 'Frequent') {
  //       filteredContacts = filteredContacts.filter((contact) => contact.frequentlycontacted);
  //     } else if (selectedDepartment === 'Starred') {
  //       filteredContacts = filteredContacts.filter((contact) =>
  //         starredContacts.includes(contact.id),
  //       );
  //     } else {
  //       filteredContacts = filteredContacts.filter(
  //         (contact) => contact.department === selectedDepartment,
  //       );
  //     }
  //   }

  //   if (searchTerm.trim() !== '') {
  //     const searchTermLower = search.toLowerCase();
  //     filteredContacts = filteredContacts.filter(
  //       (contact) =>
  //         contact.firstname.toLowerCase().includes(searchTermLower) ||
  //         contact.lastname.toLowerCase().includes(searchTermLower),
  //     );
  //   }

  //   return filteredContacts;
  // };

  // Get filtered contacts based on selected department and search query
  // const filteredContacts = filterContacts(contacts, selectedDepartment, searchTerm);

  useEffect(() => {
    fetchServiceDetails(selectedService);
  }, []);

  const handleContactClick = (service) => {
    selectService(service);
  };

  // const handleStarredClick = (contactId) => {
  //   toggleStarred(contactId);
  // };

  return (
    <List>
      <Scrollbar sx={{ height: { lg: 'calc(100vh - 100px)', md: '100vh' }, maxHeight: '800px' }}>
        {filteredServiceList.map((item, index) => (
          <ContactListItem
            key={index}
            active={item._id === selectedService?._id}
            {...item}
            onContactClick={() => {
              handleContactClick(item);
              showrightSidebar();
            }}
            onDeleteClick={() => deleteContact(item._id)}
            onStarredClick={() => handleStarredClick(item?._id)}
          />
        ))}
      </Scrollbar>
    </List>
  );
};

export default ContactList;
