import React, { useEffect, useState } from 'react';
import { Heading, Box, Image, Button, Input, Select, Spinner } from '@chakra-ui/react';
import { Link } from 'react-router-dom';

export const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch('http://localhost:3000/events').then(res => res.json()),
      fetch('http://localhost:3000/categories').then(res => res.json())
    ]).then(([events, categories]) => {
      setEvents(events);
      setCategories(categories);
      setLoading(false);
    });
  }, []);

  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === '' || event.categoryIds.includes(Number(category)))
  );

  return (
    <Box>
      <Heading mb={4}>List of events</Heading>
      <Input
        placeholder="Search events"
        value={search}
        onChange={e => setSearch(e.target.value)}
        mb={2}
      />
      <Select
        placeholder="Filter category"
        onChange={e => setCategory(e.target.value)}
        mb={4}
      >
        {categories.map(cat => (
          <option key={cat.id} value={cat.id}>{cat.name}</option>
        ))}
      </Select>
      <Button as={Link} to="/add-event" colorScheme="teal" mb={4}>Add event</Button>
      {loading && <Spinner size="xl" />}
      {filteredEvents.map(event => (
        <Box key={event.id} borderWidth="1px" p={4} mb={3} borderRadius="md" boxShadow="md">
          <Link to={`/event/${event.id}`}>
            <Heading size="md">{event.title}</Heading>
            <Image src={event.image} alt={event.title} boxSize="180px" objectFit="cover" my={2} />
            <Box>{event.description}</Box>
            <Box>
              Start: {new Date(event.startTime).toLocaleString()} <br />
              End: {new Date(event.endTime).toLocaleString()}
            </Box>
            <Box>
              Categories: {event.categoryIds.map(id =>
                categories.find(cat => cat.id === id)?.name
              ).join(', ')}
            </Box>
          </Link>
        </Box>
      ))}
    </Box>
  );
};
