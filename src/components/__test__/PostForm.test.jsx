import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PostForm from '../PostForm';
import * as api from '../../api/jsonPlaceholder';

// Mock API createPost
jest.spyOn(api, 'createPost').mockResolvedValue({
  data: { id: 101, title: 'Test Post', body: 'Test Body', userId: 1 }
});

describe('PostForm Component', () => {
  test('allows user to fill and submit form', async () => {
    const handleSave = jest.fn();
    render(<PostForm userId={1} onSave={handleSave} />);

    await userEvent.type(screen.getByPlaceholderText('Title'), 'Test Post');
    await userEvent.type(screen.getByPlaceholderText('Body'), 'Test Body');

    await userEvent.click(screen.getByRole('button', { name: /save/i }));

    expect(api.createPost).toHaveBeenCalledWith({
      title: 'Test Post',
      body: 'Test Body',
      userId: 1
    });
  });
});
