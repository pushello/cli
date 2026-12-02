/* Copyright 2013 - 2024 Waiterio LLC */
import { inspect } from 'node:util'

import addProject from '@pushello/client/addProject.js'
import getProject from '@pushello/client/getProject.js'
import getProjects from '@pushello/client/getProjects.js'
import updateProject from '@pushello/client/updateProject.js'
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

function projectsCommand() {
  const command = new commander.Command('projects')
  command.description('manage projects')

  // pushello projects list
  command
    .command('list')
    .description('list projects')
    .action(async () => {
      try {
        await ensureLoggedIn()

        const projects = await getProjects()

        if (projects.length === 0) {
          console.log('No projects found')
        } else {
          console.log(`Found ${projects.length} project(s):`)
          projects.forEach((project, index) => {
            const name = project.name || project._id
            console.log(`${index + 1}. ${name} (${project._id})`)
          })
        }
      } catch (error) {
        console.log('error', error)
      }
    })

  // pushello projects get [projectIdOrName]
  command
    .command('get [projectIdOrName]')
    .description('get projects (raw JSON), or a single project by id or name')
    .action(async projectIdOrName => {
      try {
        await ensureLoggedIn()

        if (projectIdOrName) {
          const project = await getProject(projectIdOrName)

          if (project) {
            console.log(inspect(project, { colors: true, depth: null }))
          } else {
            console.log('Project not found')
          }
        } else {
          const projects = await getProjects()
          console.log(inspect(projects, { colors: true, depth: null }))
        }
      } catch (error) {
        console.log('error', error)
      }
    })

  // pushello projects create <name> [--id <id>]
  command
    .command('create <name>')
    .description('create a new project')
    .option(
      '--id <id>',
      'use a predetermined _id (24-char hex) instead of letting MongoDB assign one',
    )
    .action(async (name, options) => {
      try {
        await ensureLoggedIn()

        const body = { name }
        if (options.id) {
          body._id = options.id
        }

        const project = await addProject(body)

        console.log(`Created project: ${project.name || name} (${project._id})`)
      } catch (error) {
        console.log('error', error)
      }
    })

  command
    .command('update <projectIdOrName>')
    .description('update project branding')
    .option('--color-primary <hex>', 'set the primary brand color')
    .option('--color-secondary <hex>', 'set the secondary brand color')
    .action(async (projectIdOrName, options) => {
      try {
        await ensureLoggedIn()

        if (
          options.colorPrimary === undefined &&
          options.colorSecondary === undefined
        ) {
          console.log(
            'No updates specified. Use --color-primary or --color-secondary.',
          )
          return
        }

        const project = await getProject(projectIdOrName)
        if (!project) {
          console.log('Project not found')
          return
        }

        const updated = await updateProject({
          ...project,
          ...(options.colorPrimary === undefined
            ? {}
            : { colorPrimary: options.colorPrimary }),
          ...(options.colorSecondary === undefined
            ? {}
            : { colorSecondary: options.colorSecondary }),
        })
        console.log(`Updated project: ${updated.name || project.name}`)
      } catch (error) {
        console.log('error', error)
      }
    })

  return command
}

export default projectsCommand
