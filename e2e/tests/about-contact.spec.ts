import { test, expect } from '@playwright/test';

test.describe('About Page', () => {
  test('hero section displays heading', async ({ page }) => {
    await page.goto('/about');

    await expect(page.getByText('Our Story')).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'We Make the Himalayas Accessible' }),
    ).toBeVisible();
  });

  test('mission section displays', async ({ page }) => {
    await page.goto('/about');

    await expect(page.getByText('Why we exist')).toBeVisible();
    // Check for founding story text
    await expect(page.getByText(/Himalayan Treks India was founded/i)).toBeVisible();
  });

  test('stats section displays', async ({ page }) => {
    await page.goto('/about');

    await expect(page.getByText('15,000+')).toBeVisible();
    await expect(page.getByText('Happy Trekkers')).toBeVisible();
    await expect(page.getByText('20+')).toBeVisible();
    await expect(page.getByText('Trek Routes')).toBeVisible();
  });

  test('core values section displays', async ({ page }) => {
    await page.goto('/about');

    await expect(page.getByText('Our Core Values')).toBeVisible();
    await expect(page.getByText('Safety First, Always')).toBeVisible();
    await expect(page.getByText('Leave No Trace')).toBeVisible();
    await expect(page.getByText('Local & Authentic')).toBeVisible();
  });

  test('CTA section with Explore All Treks button', async ({ page }) => {
    await page.goto('/about');

    const exploreBtn = page.getByRole('link', { name: 'Explore All Treks' });
    await expect(exploreBtn).toBeVisible();
    await expect(exploreBtn).toHaveAttribute('href', '/treks');
  });
});

test.describe('Contact Page', () => {
  test('hero section displays heading', async ({ page }) => {
    await page.goto('/contact');

    await expect(
      page.getByRole('heading', { name: /Let's Plan Your/i }),
    ).toBeVisible();
    await expect(page.getByText('Adventure')).toBeVisible();
  });

  test('contact form fields display', async ({ page }) => {
    await page.goto('/contact');

    await expect(page.getByText('Send us a message')).toBeVisible();
    await expect(page.getByLabel('Full Name')).toBeVisible();
    await expect(page.getByLabel('Email Address')).toBeVisible();
    await expect(page.getByLabel('Phone Number')).toBeVisible();
    await expect(page.getByLabel('Your Message')).toBeVisible();
  });

  test('trek select dropdown has options', async ({ page }) => {
    await page.goto('/contact');

    const select = page.locator('select#trek');
    await expect(select).toBeVisible();

    // Check options exist
    const options = select.locator('option');
    const count = await options.count();
    expect(count, 'should have trek options + placeholder').toBeGreaterThanOrEqual(7);
  });

  test('Send Inquiry button displays', async ({ page }) => {
    await page.goto('/contact');

    await expect(
      page.getByRole('button', { name: 'Send Inquiry' }),
    ).toBeVisible();
  });

  test('contact info sidebar displays phone, email, office', async ({ page }) => {
    await page.goto('/contact');

    await expect(page.getByText('Get in Touch')).toBeVisible();
    await expect(page.getByText('treks@himalayan.in')).toBeVisible();
    await expect(page.getByText('+91 98765 43210')).toBeVisible();
    await expect(page.getByText('Dehradun, Uttarakhand')).toBeVisible();
  });

  test('office hours display', async ({ page }) => {
    await page.goto('/contact');

    await expect(page.getByText('Office Hours')).toBeVisible();
    await expect(page.getByText('Mon - Fri')).toBeVisible();
    await expect(page.getByText('9 AM - 7 PM IST')).toBeVisible();
  });

  test('submitting form shows success notification', async ({ page }) => {
    await page.goto('/contact');

    await page.getByLabel('Full Name').fill('Test User');
    await page.getByLabel('Email Address').fill('test@example.com');
    await page.getByLabel('Your Message').fill('I want to know more about Valley of Flowers trek.');
    await page.getByRole('button', { name: 'Send Inquiry' }).click();

    // Notification should appear
    await expect(page.getByText('Inquiry Sent!')).toBeVisible();
  });
});
