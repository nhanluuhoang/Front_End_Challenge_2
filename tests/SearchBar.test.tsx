import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchBar from '@/components/Posts/SearchBar';

describe('SearchBar', () => {
  it('renders search input and button', () => {
    const onSearch = jest.fn();
    render(<SearchBar onSearch={onSearch} />);

    expect(
      screen.getByPlaceholderText(/Search posts by title or content/i)
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument();
  });

  it('calls onSearch when form is submitted', async () => {
    const onSearch = jest.fn();
    const user = userEvent.setup();
    render(<SearchBar onSearch={onSearch} />);

    const input = screen.getByPlaceholderText(/Search posts by title or content/i);
    const searchButton = screen.getByRole('button', { name: /search/i });

    await user.type(input, 'test search');
    await user.click(searchButton);

    expect(onSearch).toHaveBeenCalledWith('test search');
  });

  it('calls onSearch with empty string when input is cleared', async () => {
    const onSearch = jest.fn();
    const user = userEvent.setup();
    render(<SearchBar onSearch={onSearch} />);

    const input = screen.getByPlaceholderText(/Search posts by title or content/i);

    await user.type(input, 'test');
    await user.clear(input);

    expect(onSearch).toHaveBeenCalledWith('');
  });

  it('shows clear button when there is search text', async () => {
    const onSearch = jest.fn();
    const user = userEvent.setup();
    render(<SearchBar onSearch={onSearch} />);

    const input = screen.getByPlaceholderText(/Search posts by title or content/i);

    await user.type(input, 'test');

    expect(screen.getByRole('button', { name: /clear/i })).toBeInTheDocument();
  });

  it('clears search when clear button is clicked', async () => {
    const onSearch = jest.fn();
    const user = userEvent.setup();
    render(<SearchBar onSearch={onSearch} />);

    const input = screen.getByPlaceholderText(/Search posts by title or content/i);

    await user.type(input, 'test search');
    
    const clearButton = screen.getByRole('button', { name: /clear/i });
    await user.click(clearButton);

    expect(input).toHaveValue('');
    expect(onSearch).toHaveBeenCalledWith('');
  });
});