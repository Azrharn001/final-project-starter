import React, { useEffect, useState } from 'react';
import { Heading, Box, Image, Button, useToast, Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalFooter, Input, Textarea, Select } from '@chakra-ui/react';
import { useParams, useNavigate } from 'react-router-dom';

export const EventPage = () => {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({});
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      fetch(`http://localhost:3000/events/${eventId}`).then(res => res.json()),
      fetch('http://localhost:3000/categories').then(res => res.json()),
      fetch('http://localhost:3000/users').then(res => res.json())
    ]).then(([ev, categories, users]) => {
      setEvent(ev);
      setCategories(categories);
      setUsers(users);
      setForm(ev || {});
    });
  }, [eventId]);

  const handleEdit = e => {
    e.preventDefault();
    fetch(`http://localhost:3000/events/${eventId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(() => {
        toast({ title: 'Event bijgewerkt!', status: 'success', duration:2000 });
        setEditMode(false);
        setEvent({ ...event, ...form });
      })
      .catch(() => toast({ title: 'Mislukt!', status: 'error', duration:2000 }));
  };

  const handleDelete = () => {
    fetch(`http://localhost:3000/events/${eventId}`, { method: 'DELETE' })
      .then(() => {
        toast({ title: 'Event verwijderd!', status: 'success', duration:2000 });
        navigate('/');
      })
      .catch(() => toast({ title: 'Mislukt!', status: 'error', duration:2000 }));
  };

  if (!event) return <Heading>Loading...</Heading>;

  const creator = users.find(user => user.id === event.createdBy);

  return (
    <Box maxW="md" mx="auto">
      <Heading mb={2}>{event.title}</Heading>
      <Image src={event.image} boxSize="200px" my={2} />
      <Box mb={2}>{event.description}</Box>
      <Box mb={2}>
        {event.location}
        <br />
        Start: {new Date(event.startTime).toLocaleString()}<br />
        End: {new Date(event.endTime).toLocaleString()}
      </Box>
      <Box mb={2}>
        Categories: {event.categoryIds
          .map(id => categories.find(cat => cat.id === id)?.name)
          .join(', ')}
      </Box>
      <Box mb={2}>
        Created by: {creator?.name}{' '}
        {creator && <Image src={creator.image} boxSize="40px" display="inline" ml={2} />}
      </Box>
      <Button colorScheme="blue" onClick={() => setEditMode(true)} mb={2}>Edit</Button>
      <Button colorScheme="red" onClick={() => setShowDeleteModal(true)} mb={2}>Delete</Button>

      {/* Edit Modal */}
      {editMode && (
        <Modal isOpen={editMode} onClose={() => setEditMode(false)}>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Edit Event</ModalHeader>
            <form onSubmit={handleEdit}>
              <ModalBody>
                <Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} mb={2} />
                <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} mb={2} />
                <Input value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} mb={2} />
                <Input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} mb={2} />
                <Input type="datetime-local"
                  value={form.startTime}
                  onChange={e => setForm({ ...form, startTime: e.target.value })} mb={2} />
                <Input type="datetime-local"
                  value={form.endTime}
                  onChange={e => setForm({ ...form, endTime: e.target.value })} mb={2} />
                <Select
                  multiple
                  value={form.categoryIds}
                  onChange={e => setForm({
                    ...form,
                    categoryIds: [...e.target.selectedOptions].map(o => Number(o.value))
                  })}
                >
                  {categories.map(cat => (
                    <option value={cat.id} key={cat.id}>{cat.name}</option>
                  ))}
                </Select>
              </ModalBody>
              <ModalFooter>
                <Button type="submit" colorScheme="blue" mr={3}>Save</Button>
                <Button onClick={() => setEditMode(false)}>Cancel</Button>
              </ModalFooter>
            </form>
          </ModalContent>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Weet je zeker dat je wilt verwijderen?</ModalHeader>
          <ModalFooter>
            <Button colorScheme="red" onClick={handleDelete} mr={3}>Ja, verwijderen!</Button>
            <Button onClick={() => setShowDeleteModal(false)}>Annuleren</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};