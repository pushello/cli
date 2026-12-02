/* Copyright 2013 - 2026 Waiterio LLC */
import fs from 'node:fs'
import path from 'node:path'

import getProject from '@pushello/client/getProject.js'
import setFcmCredentials from '@pushello/client/setFcmCredentials.js'
import commander from 'commander'

import login from './login.js'
import isLoggedInSession from './session/isLoggedInSession.js'
import rehydrateSession from './session/rehydrateSession.js'

async function ensureLoggedIn() {
  await rehydrateSession()

  if (!isLoggedInSession()) {
    console.log('Please login first')
    await login()
    await rehydrateSession()
  }
}

function credentialsCommand() {
  const command = new commander.Command('credentials')
  command.description('manage push credentials for a project')

  // pushello credentials fcm <projectIdOrName> <path>
  command
    .command('fcm <projectIdOrName> <path>')
    .description(
      'upload FCM service account credentials (Firebase Admin SDK private key JSON)',
    )
    .action(async (projectIdOrName, filePath) => {
      try {
        await ensureLoggedIn()

        const project = await getProject(projectIdOrName)

        if (!project) {
          console.log(`Project not found: ${projectIdOrName}`)
          process.exit(1)
        }

        const fullPath = path.resolve(process.cwd(), filePath)

        if (!fs.existsSync(fullPath)) {
          console.log(`File not found: ${fullPath}`)
          process.exit(1)
        }

        const serviceAccount = JSON.parse(fs.readFileSync(fullPath, 'utf8'))

        await setFcmCredentials(project._id, serviceAccount)

        console.log(
          `Uploaded FCM credentials to ${project.name || project._id} (${project._id})`,
        )
      } catch (error) {
        console.log('error', error)
        process.exit(1)
      }
    })

  return command
}

export default credentialsCommand
