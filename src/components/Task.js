import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask, deleteTask } from '../redux/tasksSlice';
import { Button, Form } from 'react-bootstrap';

function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newDescription, setNewDescription] = useState(task.description);

  const handleEdit = () => {
    if (isEditing) {
      dispatch(editTask({ id: task.id, description: newDescription }));
    }
    setIsEditing(!isEditing);
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '10px',
        border: '1px solid #ccc',
        padding: '10px',
        borderRadius: '5px',
      }}
    >
      {isEditing ? (
        <Form.Control
          type="text"
          value={newDescription}
          onChange={(e) => setNewDescription(e.target.value)}
        />
      ) : (
        <span
          onClick={() => dispatch(toggleTask(task.id))}
          style={{
            textDecoration: task.isDone ? 'line-through' : 'none',
            cursor: 'pointer',
          }}
        >
          {task.description}
        </span>
      )}
      <div>
        <Button onClick={handleEdit} variant="warning" size="sm" className="me-2">
          {isEditing ? 'Save' : 'Edit'}
        </Button>
        <Button onClick={() => dispatch(deleteTask(task.id))} variant="danger" size="sm">
          Delete
        </Button>
      </div>
    </div>
  );
}

export default Task;
