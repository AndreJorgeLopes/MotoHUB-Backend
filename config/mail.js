module.exports = {
    host: "smtp-pt.securemail.pro",
    secure: true,
    auth: {
      user: 'general@motohub.pt',
      pass: process.env.MAIL_PASSWORD,
    },
    tls: {
      rejectUnauthorized: false
    }
}