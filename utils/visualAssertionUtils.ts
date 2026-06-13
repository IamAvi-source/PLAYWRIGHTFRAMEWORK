import { expect, type Locator } from '@playwright/test';

type SnapshotName = string | ReadonlyArray<string>;

type ScreenshotOptions = {
  animations?: 'disabled' | 'allow';
  caret?: 'hide' | 'initial';
  mask?: Locator[];
  maskColor?: string;
  maxDiffPixelRatio?: number;
  maxDiffPixels?: number;
  threshold?: number;
  timeout?: number;
  stylePath?: string | string[];
  scale?: 'css' | 'device';
  omitBackground?: boolean;
};

type VisualAssertionOptions = {
  soft?: boolean;
  visibleTimeout?: number;
  screenshotOptions?: ScreenshotOptions;
};

export const DEFAULT_SCREENSHOT_OPTIONS = {
  animations: 'disabled',
  caret: 'hide',
  maxDiffPixelRatio: 0.01,
  timeout: 15000,
} as const;

/**
 * Selects soft or hard Playwright assertions based on options.
 */
export function getVisualAssertion(options: VisualAssertionOptions = {}) {
  return options.soft !== false ? expect.soft : expect;
}

/**
 * Builds screenshot assertion options by merging defaults with overrides.
 */
export function getScreenshotOptions(overrides: ScreenshotOptions = {}) {
  return {
    ...DEFAULT_SCREENSHOT_OPTIONS,
    ...overrides,
  };
}

/**
 * Ensures a target is visible, then performs a screenshot comparison.
 */
export async function expectVisibleAndScreenshot(
  target: Locator,
  snapshotName: SnapshotName,
  options: VisualAssertionOptions = {}
) {
  const assertion = getVisualAssertion(options);
  const screenshotOptions = getScreenshotOptions(options.screenshotOptions);
  const visibleTimeout = options.visibleTimeout ?? screenshotOptions.timeout;

  await assertion(target).toBeVisible({ timeout: visibleTimeout });
  await assertion(target).toHaveScreenshot(snapshotName, screenshotOptions);
}
