export const customerSessionKey = 'dailyDelightCustomer'
export const adminSessionKey = 'dailyDelightAdmin'

async function api(path, options = {}) {
  const response = await fetch(`/api${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })
  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Request failed')
  }

  return data
}

function readSession(key) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : null
  } catch {
    return null
  }
}

function writeSession(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function getCustomerSession() {
  return readSession(customerSessionKey)
}

export function saveCustomerSession(customer) {
  writeSession(customerSessionKey, customer)
}

export function clearCustomerSession() {
  localStorage.removeItem(customerSessionKey)
}

export function getAdminSession() {
  return readSession(adminSessionKey)
}

export function saveAdminSession(admin) {
  writeSession(adminSessionKey, admin)
}

export function clearAdminSession() {
  localStorage.removeItem(adminSessionKey)
}

export function loginCustomer(payload) {
  return api('/customers/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function loginAdmin(pin) {
  return api('/admin/login', {
    method: 'POST',
    body: JSON.stringify({ pin }),
  })
}

export function getConfig() {
  return api('/config')
}

export function getAvailability({ date = '', time = '', guests = 1 } = {}) {
  const params = new URLSearchParams({ date, time, guests: String(guests) })
  return api(`/availability?${params.toString()}`)
}

export function getBookings(phone) {
  const query = phone ? `?${new URLSearchParams({ phone }).toString()}` : ''
  return api(`/bookings${query}`)
}

export function createBooking(payload) {
  return api('/bookings', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateBookingStatus(id, status, token) {
  return api(`/bookings/${id}/status`, {
    method: 'PATCH',
    headers: { 'X-Admin-Token': token },
    body: JSON.stringify({ status }),
  })
}

export function getAuditLog(token) {
  return api('/audit', {
    headers: { 'X-Admin-Token': token },
  })
}
