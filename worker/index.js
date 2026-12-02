const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })
}

async function handleContactPost(request, env) {
  let payload
  try {
    payload = await request.json()
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload.' }, 400)
  }

  // Silent honeypot trap for automated spam bots
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return jsonResponse({ ok: true, id: 'accepted' }, 200)
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : ''
  const email = typeof payload.email === 'string' ? payload.email.trim() : ''
  const subject = typeof payload.subject === 'string' ? payload.subject.trim() : ''
  const message = typeof payload.message === 'string' ? payload.message.trim() : ''

  if (!name || name.length > 120) {
    return jsonResponse({ ok: false, error: 'Please provide a valid name (max 120 chars).' }, 400)
  }
  if (!email || email.length > 180 || !EMAIL_REGEX.test(email)) {
    return jsonResponse({ ok: false, error: 'Please provide a valid email address.' }, 400)
  }
  if (!subject || subject.length > 180) {
    return jsonResponse({ ok: false, error: 'Please provide a subject (max 180 chars).' }, 400)
  }
  if (!message || message.length > 5000) {
    return jsonResponse({ ok: false, error: 'Please enter a message (max 5,000 chars).' }, 400)
  }

  if (!env.RESEND_API_KEY) {
    return jsonResponse(
      { ok: false, error: 'Email service is not configured yet (missing RESEND_API_KEY).' },
      503,
    )
  }

  const toEmail = env.CONTACT_TO_EMAIL || 'rommelc.galarpe@gmail.com'
  const fromEmail = env.CONTACT_FROM_EMAIL || 'Rommel Portfolio <onboarding@resend.dev>'
  const timestamp = new Date().toISOString()

  const textBody = [
    'NEW PORTFOLIO TRANSMISSION',
    '==========================',
    `From:    ${name} <${email}>`,
    `Subject: ${subject}`,
    `Sent:    ${timestamp}`,
    '',
    'Message:',
    message,
  ].join('\n')

  const htmlBody = `
    <div style="font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; background:#100c18; color:#e7dff0; padding:24px; border-radius:12px; max-width:600px;">
      <div style="font-family: monospace; font-size:12px; color:#00dce6; letter-spacing:0.08em; text-transform:uppercase; margin-bottom:12px;">
        &gt; NEW PORTFOLIO TRANSMISSION // ROMMEL.DEV
      </div>
      <h2 style="margin:0 0 16px; color:#e3fdff; font-size:20px;">${escapeHtml(subject)}</h2>
      <table style="width:100%; border-collapse:collapse; margin-bottom:16px; font-size:14px;">
        <tr>
          <td style="padding:6px 0; color:#b9cacb; width:90px;">Sender</td>
          <td style="padding:6px 0; color:#e7dff0; font-weight:600;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding:6px 0; color:#b9cacb;">Reply-To</td>
          <td style="padding:6px 0;"><a href="mailto:${escapeHtml(email)}" style="color:#00f3ff;">${escapeHtml(email)}</a></td>
        </tr>
        <tr>
          <td style="padding:6px 0; color:#b9cacb;">Timestamp</td>
          <td style="padding:6px 0; font-family:monospace; color:#b9cacb; font-size:12px;">${escapeHtml(timestamp)}</td>
        </tr>
      </table>
      <div style="background:#1d1a26; border:1px solid #3a494b; border-left:3px solid #00f3ff; border-radius:8px; padding:16px; white-space:pre-wrap; line-height:1.6; font-size:14px; color:#e7dff0;">${escapeHtml(message)}</div>
    </div>
  `

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[rommel.dev] ${subject}`,
        text: textBody,
        html: htmlBody,
      }),
    })

    const resendData = await resendRes.json().catch(() => ({}))

    if (!resendRes.ok) {
      return jsonResponse(
        {
          ok: false,
          error: resendData.message || 'Upstream email gateway rejected the transmission.',
        },
        502,
      )
    }

    return jsonResponse({ ok: true, id: resendData.id || 'dispatched' }, 200)
  } catch {
    return jsonResponse({ ok: false, error: 'Network error reaching email gateway.' }, 502)
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (url.pathname === '/api/contact' && request.method === 'POST') {
      return handleContactPost(request, env)
    }

    if (url.pathname === '/api/contact') {
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405)
    }

    return env.ASSETS.fetch(request)
  },
}
