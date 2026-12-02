/* Copyright 2013 - 2026 Waiterio LLC */

// The API a login from another device talks to: PUSHELLO_API_URL overrides,
// production otherwise.
export default function getApiUrl() {
  return process.env.PUSHELLO_API_URL || 'https://api.pushello.com'
}
