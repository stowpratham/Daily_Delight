import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dataDir = path.join(__dirname, 'data')
const dbPath = path.join(dataDir, 'db.json')

export const timeSlots = ['09:00 AM', '12:00 PM', '03:00 PM', '06:00 PM', '08:00 PM']

export const tables = [
  { id: 'T1', label: 'Table 1', seats: 2 },
  { id: 'T2', label: 'Table 2', seats: 2 },
  { id: 'T3', label: 'Table 3', seats: 4 },
  { id: 'T4', label: 'Table 4', seats: 4 },
  { id: 'T5', label: 'Table 5', seats: 4 },
  { id: 'T6', label: 'Table 6', seats: 6 },
  { id: 'T7', label: 'Table 7', seats: 6 },
  { id: 'T8', label: 'Table 8', seats: 8 },
]

function defaultDb() {
  return {
    tables,
    timeSlots,
    customers: [],
    bookings: [],
    auditLog: [],
  }
}

export function ensureDatabase() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }

  if (!fs.existsSync(dbPath)) {
    writeDb(defaultDb())
  }
}

export function readDb() {
  ensureDatabase()
  try {
    return {
      ...defaultDb(),
      ...JSON.parse(fs.readFileSync(dbPath, 'utf8')),
    }
  } catch {
    const db = defaultDb()
    writeDb(db)
    return db
  }
}

export function writeDb(db) {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }

  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2))
}

export function addAudit(db, action, details = {}) {
  db.auditLog.unshift({
    id: `AUD-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
    action,
    details,
    createdAt: new Date().toISOString(),
  })
}

export function isTableBooked(bookings, date, time, tableId) {
  return bookings.some((booking) => (
    booking.date === date &&
    booking.time === time &&
    booking.tableId === tableId &&
    !['Cancelled', 'Rejected'].includes(booking.status)
  ))
}

export function getAvailableTables(db, date, time, guests) {
  const guestCount = Number(guests) || 1

  return db.tables.filter((table) => (
    table.seats >= guestCount &&
    (!date || !time || !isTableBooked(db.bookings, date, time, table.id))
  ))
}

export function summarizeAvailability(db, date) {
  return db.timeSlots.map((time) => {
    const bookedCount = db.tables.filter((table) => isTableBooked(db.bookings, date, time, table.id)).length
    return {
      time,
      bookedCount,
      availableCount: db.tables.length - bookedCount,
    }
  })
}

export function findOrCreateCustomer(db, { name, phone }) {
  const cleanPhone = String(phone || '').trim()
  const cleanName = String(name || '').trim()
  let customer = db.customers.find((entry) => entry.phone === cleanPhone)

  if (!customer) {
    customer = {
      id: `CUS-${Date.now()}`,
      name: cleanName,
      phone: cleanPhone,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    db.customers.unshift(customer)
    addAudit(db, 'customer.created', { customerId: customer.id, phone: cleanPhone })
  } else if (customer.name !== cleanName) {
    customer.name = cleanName
    customer.updatedAt = new Date().toISOString()
    addAudit(db, 'customer.updated', { customerId: customer.id, phone: cleanPhone })
  }

  return customer
}

export function createBooking(db, payload) {
  const table = getAvailableTables(db, payload.date, payload.time, payload.guests)[0]

  if (!table) {
    return { ok: false, message: 'No tables are available for that time. Please choose another slot.' }
  }

  const customer = findOrCreateCustomer(db, payload)
  const booking = {
    id: `DD-${Date.now()}`,
    customerId: customer.id,
    name: customer.name,
    phone: customer.phone,
    guests: Number(payload.guests),
    date: payload.date,
    time: payload.time,
    requests: String(payload.requests || '').trim(),
    status: 'Pending',
    tableId: table.id,
    tableLabel: table.label,
    tableSeats: table.seats,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  db.bookings.unshift(booking)
  addAudit(db, 'booking.created', { bookingId: booking.id, customerId: customer.id, tableId: table.id })
  return { ok: true, booking }
}
