import { useState, useEffect } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';
import type { Task } from './types/task';
import { TaskStatus } from './types/task';
import { apiService } from './services/api';
import TaskList from './components/TaskList/TaskList';
import TaskFormModal from './components/TaskForm/TaskFormModal';
import Header from './components/Header/Header';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);

  // Helper function to extract error message from error object
  const getErrorMessage = (err: unknown, defaultMessage: string): string => {
    if (err instanceof Error) {
      // Use the error message from the API if available
      return err.message || defaultMessage;
    }
    return defaultMessage;
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedTasks = await apiService.getTasks();
      setTasks(fetchedTasks);
    } catch (err) {
      const errorMsg = getErrorMessage(err, 'Failed to load tasks. Please check if the API is running.');
      setError(errorMsg);
      console.error('Error loading tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (taskData: { title: string; description: string; dueDate?: string }) => {
    try {
      setError(null);
      setSuccessMessage(null);
      const newTask = await apiService.createTask({
        title: taskData.title,
        description: taskData.description || undefined,
        dueDate: taskData.dueDate || undefined,
        status: TaskStatus.PENDING,
      });
      setTasks([...tasks, newTask]);
      setSuccessMessage('Task created successfully!');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      const errorMsg = getErrorMessage(err, 'Failed to create task. Please try again.');
      setError(errorMsg);
      console.error('Error creating task:', err);
    }
  };

  const handleToggleComplete = async (id: number) => {
    try {
      setError(null);
      const updatedTask = await apiService.completeTask(id);
      setTasks(tasks.map((task) => (task.id === id ? updatedTask : task)));
      setSuccessMessage('Task marked as completed!');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      const errorMsg = getErrorMessage(err, 'Failed to complete task. Please try again.');
      setError(errorMsg);
      console.error('Error completing task:', err);
    }
  };

  const handleDeleteTask = async (id: number) => {
    try {
      setError(null);
      await apiService.deleteTask(id);
      const updatedTasks = tasks.filter((task) => task.id !== id);
      setTasks(updatedTasks);
      setSuccessMessage('Task deleted successfully!');
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (err) {
      const errorMsg = getErrorMessage(err, 'Failed to delete task. Please try again.');
      setError(errorMsg);
      console.error('Error deleting task:', err);
    }
  };

  const handleOpenModal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <div className="App">
      <Header />
      <Container className="mt-4">
        {error && (
          <Alert variant="danger" dismissible onClose={() => setError(null)}>
            {error}
          </Alert>
        )}
        {successMessage && (
          <Alert variant="success" dismissible onClose={() => setSuccessMessage(null)}>
            {successMessage}
          </Alert>
        )}
        <Row>
          <Col lg={12}>
            <TaskList
              tasks={tasks}
              loading={loading}
              onToggleComplete={handleToggleComplete}
              onDelete={handleDeleteTask}
              onAddTask={handleOpenModal}
            />
          </Col>
        </Row>
      </Container>

      <TaskFormModal
        show={showModal}
        onHide={handleCloseModal}
        onSubmit={handleAddTask}
      />
    </div>
  );
}

export default App;
