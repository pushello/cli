/* Copyright 2013 - 2024 Waiterio LLC */
import loginWithBrowser from '@monorepool/agentfirst/loginWithBrowser.js'
import loginWithDevice from '@monorepool/agentfirst/loginWithDevice.js'

import brand from './brand.js'
import getApiUrl from './getApiUrl.js'
import getAppUrl from './getAppUrl.js'
import packageJson from './package.json' with { type: 'json' }
import storeNewSession from './session/storeNewSession.js'

// The browser login opens app.pushello.com and also prints a one-time code,
// so the login can be approved from another device when this machine's
// browser is the wrong one. With `device`, only the code is offered: a link,
// a QR code and the code, and no browser is opened.
export default async function login({ device = false } = {}) {
  const options = {
    ...brand,
    appUrl: getAppUrl(),
    getApiUrl,
    binaryName: 'pushello',
    version: packageJson.version,
    session: { storeNewSession },
  }

  await (device ? loginWithDevice(options) : loginWithBrowser(options))
}
