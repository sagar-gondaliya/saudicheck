#!/usr/bin/env node
/**
 * Runs PACC sync at 09:00 and 13:00 Europe/London (BST in summer, GMT in winter).
 * Keep this process running (or install via launchd / cron).
 *
 * Usage: node scripts/pacc-scheduler.mjs
 */
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const logFile = path.join(root, 'scripts/.pacc-sync.log')
const stampFile = path.join(root, 'scripts/.pacc-last-slots.json')
const SLOTS = ['09:00', '13:00']

function londonParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date)
  const get = (type) => parts.find((p) => p.type === type)?.value
  const hour = get('hour') === '24' ? '00' : get('hour')
  return {
    date: `${get('year')}-${get('month')}-${get('day')}`,
    time: `${hour}:${get('minute')}`,
  }
}

function log(line) {
  const msg = `[${new Date().toISOString()}] ${line}`
  console.log(msg)
  fs.appendFileSync(logFile, msg + '\n')
}

function loadStamps() {
  try {
    return JSON.parse(fs.readFileSync(stampFile, 'utf8'))
  } catch {
    return {}
  }
}

function saveStamps(stamps) {
  fs.writeFileSync(stampFile, JSON.stringify(stamps, null, 2) + '\n')
}

function runSync() {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [path.join(__dirname, 'sync-pacc.mjs')], {
      cwd: root,
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    let out = ''
    child.stdout.on('data', (d) => {
      out += d
      process.stdout.write(d)
    })
    child.stderr.on('data', (d) => {
      out += d
      process.stderr.write(d)
    })
    child.on('close', (code) => {
      fs.appendFileSync(logFile, out)
      if (code === 0) resolve()
      else reject(new Error(`sync exited ${code}`))
    })
  })
}

async function maybeRun() {
  const { date, time } = londonParts()
  if (!SLOTS.includes(time)) return

  const stamps = loadStamps()
  const key = `${date}T${time}`
  if (stamps[key]) return

  log(`Slot ${time} Europe/London — starting sync`)
  try {
    await runSync()
    stamps[key] = new Date().toISOString()
    // keep last ~14 days of stamps
    const cutoff = Date.now() - 14 * 24 * 60 * 60 * 1000
    for (const k of Object.keys(stamps)) {
      if (new Date(stamps[k]).getTime() < cutoff) delete stamps[k]
    }
    saveStamps(stamps)
    log(`Slot ${time} completed`)
  } catch (err) {
    log(`Slot ${time} failed: ${err.message || err}`)
  }
}

log('PACC scheduler started — 09:00 & 13:00 Europe/London')
log(`Current London time: ${londonParts().date} ${londonParts().time}`)
await maybeRun()
setInterval(() => {
  maybeRun().catch((err) => log(`tick error: ${err.message || err}`))
}, 30 * 1000)
