﻿﻿﻿﻿﻿export const escapeHtml = (str) => {
  if (!str) return ''
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
    '/': '&#x2F;'
  }
  return str.replace(/[&<>"'\/]/g, m => map[m])
}

export const sanitizeContent = (content) => {
  return escapeHtml(content).replace(/\n/g, '<br>')
}

export const stripTags = (str) => {
  if (!str) return ''
  return str.replace(/<[^>]*>/g, '')
}

export const maskPhone = (phone) => {
  if (!phone) return ''
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '****')
}

export const maskEmail = (email) => {
  if (!email) return ''
  const [name, domain] = email.split('@')
  if (name.length <= 2) return email
  return name[0] + '*'.repeat(name.length - 1) + '@' + domain
}
