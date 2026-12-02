/* Copyright 2013 - 2024 Waiterio LLC */
import commander from 'commander'

import getAppUrl from './getAppUrl.js'
import login from './login.js'

function loginCommand() {
  const command = new commander.Command('login')
  command.option(
    '--device',
    `log in from another device: approve a one-time code on ${getAppUrl().replace(/^https?:\/\//, '')} from a phone or computer (shows a link and a QR code)`,
  )
  command.action(async options => {
    try {
      console.log('login')

      await login({ device: Boolean(options.device) })

      console.log('logged in')
    } catch (error) {
      console.log('error', error)
    }
  })

  return command
}

export default loginCommand
