import { render, screen, userEvent } from '@testing-library/react-native';

import { Orders, type Order } from '@exercises/04-broken-screen';

const orders: Order[] = [
  { id: 2, item: 'Iced coffee', price: 80, qty: 2 },
  { id: 1, item: 'Pandesal', price: 5, qty: 10 },
];
const show = (data: Order[] | null, message?: string) => {
  const answer = { data, error: message ? { message } : null };
  return render(<Orders loadOrders={async () => answer} />);
};

let quiet: jest.SpyInstance;
beforeEach(() => {
  // React prints every crash. The failed test already says enough.
  quiet = jest.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => quiet.mockRestore());

test('it says Loading... until the orders arrive', async () => {
  await render(<Orders loadOrders={() => new Promise(() => {})} />);
  expect(screen.getByText('Loading...')).toBeOnTheScreen();
});

test('it shows every order and the total', async () => {
  await show(orders);
  expect(await screen.findByText('Iced coffee x 2')).toBeOnTheScreen();
  expect(screen.getByText('Pandesal x 10')).toBeOnTheScreen();
  expect(screen.getByText('Total: PHP 210')).toBeOnTheScreen();
});

test('an empty list has its own message', async () => {
  await show([]);
  expect(await screen.findByText('You have no orders yet.')).toBeOnTheScreen();
});

test('it shows the message when loading fails', async () => {
  await show(null, 'The server is not available.');
  expect(await screen.findByText('The server is not available.')).toBeOnTheScreen();
  expect(screen.queryByText('You have no orders yet.')).toBeNull();
});

test('Help opens the help text', async () => {
  await show(orders);
  const button = await screen.findByRole('button', { name: 'Help' });
  expect(screen.queryByText(/Call the canteen/)).toBeNull();
  await userEvent.press(button);
  expect(screen.getByText(/Call the canteen/)).toBeOnTheScreen();
});
