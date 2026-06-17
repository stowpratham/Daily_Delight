import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  addAudit,
  createBooking,
  ensureDatabase,
  findOrCreateCustomer,
  getAvailableTables,
  readDb,
  summarizeAvailability,
  writeDb,
} from './database.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const port = Number(process.env.PORT || 4174)
const adminPin = process.env.ADMIN_PIN || 'daily123'

ensureDatabase()

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PATCH,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,X-Admin-Token',
  })
  res.end(JSON.stringify(data))
}

function sendText(res, status, text) {
  res.writeHead(status, {'Content-Type': 'text/plain'})
  res.end(text)
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on('data', (chunk) => {
      body += chunk
      if (body.length > 1_000_000) {
        reject(new Error('Request body too large'))
        req.destroy()
      }
    })
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {})
      } catch {
        reject(new Error('Invalid JSON'))
      }
    })
  })
}

function requireFields(payload, fields) {
  const missing = fields.filter((field) => !String(payload[field] || '').trim())
  return missing.length ? `${missing.join(', ')} required` : null
}

function getAdminAuthorized(req) {
  return req.headers['x-admin-token'] === 'owner-session'
}

function serveStatic(req, res) {
  if (!fs.existsSync(distDir)) {
    sendText(res, 404, 'Build the frontend first with npm.cmd run build.')
    return
  }

  const safePath = req.url === '/' ? '/index.html' : req.url.split('?')[0]
  const filePath = path.normalize(path.join(distDir, safePath))

  if (!filePath.startsWith(distDir)) {
    sendText(res, 403, 'Forbidden')
    return
  }

  const finalPath = fs.existsSync(filePath) && fs.statSync(filePath).isFile()
    ? filePath
    : path.join(distDir, 'index.html')

  const ext = path.extname(finalPath)
  const contentTypes = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
  }

  res.writeHead(200, {'Content-Type': contentTypes[ext] || 'application/octet-stream'})
  fs.createReadStream(finalPath).pipe(res)
}

async function handleApi(req, res, url) {
  if (req.method === 'OPTIONS') {
    sendJson(res, 200, { ok: true })
    return
  }

  if (url.pathname === '/api/health') {
    sendJson(res, 200, { ok: true, service: 'daily-delight-api' })
    return
  }

  if (url.pathname === '/api/config' && req.method === 'GET') {
    const db = readDb()
    sendJson(res, 200, { tables: db.tables, timeSlots: db.timeSlots })
    return
  }

  if (url.pathname === '/api/customers/login' && req.method === 'POST') {
    const payload = await readBody(req)
    const error = requireFields(payload, ['name', 'phone'])
    if (error) {
      sendJson(res, 400, { ok: false, message: error })
      return
    }

    const db = readDb()
    const customer = findOrCreateCustomer(db, payload)
    writeDb(db)
    sendJson(res, 200, { ok: true, customer })
    return
  }

  if (url.pathname === '/api/admin/login' && req.method === 'POST') {
    const payload = await readBody(req)
    if (payload.pin !== adminPin) {
      sendJson(res, 401, { ok: false, message: 'Wrong admin PIN.' })
      return
    }

    const db = readDb()
    addAudit(db, 'admin.login', { at: new Date().toISOString() })
    writeDb(db)
    sendJson(res, 200, { ok: true, admin: { name: 'Daily Delight Admin' }, token: 'owner-session' })
    return
  }

  if (url.pathname === '/api/availability' && req.method === 'GET') {
    const db = readDb()
    const date = url.searchParams.get('date') || ''
    const time = url.searchParams.get('time') || ''
    const guests = Number(url.searchParams.get('guests') || 1)
    sendJson(res, 200, {
      availableTables: getAvailableTables(db, date, time, guests),
      summary: summarizeAvailability(db, date),
    })
    return
  }

  if (url.pathname === '/api/bookings' && req.method === 'GET') {
    const db = readDb()
    const phone = url.searchParams.get('phone')
    const bookings = phone
      ? db.bookings.filter((booking) => booking.phone === phone)
      : db.bookings

    sendJson(res, 200, { bookings })
    return
  }

  if (url.pathname === '/api/bookings' && req.method === 'POST') {
    const payload = await readBody(req)
    const error = requireFields(payload, ['name', 'phone', 'guests', 'date', 'time'])
    if (error) {
      sendJson(res, 400, { ok: false, message: error })
      return
    }

    const db = readDb()
    const result = createBooking(db, payload)
    if (!result.ok) {
      sendJson(res, 409, result)
      return
    }

    writeDb(db)
    sendJson(res, 201, result)
    return
  }

  const statusMatch = url.pathname.match(/^\/api\/bookings\/([^/]+)\/status$/)
  if (statusMatch && req.method === 'PATCH') {
    if (!getAdminAuthorized(req)) {
      sendJson(res, 401, { ok: false, message: 'Admin login required.' })
      return
    }

    const payload = await readBody(req)
    const db = readDb()
    const booking = db.bookings.find((entry) => entry.id === statusMatch[1])

    if (!booking) {
      sendJson(res, 404, { ok: false, message: 'Booking not found.' })
      return
    }

    booking.status = payload.status
    booking.updatedAt = new Date().toISOString()
    addAudit(db, 'booking.status.updated', { bookingId: booking.id, status: payload.status })
    writeDb(db)
    sendJson(res, 200, { ok: true, booking, bookings: db.bookings })
    return
  }

  if (url.pathname === '/api/audit' && req.method === 'GET') {
    if (!getAdminAuthorized(req)) {
      sendJson(res, 401, { ok: false, message: 'Admin login required.' })
      return
    }

    const db = readDb()
    sendJson(res, 200, { auditLog: db.auditLog })
    return
  }

  sendJson(res, 404, { ok: false, message: 'API route not found.' })
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)

  try {
    if (url.pathname.startsWith('/api/')) {
      await handleApi(req, res, url)
      return
    }

    serveStatic(req, res)
  } catch (error) {
    sendJson(res, 500, { ok: false, message: error.message || 'Server error.' })
  }
})

server.listen(port, '127.0.0.1', () => {
  console.log(`Daily Delight API running at http://127.0.0.1:${port}`)
})
