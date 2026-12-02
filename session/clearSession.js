/* Copyright 2013 - 2024 Waiterio LLC */

import {
  setAccessTokenCallbackForPushelloClient,
  setAccessTokenForPushelloClient,
} from '@pushello/client/accessToken.js'
import { setRefreshTokenForPushelloClient } from '@pushello/client/refreshToken.js'

import localStorage from './localStorage.js'

export default function clearSession() {
  localStorage.clear()

  setAccessTokenCallbackForPushelloClient(null)

  setAccessTokenForPushelloClient(null)
  setRefreshTokenForPushelloClient(null)
}
