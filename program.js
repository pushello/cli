/* Copyright 2013 - 2024 Waiterio LLC */
import program from 'commander'

import credentialsCommand from './credentialsCommand.js'
import loginCommand from './loginCommand.js'
import logoutCommand from './logoutCommand.js'
import packageJson from './package.json' with { type: 'json' }
import projectsCommand from './projectsCommand.js'

program
  .description('pushello cli')
  .version(packageJson.version)
  .addCommand(loginCommand())
  .addCommand(logoutCommand())
  .addCommand(projectsCommand())
  .addCommand(credentialsCommand())

export default program
