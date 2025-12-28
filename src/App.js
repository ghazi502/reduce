import React from 'react';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';
import { Container } from 'react-bootstrap';

function App() {
  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">Redux ToDo App</h1>
      <AddTask />
      <ListTask />
    </Container>
  );
}

export default App;
