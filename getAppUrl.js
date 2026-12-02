/* Copyright 2013 - 2026 Waiterio LLC */

// The app the browser login opens and a login from another device is
// approved on: PUSHELLO_APP_URL overrides, production otherwise.
export default function getAppUrl() {
  return process.env.PUSHELLO_APP_URL || 'https://app.pushello.com'
}
