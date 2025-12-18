import  transporter  from "../services/emailTransporter.js";
import fs from "fs";
import path from "path";

export const sendEmail = async (to, subject, code, expiry, name) => {
  const filePath = path.join(process.cwd(), "src", "templates", "recoveryEmailTemplate.html");

  let html = fs.readFileSync(filePath, "utf-8");

  html = html.replace(/{{code}}/g, code).replace(/{{expiry}}/g, expiry).replace(/{{name}}/g, name);


  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject,
    html,
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    throw new Error(error.message);
  }
};