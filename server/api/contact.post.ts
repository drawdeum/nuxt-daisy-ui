import { Resend } from 'resend'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = await readBody<{
    name: string
    email: string
    phone?: string
    subject: string
    message: string
    fax?: string
  }>(event)

  if (isSpam(event, body)) {
    return { success: true }
  }

  if (!body.name || !body.email || !body.subject || !body.message) {
    throw createError({ statusCode: 400, statusMessage: 'Missing required fields' })
  }

  const resend = new Resend(config.resendApiKey)

  const { data, error } = await resend.emails.send({
    from: config.contactEmailFrom,
    to: config.contactEmailTo,
    subject: `[Contact Form] ${body.subject} — ${body.name}`,
    text: [
      `Name: ${body.name}`,
      `Email: ${body.email}`,
      `Phone: ${body.phone || 'N/A'}`,
      `Subject: ${body.subject}`,
      '',
      `Message:`,
      body.message,
    ].join('\n'),
  })

  if (error) {
    throw createError({ statusCode: 500, statusMessage: error.message })
  }

  return { success: true }
})
