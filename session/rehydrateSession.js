/* Copyright 2013 - 2024 Waiterio LLC */
import {
  setAccessTokenCallbackForPushelloClient,
  setAccessTokenForPushelloClient,
} from '@pushello/client/accessToken.js'
import { setRefreshTokenForPushelloClient } from '@pushello/client/refreshToken.js'

import getAccessToken from './getAccessToken.js'
import getRefreshToken from './getRefreshToken.js'
import setAccessToken from './setAccessToken.js'

export default async function rehydrateSession() {
  const accessToken = getAccessToken()
  const refreshToken = getRefreshToken()

  setAccessTokenForPushelloClient(accessToken)
  setRefreshTokenForPushelloClient(refreshToken)
  setAccessTokenCallbackForPushelloClient(setAccessToken)
}
