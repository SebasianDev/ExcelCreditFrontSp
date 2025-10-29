import { Card, Badge, Button, ButtonGroup } from 'react-bootstrap';
import type { Task } from '../../types/task';
import { TaskStatus } from '../../types/task';
import './TaskCard.css';

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: number) => void;
  onDelete: (id: number) => void;
}

const TaskCard = ({ task, onToggleComplete, onDelete }: TaskCardProps) => {
  const isCompleted = task.status === TaskStatus.COMPLETED;
  const isPending = task.status === TaskStatus.PENDING;

  const handleToggle = () => {
    if (task.id !== undefined && isPending) {
      onToggleComplete(task.id);
    }
  };

  const handleDelete = () => {
    if (task.id !== undefined) {
      if (window.confirm('Are you sure you want to delete this task?')) {
        onDelete(task.id);
      }
    }
  };

  const getStatusBadgeVariant = (status: TaskStatus): string => {
    switch (status) {
      case TaskStatus.COMPLETED:
        return 'success';
      case TaskStatus.IN_PROGRESS:
        return 'info';
      case TaskStatus.CANCELLED:
        return 'danger';
      case TaskStatus.PENDING:
      default:
        return 'secondary';
    }
  };

  const formatDate = (dateString?: string): string => {
    if (!dateString) return '';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  const isOverdue = (dueDate?: string): boolean => {
    if (!dueDate || isCompleted) return false;
    try {
      const due = new Date(dueDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return due < today;
    } catch {
      return false;
    }
  };

  return (
    <Card className={`task-card shadow-sm ${isCompleted ? 'task-completed' : ''} ${isOverdue(task.dueDate) ? 'border-danger' : ''}`}>
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className={`mb-0 ${isCompleted ? 'text-decoration-line-through' : ''}`}>
            {task.title}
          </Card.Title>
          <Badge bg={getStatusBadgeVariant(task.status)} className="ms-2">
            {task.status}
          </Badge>
        </div>

        {task.description && (
          <Card.Text className={`text-muted mb-2 ${isCompleted ? 'text-decoration-line-through' : ''}`}>
            {task.description}
          </Card.Text>
        )}

        <div className="mb-3">
          {task.dueDate && (
            <small className={`d-block ${isOverdue(task.dueDate) ? 'text-danger fw-bold' : 'text-muted'}`}>
              📅 Due: {formatDate(task.dueDate)}
              {isOverdue(task.dueDate) && !isCompleted && ' (Overdue)'}
            </small>
          )}
          {task.createdAt && (
            <small className="text-muted d-block">
              Created: {formatDate(task.createdAt)}
            </small>
          )}
        </div>

        <ButtonGroup className="w-100">
          {isPending && (
            <Button
              variant="success"
              size="sm"
              onClick={handleToggle}
              className="flex-fill"
            >
              Mark as Complete
            </Button>
          )}
          <Button
            variant="danger"
            size="sm"
            onClick={handleDelete}
            className={isPending ? 'flex-fill' : 'w-100'}
          >
            Delete
          </Button>
        </ButtonGroup>
      </Card.Body>
    </Card>
  );
};

export default TaskCard;
