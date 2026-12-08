import { test, expect } from '@playwright/test'

test.describe('Navbar Dropdown Behavior', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.setViewportSize({ width: 1280, height: 720 })
    await page.waitForLoadState('networkidle')
  })

  test('clicking another dropdown closes the first one', async ({ page }) => {
    const desktopNav = page.locator('.navbar-center')
    
    await desktopNav.locator('summary').filter({ hasText: 'Services' }).waitFor({ state: 'visible' })
    await desktopNav.locator('summary').filter({ hasText: 'Services' }).click()
    
    const servicesDetails = desktopNav.locator('details').filter({ hasText: 'Services' }).first()
    await expect(servicesDetails).toHaveAttribute('open', '')
    
    await desktopNav.locator('summary').filter({ hasText: 'Solutions' }).click()
    
    await expect(servicesDetails).not.toHaveAttribute('open', '')
    const solutionsDetails = desktopNav.locator('details').filter({ hasText: 'Solutions' }).first()
    await expect(solutionsDetails).toHaveAttribute('open', '')
  })

  test('clicking outside dropdown closes it', async ({ page }) => {
    const desktopNav = page.locator('.navbar-center')
    
    await desktopNav.locator('summary').filter({ hasText: 'Services' }).waitFor({ state: 'visible' })
    await desktopNav.locator('summary').filter({ hasText: 'Services' }).click()
    
    const servicesDetails = desktopNav.locator('details').filter({ hasText: 'Services' }).first()
    await expect(servicesDetails).toHaveAttribute('open', '')
    
    await page.locator('section').first().click({ force: true })
    
    await expect(servicesDetails).not.toHaveAttribute('open', '')
  })
})
