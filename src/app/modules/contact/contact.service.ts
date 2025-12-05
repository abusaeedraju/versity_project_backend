
import nodemailer from "nodemailer";
export const createContact = async (
    payload: {name: string, email: string,subject: string,message: string}
) => {

  const adminEmail = "info@techon345.com";
  const companyName = "TechON";

  const transporter = nodemailer.createTransport({
    host: "smtp.hostinger.com",
    port: 465, // or 587
    secure: true, // true for 465, false for 587
    auth: {
      user: "info@techon345.com",
      pass: "EgriEdit11!!..", // the mailbox password from hPanel
    },
  });

  // Set up email data
  const mailOptions = {
    from: `"TechON"<${adminEmail}>`, // Sender address
    to: payload.email, // List of receivers
    subject: `${payload.subject}`, // Subject line
    // text: `Your OTP code is ${otp}` // Plain text body
    html: `
      <!-- Email Card -->
<div style="font-family: Arial, sans-serif; max-width: 500px; margin: 20px auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background-color: #eef6ff; text-align: center;">
  <span style="font-size: 18px; font-weight: bold; color: #2c3e50;">
    From: ${payload.email}
  </span>
</div>

<!-- Message Card -->
<div style="font-family: Arial, sans-serif; max-width: 500px; margin: 20px auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; background-color: #f9f9f9;">
  <!-- Subject -->
  <h2 style="font-size: 20px; color: #333; margin-bottom: 15px;">
    ${payload.subject}
  </h2>

  <!-- Message -->
  <p style="font-size: 16px; color: #555; line-height: 1.5;">
    ${payload.message}
  </p>
</div>

 `, // HTML body
  };

  // Send mail with defined transport object
  await transporter.sendMail(mailOptions);
};
