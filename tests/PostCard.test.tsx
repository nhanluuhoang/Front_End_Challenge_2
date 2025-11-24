import { render, screen, fireEvent } from '@testing-library/react';
import PostCard from '@/components/Posts/PostCard';
import { Post } from '@/types';

const mockPost: Post = {
  id: '1',
  title: 'Test Post',
  body: 'This is a test post body',
  user: {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    username: 'johndoe',
  },
};

describe('PostCard', () => {
  it('renders post information correctly', () => {
    render(<PostCard post={mockPost} />);

    expect(screen.getByText('Test Post')).toBeInTheDocument();
    expect(screen.getByText('This is a test post body')).toBeInTheDocument();
    expect(screen.getByText(/John Doe/)).toBeInTheDocument();
    expect(screen.getByText(/john@example.com/)).toBeInTheDocument();
  });

  it('displays action buttons', () => {
    render(<PostCard post={mockPost} />);

    expect(screen.getByText('View Details')).toBeInTheDocument();
    expect(screen.getByText('Edit')).toBeInTheDocument();
  });

  it('calls onDelete when delete button is clicked', () => {
    const onDelete = jest.fn();
    render(<PostCard post={mockPost} onDelete={onDelete} />);

    const deleteButton = screen.getByText('Delete');
    fireEvent.click(deleteButton);

    expect(onDelete).toHaveBeenCalledWith('1');
  });

  it('disables delete button when isDeleting is true', () => {
    const onDelete = jest.fn();
    render(<PostCard post={mockPost} onDelete={onDelete} isDeleting={true} />);

    const deleteButton = screen.getByText('Deleting...');
    expect(deleteButton).toBeDisabled();
  });

  it('does not render delete button when onDelete is not provided', () => {
    render(<PostCard post={mockPost} />);

    expect(screen.queryByText('Delete')).not.toBeInTheDocument();
  });
});