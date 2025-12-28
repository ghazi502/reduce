import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Task from './Task';
import { ButtonGroup, Button } from 'react-bootstrap';

function ListTask() {
  const tasks = useSelector((state) => state.tasks);
  const [filter, setFilter] = useState('all');

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'done') return t.isDone;
    if (filter === 'not') return !t.isDone;
    return true;
  });

  return (
    <div>
      <ButtonGroup className="mb-3">
        <Button onClick={() => setFilter('all')} variant="secondary">
          All
        </Button>
        <Button onClick={() => setFilter('done')} variant="success">
          Done
        </Button>
        <Button onClick={() => setFilter('not')} variant="warning">
          Not Done
        </Button>
      </ButtonGroup>

      {filteredTasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        filteredTasks.map((task) => <Task key={task.id} task={task} />)
      )}
    </div>
  );
}

export default ListTask;
