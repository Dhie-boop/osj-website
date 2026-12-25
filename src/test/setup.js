import * as matchers from '@testing-library/jest-dom/matchers'
import { cleanup } from '@testing-library/react'
import { afterEach, expect } from 'vitest'

// Register jest-dom matchers through vitest's own ESM `expect`. The
// '@testing-library/jest-dom/vitest' entry point loads vitest via CommonJS,
// which can produce a second runner instance and intermittent
// "failed to find the current suite" errors.
expect.extend(matchers)

afterEach(() => cleanup())

// jsdom does not implement these browser APIs used by layout helpers.
window.scrollTo = () => {}
Element.prototype.scrollIntoView = function scrollIntoView() {}
