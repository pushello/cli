/* Copyright 2013 - 2026 Waiterio LLC */

// How the page the browser lands on after `pushello login` names this
// product. `colorPrimary` is `@pushello/shared/colorPrimary`, copied
// because a published CLI cannot depend on that private package;
// shell/__tests__/cliCallbackBrandFleet.test.js keeps the two in step.
export default { productName: 'Pushello', colorPrimary: '#5b58ff' }
