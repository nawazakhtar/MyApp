import { test } from '../fixtures/testFixtures';

test.describe('Test group', () => {
  test('seed', async ({ homePage }) => {
    await homePage.open();
  });
});
