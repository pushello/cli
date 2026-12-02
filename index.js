#!/usr/bin/env node
/* Copyright 2013 - 2024 Waiterio LLC */
import { existsSync, realpathSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

// Only parse argv when executed as the CLI binary — merely importing this file
// (e.g. another package resolving `pushello` in tests) must not read the host
// process's argv and process.exit on unrecognized commands.
if (
  process.argv[1] &&
  existsSync(process.argv[1]) &&
  import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
) {
  process.env.WAITERIO_ENV = process.env.WAITERIO_ENV || 'production'

  const { default: program } = await import('./program.js')

  program.parse(process.argv)
}
