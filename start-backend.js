#!/usr/bin/env node

import { spawn } from 'child_process'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

console.log('🚀 Starting Thyla Social Management Backend...')

const server = spawn('node', ['server/index.js'], {
  cwd: __dirname,
  env: { ...process.env, PORT: 3002 },
  stdio: 'inherit'
})

server.on('error', (err) => {
  console.error('❌ Failed to start server:', err)
  process.exit(1)
})

server.on('close', (code) => {
  console.log(`🛑 Server exited with code ${code}`)
  process.exit(code)
})

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...')
  server.kill('SIGINT')
})

process.on('SIGTERM', () => {
  console.log('\n🛑 Shutting down server...')
  server.kill('SIGTERM')
})
