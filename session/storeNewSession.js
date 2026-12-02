/* Copyright 2013 - 2024 Waiterio LLC */
import {
  setAccessTokenCallbackForPushelloClient,
  setAccessTokenForPushelloClient,
} from '@pushello/client/accessToken.js'
import { setRefreshTokenForPushelloClient } from '@pushello/client/refreshToken.js'

import setAccessToken from './setAccessToken.js'
import setRefreshToken from './setRefreshToken.js'

export default async function storeNewSession({ accessToken, refreshToken }) {
  try {
    setAccessToken(accessToken)
    setRefreshToken(refreshToken)

    setAccessTokenForPushelloClient(accessToken, setAccessToken)
    setRefreshTokenForPushelloClient(refreshToken, setRefreshToken)
    setAccessTokenCallbackForPushelloClient(setAccessToken)

    return true
  } catch (error) {
    console.error('error', error)
    throw error
  }
}
