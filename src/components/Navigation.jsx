import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Button } from '@chakra-ui/react';

export const Navigation = () => (
  <Box as="nav" mb={4}>
    <Button as={Link} to="/" mr={2}>Events</Button>
    <Button as={Link} to="/add-event" colorScheme="teal">Add Event</Button>
  </Box>
);
