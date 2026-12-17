import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Vasista Redesigned Static Site Verification', () => {
  test('Homepage follows required section order, facts, menu, and layout with zero console errors', async ({
    page,
    isMobile,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    const res = await page.goto('/');
    expect(res?.status()).toBe(200);

    // 1. Check no horizontal overflow on mobile or desktop
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);

    // 2. Check navigation menu items: Products, About, Resources, Contact
    if (isMobile) {
      const toggle = page.locator('#mobile-menu-toggle');
      await expect(toggle).toBeVisible();
      await toggle.click();
      const mobileNav = page.locator('#mobile-nav');
      await expect(mobileNav).toBeVisible();
      await expect(mobileNav.getByRole('link', { name: 'Products', exact: true })).toBeVisible();
      await expect(mobileNav.getByRole('link', { name: 'About', exact: true })).toBeVisible();
      await expect(mobileNav.getByRole('link', { name: 'Resources', exact: true })).toBeVisible();
      await expect(mobileNav.getByRole('link', { name: 'Contact', exact: true })).toBeVisible();
    } else {
      const primaryNav = page.getByRole('navigation', { name: 'Primary navigation' });
      await expect(primaryNav).toBeVisible();
      await expect(primaryNav.getByRole('button', { name: 'Products' })).toBeVisible();
      await expect(primaryNav.getByRole('link', { name: 'About' })).toBeVisible();
      await expect(primaryNav.getByRole('button', { name: 'Resources' })).toBeVisible();
      await expect(primaryNav.getByRole('link', { name: 'Contact' })).toBeVisible();
    }

    // 3. Verify strict homepage vertical section order:
    // Hero ("Schedule a Demo") -> 3 Product Lines -> 4 Key Metrics -> Client Logos -> Testimonials -> Contact
    const heroHeading = page.getByRole('heading', {
      level: 1,
      name: /Transforming the way dairy management works/i,
    });
    await expect(heroHeading).toBeVisible();

    const sectionOrder = await page.evaluate(() => {
      const main = document.getElementById('main-content');
      if (!main) return [];
      return Array.from(main.querySelectorAll(':scope > section')).map((sec) => {
        const h = sec.querySelector('h1, h2');
        return h?.textContent?.trim() ?? '';
      });
    });

    expect(sectionOrder.length).toBe(6);
    expect(sectionOrder[0]).toMatch(/Transforming the way dairy management works/i);
    expect(sectionOrder[1]).toMatch(/entire dairy supply chain/i);
    expect(sectionOrder[2]).toMatch(/Vasista Growth Metrics/i);
    expect(sectionOrder[3]).toMatch(/Trusted by dairy companies/i);
    expect(sectionOrder[4]).toMatch(/Hear it from our customers/i);
    expect(sectionOrder[5]).toMatch(/Use the Vasista advantage/i);

    // Check 3 product lines in exact order: Procurement, Milkosoft, Daily Orders
    const productTitles = await page
      .locator('#product-lines article h3')
      .allTextContents();
    expect(productTitles.map((t) => t.trim())).toEqual([
      'Procurement',
      'Milkosoft',
      'Daily Orders',
    ]);

    // Check 4 key metrics
    const metricsCount = await page.locator('[aria-labelledby="metrics-heading"] dl > div').count();
    expect(metricsCount).toBe(4);

    // Check 3 verified testimonials (and confirm critical BRAC quote is excluded)
    const testimonialCount = await page.locator('[aria-labelledby="testimonials-heading"] figure').count();
    expect(testimonialCount).toBe(3);
    await expect(page.locator('[aria-labelledby="testimonials-heading"]')).not.toContainText(
      'lack of development and release schedule'
    );

    expect(errors).toEqual([]);
  });

  test('Form validation catches invalid inputs and submits valid demo requests accessibly', async ({
    page,
  }) => {
    await page.goto('/contact/');

    const form = page.locator('#demo-form');
    await expect(form).toBeVisible();

    // Submit empty -> accessible validation messages
    await form.getByRole('button', { name: 'Schedule a Demo' }).click();
    await expect(page.locator('#demo-name')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#demo-name-err')).toContainText('Please enter your full name.');
    await expect(page.locator('#demo-email-err')).toContainText('Please enter a valid work email address.');
    await expect(page.locator('#demo-phone-err')).toContainText('Please enter a valid 10-digit mobile number.');

    // Fill valid inputs -> accessible confirmation status
    await page.locator('#demo-name').fill('Ramesh Gowda');
    await page.locator('#demo-email').fill('ramesh@nandini-example.in');
    await page.locator('#demo-phone').fill('9513252633');
    await page.locator('#demo-website').fill('Karnataka Dairy Co-op');
    await page.locator('#demo-message').fill('Interested in BMCU and Milkosoft demo.');
    await form.getByRole('button', { name: 'Schedule a Demo' }).click();

    const status = form.locator('[data-form-status]');
    await expect(status).toBeVisible();
    await expect(status).toContainText('Thank you!');
  });

  test('All internal navigation links, preserved canonical slugs, and PDF downloads resolve cleanly', async ({
    page,
    request,
  }) => {
    await page.goto('/');

    const hrefs = await page.evaluate(() =>
      Array.from(document.querySelectorAll('a[href]'))
        .map((a) => a.getAttribute('href') || '')
        .filter((h) => h.startsWith('/') && !h.startsWith('//'))
    );

    const keyPreservedUrls = [
      '/',
      '/about-vasista/',
      '/products/',
      '/resources/',
      '/contact/',
      '/procurement-management/',
      '/milk-billing-invoice-generation/',
      '/animal-health/',
      '/artificial-insemination/',
      '/bmcu-management/',
      '/tanker-receipts/',
      '/dairy-plant-management/',
      '/production-module/',
      '/stores-and-purchases/',
      '/fixed-asset-management/',
      '/asset-management/',
      '/hr/',
      '/accounting/',
      '/sales-and-distribution-management/',
      '/b2b-order-management/',
      '/d2c-order-management/',
      '/order-management-and-logistics/',
      '/field-force-automation/',
      '/sales-heat-maps/',
      '/crates-management/',
      '/vehicle-tracking/',
      '/distributor-management-system/',
      '/brochures/',
      '/blog/',
      '/blog/scaling/',
      '/blog/unlocking-business-success-with-critical-capabilities-for-supply-chain-planning-solutions/',
      '/blog/dailyorders/',
      '/blog/dairy-cloud-erp/',
      '/events/',
      '/ida-conference-2024/',
      '/member-of-ifcci/',
      '/world-milk-day-2024/',
      '/general-terms-and-conditions/',
      '/payments-terms-and-conditions/',
      '/refund-cancellation-return-shipping-policy/',
      '/dailyfarmpro-privacy-policy/',
      '/dailybiz-privacy-policy/',
      '/downloads/Distributor-Management-System-DMS.pdf',
    ];

    const uniquePaths = Array.from(
      new Set([...hrefs.map((h) => h.split('#')[0]).filter(Boolean), ...keyPreservedUrls])
    );

    for (const p of uniquePaths) {
      const resp = await request.get(p);
      expect(resp.status(), `Expected 200 for ${p}`).toBe(200);
    }
  });

  test('WCAG 2.1 AA accessibility scan passes with zero violations across key templates', async ({
    page,
  }) => {
    const samplePages = [
      '/',
      '/about-vasista/',
      '/procurement-management/',
      '/milk-billing-invoice-generation/',
      '/blog/scaling/',
      '/brochures/',
      '/events/',
      '/contact/',
      '/general-terms-and-conditions/',
    ];

    for (const route of samplePages) {
      await page.goto(route);
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(hasOverflow, `No horizontal overflow on ${route}`).toBe(false);

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      expect(
        results.violations.map((v) => `${route}: ${v.id} (${v.help})`),
        `Zero WCAG AA violations on ${route}`
      ).toEqual([]);
    }
  });
});
