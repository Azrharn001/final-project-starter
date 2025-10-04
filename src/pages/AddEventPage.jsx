import React, { useState, useEffect } from 'react';
import { Box, Heading, Input, Button, Select, Textarea, useToast } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';

export const AddEventPage = () => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    image: '',
    startTime: '',
    endTime: '',
    categoryIds: [],
    location: '',
    createdBy: 1 // Aanpassen als je login maakt
  });
  const [categories, setCategories] = useState([]);
  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:3000/categories')
      .then(res => res.json())
      .then(setCategories);
  }, []);

  const handleSubmit = e => {
    e.preventDefault();
    fetch('http://localhost:3000/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(() => {
        toast({ title: 'Event toegevoegd!', status: 'success', duration: 2000 });
        navigate('/');
      })
      .catch(() =>
        toast({ title: 'Mislukt :(', status: 'error', duration: 2000 })
      );
  };

  return (
    <Box maxW="md" mx="auto">
      <Heading my={4}>Add new event</Heading>
      <form onSubmit={handleSubmit}>
        <Input placeholder="Title" mb={2} value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })} />
        <Textarea placeholder="Description" mb={2} value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })} />
        <Input placeholder="Image url" mb={2} value={form.image}
          onChange={e => setForm({ ...form, image: e.target.value })} />
        <Input placeholder="Start time" type="datetime-local" mb={2}
          value={form.startTime}
          onChange={e => setForm({ ...form, startTime: e.target.value })} />
        <Input placeholder="End time" type="datetime-local" mb={2}
          value={form.endTime}
          onChange={e => setForm({ ...form, endTime: e.target.value })} />
        <Select
          multiple
          mb={2}
          value={form.categoryIds}
          onChange={e => setForm({
            ...form,
            categoryIds: [...e.target.selectedOptions].map(opt => Number(opt.value))
          })}
        >
          {categories.map(cat =>
            <option value={cat.id} key={cat.id}>{cat.name}</option>
          )}
        </Select>
        <Input placeholder="Location" mb={2} value={form.location}
          onChange={e => setForm({ ...form, location: e.target.value })} />
        <Button colorScheme="teal" type="submit">Add</Button>
      </form>
    </Box>
  );
};
