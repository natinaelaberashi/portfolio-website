import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import Journey from './Journey';

test('shows six featured moments and expands the complete gallery', () => {
  render(<Journey />);
  expect(screen.getAllByRole('article')).toHaveLength(6);
  fireEvent.click(screen.getByRole('button', {name:'Explore all 15 moments'}));
  expect(screen.getAllByRole('article')).toHaveLength(15);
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
