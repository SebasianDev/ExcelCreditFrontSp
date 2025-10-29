import { Card, Spinner, Button } from 'react-bootstrap';
import type { Task } from '../../types/task';
import TaskCard from '../TaskCard/TaskCard';
import './TaskList.css';

interface TaskListProps {
  tasks: Task[];
  loading: boolean;
  onToggleComplete: (id: number) => void;
  onDelete: (id: number) => void;
  onAddTask: () => void;
}

const TaskList = ({ tasks, loading, onToggleComplete, onDelete, onAddTask }: TaskListProps) => {
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  return (
    <div className="position-relative">
      <div className="mb-3 d-flex justify-content-between align-items-center">
        <h4>Tasks ({tasks.length})</h4>
      </div>
      
      {tasks.length === 0 ? (
        <Card className="shadow-sm">
          <Card.Body className="text-center py-5">
            <h5 className="text-muted">No tasks yet</h5>
            <p className="text-muted mb-0">Add a new task using the button below</p>
          </Card.Body>
        </Card>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {/* Floating Add Button */}
      <Button
        variant="primary"
        className="floating-add-btn"
        onClick={onAddTask}
        title="Add New Task"
      >
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
          <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
        </svg>
      </Button>
    </div>
  );
};

export default TaskList;
