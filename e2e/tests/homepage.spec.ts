import { test, expect } from '@playwright/test';

test.describe('Homepage — Hero Section', () => {
  test('displays hero with heading, description, CTA buttons, and stats', async ({ page }) => {
    await page.goto('/');

    // Hero heading
    await expect(
      page.getByRole('heading', { name: /Walk Among/i }),
    ).toBeVisible();
    await expect(page.getByText('Flowers & Peaks')).toBeVisible();

    // Explore Treks button links to /treks
    const exploreBtn = page.getByRole('link', { name: 'Explore Treks' });
    await expect(exploreBtn).toBeVisible();
    await expect(exploreBtn).toHaveAttribute('href', '/treks');

    // Stats bar
    await expect(page.getByText('6+')).toBeVisible();
    await expect(page.getByText('Iconic Trails')).toBeVisible();
    await expect(page.getByText('14,400ft')).toBeVisible();
    await expect(page.getByText('500+')).toBeVisible();
    await expect(page.getByText('Happy Trekkers')).toBeVisible();
  });

  test('hero image (background) is present and loads', async ({ page }) => {
    await page.goto('/');
    const heroImg = page.getByRole('img', { name: 'Valley of Flowers Himalayan meadow' });
    await expect(heroImg).toBeVisible();
    const src = await heroImg.getAttribute('src');
    expect(src, 'hero image should have a src').toBeTruthy();
  });

  test('Featured Trek button links to valley-of-flowers', async ({ page }) => {
    await page.goto('/');
    const featuredLink = page.getByRole('link', { name: 'Featured Trek' });
    await expect(featuredLink).toBeVisible();
    await expect(featuredLink).toHaveAttribute('href', '/treks/valley-of-flowers');
  });
});

test.describe('Homepage — Filter Chips', () => {
  test('duration chips link to /treks with correct params', async ({ page }) => {
    await page.goto('/');

    // Duration chips
    const chip1d = page.getByRole('link', { name: '1 Day Treks' });
    await expect(chip1d).toBeVisible();
    await expect(chip1d).toHaveAttribute('href', '/treks?duration=1d');

    const chipWeekend = page.getByRole('link', { name: 'Weekend (2D)' });
    await expect(chipWeekend).toHaveAttribute('href', '/treks?duration=2d');
  });

  test('difficulty chips link to /treks with correct params', async ({ page }) => {
    await page.goto('/');

    const easyChip = page.getByRole('link', { name: 'Easy', exact: true });
    await expect(easyChip).toBeVisible();
    await expect(easyChip).toHaveAttribute('href', '/treks?difficulty=Easy');

    const moderateChip = page.getByRole('link', { name: 'Moderate', exact: true });
    await expect(moderateChip).toHaveAttribute('href', '/treks?difficulty=Moderate');
  });
});

test.describe('Homepage — Featured Trek Section', () => {
  test('shows featured trek with badges, price, and details button', async ({ page }) => {
    await page.goto('/');

    // Section heading
    await expect(page.getByText('Trek of the Season')).toBeVisible();

    // Featured trek name (use h2 to avoid matching h3 trek card title)
    await expect(
      page.locator('h2', { hasText: 'Valley of Flowers Trek' }),
    ).toBeVisible();

    // Price badge
    await expect(page.getByText('Starting from')).toBeVisible();
    // cost_inr is 10500 → ₹10,500
    await expect(page.getByText(/10[,.]?500/)).toBeVisible();

    // View Full Details button
    const detailsBtn = page.getByRole('link', { name: 'View Full Details' });
    await expect(detailsBtn).toBeVisible();
    await expect(detailsBtn).toHaveAttribute('href', '/treks/valley-of-flowers');
  });
});

test.describe('Homepage — Popular Treks Grid', () => {
  test('displays trek cards in popular grid', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText('Popular Adventures')).toBeVisible();
    await expect(page.getByText('Choose Your Next Expedition')).toBeVisible();

    // Each card has a "View Trek" link
    const viewTrekLinks = page.getByRole('link', { name: /View Trek/i });
    await expect(viewTrekLinks.first()).toBeVisible();
    const count = await viewTrekLinks.count();
    expect(count, 'should show at least 1 trek card').toBeGreaterThanOrEqual(1);
  });

  test('View All Treks link exists', async ({ page }) => {
    await page.goto('/');
    const viewAll = page.getByRole('link', { name: 'View All Treks' }).first();
    await expect(viewAll).toBeVisible();
    await expect(viewAll).toHaveAttribute('href', '/treks');
  });
});

test.describe('Homepage — Why Join Us Band', () => {
  test('displays 4 feature cards', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText('Why Trek With Us')).toBeVisible();
    await expect(page.getByText('We Make the Himalayas Accessible')).toBeVisible();

    await expect(page.getByText('Certified Guides')).toBeVisible();
    await expect(page.getByText('Safety First')).toBeVisible();
    await expect(page.getByText('All Inclusive')).toBeVisible();
    await expect(page.getByText('Eco-Conscious')).toBeVisible();
  });
});

test.describe('Homepage — CTA Section', () => {
  test('displays CTA with heading and button', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { name: 'Ready for the Adventure of a Lifetime?' }),
    ).toBeVisible();

    const browseBtn = page.getByRole('link', { name: 'Browse All Treks' });
    await expect(browseBtn).toBeVisible();
    await expect(browseBtn).toHaveAttribute('href', '/treks');
  });
});
