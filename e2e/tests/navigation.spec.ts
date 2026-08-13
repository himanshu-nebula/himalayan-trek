import { test, expect } from '@playwright/test';

test.describe('Navigation — Navbar', () => {
  test('logo and brand text display', async ({ page }) => {
    await page.goto('/');

    // The brand text appears in both navbar and footer
    const brandText = page.locator('nav').getByText('Himalayan Treks');
    await expect(brandText).toBeVisible();
  });

  test('nav links are present and correct', async ({ page }) => {
    await page.goto('/');
    const nav = page.locator('nav');

    const homeLink = nav.getByRole('link', { name: 'Home', exact: true });
    await expect(homeLink).toBeVisible();
    await expect(homeLink).toHaveAttribute('href', '/');

    const allTreksLink = nav.getByRole('link', { name: 'All Treks', exact: true });
    await expect(allTreksLink).toBeVisible();
    await expect(allTreksLink).toHaveAttribute('href', '/treks');

    const aboutLink = nav.getByRole('link', { name: 'About', exact: true });
    await expect(aboutLink).toBeVisible();
    await expect(aboutLink).toHaveAttribute('href', '/about');

    const contactLink = nav.getByRole('link', { name: 'Contact', exact: true });
    await expect(contactLink).toBeVisible();
    await expect(contactLink).toHaveAttribute('href', '/contact');
  });

  test('Login and Sign Up buttons present', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('link', { name: 'Login' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sign Up' })).toBeVisible();
  });

  test('Login button links to /auth/login', async ({ page }) => {
    await page.goto('/');
    const loginLink = page.getByRole('link', { name: 'Login' });
    await expect(loginLink).toHaveAttribute('href', '/auth/login');
  });

  test('Sign Up button links to /auth/register', async ({ page }) => {
    await page.goto('/');
    const signUpLink = page.getByRole('link', { name: 'Sign Up' });
    await expect(signUpLink).toHaveAttribute('href', '/auth/register');
  });

  test('clicking All Treks navigates to /treks', async ({ page }) => {
    await page.goto('/');
    await page.locator('nav').getByRole('link', { name: 'All Treks', exact: true }).click();
    await expect(page).toHaveURL(/\/treks$/);
  });

  test('clicking About navigates to /about', async ({ page }) => {
    await page.goto('/');
    await page.locator('nav').getByRole('link', { name: 'About', exact: true }).click();
    await expect(page).toHaveURL(/\/about$/);
  });

  test('clicking logo navigates to home', async ({ page }) => {
    await page.goto('/treks');
    // The logo link contains the SVG + brand text
    await page.locator('nav a[href="/"]').first().click();
    await expect(page).toHaveURL(/\/$/);
  });
});

test.describe('Navigation — Footer', () => {
  test('footer brand and links display', async ({ page }) => {
    await page.goto('/');

    // Footer headings
    await expect(page.locator('footer').getByText('Treks')).toBeVisible();
    await expect(page.locator('footer').getByText('Company')).toBeVisible();
    await expect(page.locator('footer').getByText('Resources')).toBeVisible();
  });

  test('footer trek links navigate correctly', async ({ page }) => {
    await page.goto('/');

    // Check "Day Treks" link
    const dayTreksLink = page.locator('footer').getByRole('link', { name: 'Day Treks' });
    await expect(dayTreksLink).toHaveAttribute('href', '/treks?duration=1d');
  });

  test('footer About Us link navigates correctly', async ({ page }) => {
    await page.goto('/');

    const aboutUsLink = page.locator('footer').getByRole('link', { name: 'About Us' });
    await expect(aboutUsLink).toHaveAttribute('href', '/about');
  });

  test('footer copyright text displays', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('footer').getByText(/All rights reserved/)).toBeVisible();
  });
});
