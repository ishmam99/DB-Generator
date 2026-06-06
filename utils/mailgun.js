// // utils/mailgun.js
// import mailgun from 'mailgun-js'

// const mg = mailgun({
//   apiKey: process.env.MAILGUN_API_KEY,
//   domain: process.env.MAILGUN_DOMAIN,
// })

// export async function sendEmail(to, subject, html) {
//   const data = {
//     from: 'your-email@example.com',
//     to,
//     subject,
//     html,
//   }

//   try {
//     await mg.messages().send(data)
//     console.log('Email sent successfully')
//   } catch (error) {
//     console.error('Error sending email', error)
//     throw error
//   }
// }
