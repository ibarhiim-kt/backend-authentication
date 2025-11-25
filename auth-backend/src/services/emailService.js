// import nodemailer from 'nodemailer';
// import dotenv from 'dotenv';
// dotenv.config();

// const transporter = nodemailer.createTransport({
//   host: process.env.SMTP_HOST,
//   port: Number(process.env.SMTP_PORT),
//   auth: {
//     user: process.env.SMTP_USER,
//     pass: process.env.SMTP_PASS
//   }
// });

// export const sendMagicLink = async (toEmail, link) => {
//   await transporter.sendMail({
//     from: process.env.SMTP_USER,
//     to: toEmail,
//     subject: 'Your Magic Login Link',
//     html: `<p>Click <a href="${link}">here</a> to login. This link expires in 15 minutes.</p>`
//   });
// };
