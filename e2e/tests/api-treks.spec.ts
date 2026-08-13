import { test, expect } from '@playwright/test';

test.describe('Trek API — Listing & Filtering', () => {
  test('GET /api/treks returns 6 published treks', async ({ request }) => {
    const res = await request.get('/api/treks');
    expect(res.status(), 'should return 200').toBe(200);

    const body = await res.json();
    expect(body.success, 'response.success should be true').toBe(true);
    expect(body.data, 'response.data should exist').toBeDefined();

    const treks = body.data.treks;
    expect(Array.isArray(treks), 'treks should be an array').toBe(true);
    expect(treks.length, 'should have 6 treks').toBe(6);

    // Verify each trek has required fields
    const requiredFields = [
      'slug', 'name', 'region', 'state', 'duration_days',
      'difficulty_level', 'max_altitude', 'cover_image_url',
      'short_description', 'cost_inr', 'best_season',
    ];
    for (const trek of treks) {
      for (const field of requiredFields) {
        expect(trek[field], `trek "${trek.slug}" should have field "${field}"`).toBeDefined();
      }
    }
  });

  test('GET /api/treks returns the expected trek slugs', async ({ request }) => {
    const res = await request.get('/api/treks');
    const body = await res.json();
    const slugs = body.data.treks.map((t: any) => t.slug).sort();

    expect(slugs).toEqual([
      'hampta-pass',
      'kedarkantha',
      'nag-tibba',
      'roopkund',
      'triund',
      'valley-of-flowers',
    ]);
  });

  test('GET /api/treks?difficulty=Easy returns only Easy treks', async ({ request }) => {
    const res = await request.get('/api/treks?difficulty=Easy');
    expect(res.status()).toBe(200);

    const body = await res.json();
    const treks = body.data.treks;

    expect(treks.length, 'should return Easy treks only').toBeGreaterThanOrEqual(1);
    for (const trek of treks) {
      expect(trek.difficulty_level, `trek "${trek.slug}" should be Easy`).toBe('Easy');
    }
    const slugs = treks.map((t: any) => t.slug).sort();
    expect(slugs).toContain('nag-tibba');
    expect(slugs).toContain('triund');
    expect(slugs).toContain('kedarkantha');
  });

  test('GET /api/treks?difficulty=Moderate returns only Moderate treks', async ({ request }) => {
    const res = await request.get('/api/treks?difficulty=Moderate');
    const body = await res.json();
    const treks = body.data.treks;

    for (const trek of treks) {
      expect(trek.difficulty_level).toBe('Moderate');
    }
    expect(treks.map((t: any) => t.slug).sort()).toEqual(['hampta-pass', 'valley-of-flowers']);
  });

  test('GET /api/treks?duration=1d returns only 1-day treks', async ({ request }) => {
    const res = await request.get('/api/treks?duration=1d');
    expect(res.status()).toBe(200);

    const body = await res.json();
    const treks = body.data.treks;

    for (const trek of treks) {
      expect(trek.duration_days, `trek "${trek.slug}" should be 1 day`).toBe(1);
    }
    const slugs = treks.map((t: any) => t.slug).sort();
    expect(slugs).toEqual(['nag-tibba', 'triund']);
  });

  test('GET /api/treks?duration=multi returns only 5+ day treks', async ({ request }) => {
    const res = await request.get('/api/treks?duration=multi');
    const body = await res.json();
    const treks = body.data.treks;

    for (const trek of treks) {
      expect(trek.duration_days, `trek "${trek.slug}" should be 5+ days`).toBeGreaterThanOrEqual(5);
    }
  });

  test('GET /api/treks?difficulty=Difficult&duration=multi applies both filters', async ({ request }) => {
    const res = await request.get('/api/treks?difficulty=Difficult&duration=multi');
    const body = await res.json();
    const treks = body.data.treks;

    for (const trek of treks) {
      expect(trek.difficulty_level).toBe('Difficult');
      expect(trek.duration_days).toBeGreaterThanOrEqual(5);
    }
  });
});

test.describe('Trek API — Detail', () => {
  test('GET /api/treks/valley-of-flowers returns full trek + related', async ({ request }) => {
    const res = await request.get('/api/treks/valley-of-flowers');
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(body.success).toBe(true);

    const { trek, related } = body.data;

    // Basic fields
    expect(trek.slug).toBe('valley-of-flowers');
    expect(trek.name).toBe('Valley of Flowers Trek');
    expect(trek.difficulty_level).toBe('Moderate');
    expect(trek.duration_days).toBe(6);
    expect(trek.cost_inr).toBe(10500);

    // Rich content arrays
    expect(trek.itinerary, 'should have 6 itinerary days').toHaveLength(6);
    expect(trek.highlights, 'should have 4 highlights').toHaveLength(4);
    expect(trek.why_join, 'should have 4 why_join reasons').toHaveLength(4);

    // Each itinerary day should have proper structure
    for (const day of trek.itinerary) {
      expect(day.day, 'day should have a day number').toBeDefined();
      expect(day.title, 'day should have a title').toBeDefined();
      expect(day.description, 'day should have a description').toBeDefined();
      expect(day.distance, 'day should have distance').toBeDefined();
      expect(day.altitude, 'day should have altitude').toBeDefined();
    }

    // Related treks
    expect(related, 'should have related treks').toHaveLength(3);
    const relatedSlugs = related.map((t: any) => t.slug);
    expect(relatedSlugs, 'related should not include current trek').not.toContain('valley-of-flowers');
  });

  test('GET /api/treks/nonexistent returns 404', async ({ request }) => {
    const res = await request.get('/api/treks/nonexistent');
    expect(res.status(), 'should return 404').toBe(404);

    const body = await res.json();
    expect(body.success, 'should have success: false').toBe(false);
    expect(body.error, 'should have error message').toBeDefined();
  });
});
