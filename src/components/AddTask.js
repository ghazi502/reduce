import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/tasksSlice';
import { Button, Form } from 'react-bootstrap';

function AddTask() {
  const [description, setDescription] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (description.trim() === '') return;
    dispatch(addTask(description));
    setDescription('');
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-3">
      <Form.Control
        type="text"
        placeholder="Add new task..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <Button type="submit" variant="primary" className="mt-2">
        Add Task
      </Button>
    </Form>
  );
}

export default AddTask;
