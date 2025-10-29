import { useState } from 'react';
import type { FormEvent } from 'react';
import { Modal, Form, Button } from 'react-bootstrap';
import type { TaskFormData } from '../../types/task';

interface TaskFormModalProps {
  show: boolean;
  onHide: () => void;
  onSubmit: (taskData: TaskFormData) => void;
}

const TaskFormModal = ({ show, onHide, onSubmit }: TaskFormModalProps) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    description: '',
    dueDate: '',
  });
  const [validated, setValidated] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (form.checkValidity() === false) {
      event.stopPropagation();
      setValidated(true);
      return;
    }

    onSubmit(formData);
    // Reset form and close modal
    setFormData({ title: '', description: '', dueDate: '' });
    setValidated(false);
    onHide();
  };

  const handleChange = (field: keyof TaskFormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleClose = () => {
    // Reset form when closing
    setFormData({ title: '', description: '', dueDate: '' });
    setValidated(false);
    onHide();
  };

  const handleAddTaskClick = () => {
    // Manually trigger form validation and submission
    const form = document.querySelector('#task-form') as HTMLFormElement;
    if (form) {
      form.requestSubmit();
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Modal.Header closeButton className="bg-primary text-white">
        <Modal.Title>Add New Task</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form id="task-form" noValidate validated={validated} onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Title *</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter task title"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              required
              minLength={3}
              maxLength={120}
            />
            <Form.Control.Feedback type="invalid">
              Please provide a valid title (3-120 characters).
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              placeholder="Enter task description (optional, max 2000 characters)"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              maxLength={2000}
            />
            <Form.Text className="text-muted">
              {formData.description.length}/2000 characters
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Due Date</Form.Label>
            <Form.Control
              type="date"
              value={formData.dueDate}
              onChange={(e) => handleChange('dueDate', e.target.value)}
            />
            <Form.Text className="text-muted">
              Optional deadline for this task
            </Form.Text>
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleAddTaskClick}>
          Add Task
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default TaskFormModal;

