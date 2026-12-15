import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Journey from './Journey';

test('shows six featured moments and expands the complete gallery', () => {
  render(<Journey />);
  expect(screen.getAllByRole('article')).toHaveLength(6);
  fireEvent.click(screen.getByRole('button', {name:'Explore all 16 moments'}));
  expect(screen.getAllByRole('article')).toHaveLength(16);
  fireEvent.click(screen.getByRole('button', {name:'Show fewer photographs'}));
  expect(screen.getAllByRole('article')).toHaveLength(6);
});

test('filters moments by category and resets to all', () => {
  render(<Journey />);
  fireEvent.click(screen.getByRole('button', {name:'Academic milestones'}));
  expect(screen.getAllByRole('article')).toHaveLength(2);
  expect(screen.getByRole('heading', {name:'A master’s milestone'})).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', {name:'European experiences'}));
  expect(screen.getAllByRole('article')).toHaveLength(4);
  fireEvent.click(screen.getByRole('button', {name:'All', exact:true}));
  expect(screen.getAllByRole('article')).toHaveLength(6);
});

test('offers photo collections for Paris, the wedding and friendships', () => {
  render(<Journey />);
  expect(screen.getByRole('button', {name:'Open photo collection: Bridging cultures through friendship'})).toBeInTheDocument();
  expect(screen.getByRole('button', {name:'Open photo collection: Friendship beyond borders'})).toHaveTextContent('11 photographs');
  fireEvent.click(screen.getByRole('button', {name:'European experiences'}));
  expect(screen.getByRole('button', {name:'Open photo collection: Discovering Paris'})).toBeInTheDocument();
  expect(screen.getByText('4 photographs')).toBeInTheDocument();
});
