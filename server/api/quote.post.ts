import { Resend } from 'resend'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = await readBody<{
    name: string
    email: string
    company?: string
    service: string
    budget?: string
    timeline?: string
    message: string
    fax?: string
  }>(event)

  if (isSpam(event, body)) {
    return { success: true }
  }

  if (!body.name || !body.email || !body.service || !body.message) {
    throw createError({ statusCode: 400, statusMessage: 'Missing required fields' })
  }

  const resend = new Resend(config.resendApiKey)

  const { data, error } = await resend.emails.send({
    from: config.contactEmailFrom,
    to: config.contactEmailTo,
    subject: `[Quote Request] ${body.service} — ${body.name}${body.company ? ` (${body.company})` : ''}`,
    text: [
      `Name: ${body.name}`,
      `Email: ${body.email}`,
      `Company: ${body.company || 'N/A'}`,
      `Service: ${body.service}`,
      `Budget: ${body.budget || 'N/A'}`,
      `Timeline: ${body.timeline || 'N/A'}`,
      '',
      `Project Details:`,
      body.message,
    ].join('\n'),
  })

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message })
  }

  return { success: true }
})
