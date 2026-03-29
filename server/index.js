const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
app.use(cors());
app.use(express.json());

// ── Gmail Configuration ──────────────────────────────────────────
const GMAIL_USER = 'birthdaybonkersenquiry@gmail.com';
const GMAIL_APP_PASSWORD = 'kfotofdwgxrypaxn'; // Replace this!

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: GMAIL_USER,
    pass: GMAIL_APP_PASSWORD,
  },
});

// ── Contact Form Endpoint ────────────────────────────────────────
app.post('/api/contact', async (req, res) => {
  const { name, email, phone, eventType, message } = req.body;

  if (!name || !email || !eventType) {
    return res.status(400).json({ success: false, error: 'Missing required fields' });
  }

  const mailOptions = {
    from: `"Birthday Bonkers Website" <${GMAIL_USER}>`,
    to: GMAIL_USER,
    subject: `🎉 New Enquiry — ${eventType} | ${name}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #e5e0db; border-radius: 12px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #1a3a6b, #2a5298); padding: 32px 40px;">
          <h1 style="margin: 0; font-size: 2rem; letter-spacing: 2px; color: #ffffff;">
            Birthday<span style="color: #e8bfc2;">Bonkers</span>
          </h1>
          <p style="margin: 6px 0 0; color: rgba(255,255,255,0.65); font-size: 0.85rem; letter-spacing: 1px; text-transform: uppercase;">
            New Enquiry Received
          </p>
        </div>
        <div style="padding: 36px 40px; background: #faf6f2;">
          <h2 style="margin: 0 0 24px; font-size: 1.3rem; color: #111827;">🎊 Someone wants to party with you!</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 12px 16px; background: #fff; border: 1px solid #e5e0db; font-size: 0.75rem; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: #6b7280; width: 140px;">Name</td>
              <td style="padding: 12px 16px; background: #fff; border: 1px solid #e5e0db; border-left: none; font-size: 1rem; color: #111827;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; background: #f9f9f9; border: 1px solid #e5e0db; border-top: none; font-size: 0.75rem; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: #6b7280;">Email</td>
              <td style="padding: 12px 16px; background: #f9f9f9; border: 1px solid #e5e0db; border-top: none; border-left: none; font-size: 1rem; color: #111827;"><a href="mailto:${email}" style="color: #1a3a6b;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; background: #fff; border: 1px solid #e5e0db; border-top: none; font-size: 0.75rem; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: #6b7280;">Phone</td>
              <td style="padding: 12px 16px; background: #fff; border: 1px solid #e5e0db; border-top: none; border-left: none; font-size: 1rem; color: #111827;">${phone || 'Not provided'}</td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; background: #f9f9f9; border: 1px solid #e5e0db; border-top: none; font-size: 0.75rem; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: #6b7280;">Event Type</td>
              <td style="padding: 12px 16px; background: #f9f9f9; border: 1px solid #e5e0db; border-top: none; border-left: none; font-size: 1rem; color: #111827;"><span style="background: #e8bfc2; color: #a05f65; padding: 4px 12px; border-radius: 999px; font-size: 0.85rem; font-weight: 600;">${eventType}</span></td>
            </tr>
            <tr>
              <td style="padding: 12px 16px; background: #fff; border: 1px solid #e5e0db; border-top: none; font-size: 0.75rem; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; color: #6b7280; vertical-align: top;">Message</td>
              <td style="padding: 12px 16px; background: #fff; border: 1px solid #e5e0db; border-top: none; border-left: none; font-size: 1rem; color: #111827; line-height: 1.6;">${message || 'No message provided'}</td>
            </tr>
          </table>
          <div style="margin-top: 28px; text-align: center;">
            <a href="mailto:${email}?subject=Re: Your Birthday Bonkers Enquiry" style="display: inline-block; background: #c9848a; color: #fff; padding: 14px 36px; border-radius: 6px; font-size: 0.85rem; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; text-decoration: none;">✉️ Reply to ${name}</a>
          </div>
        </div>
        <div style="padding: 20px 40px; background: #111827; text-align: center;">
          <p style="margin: 0; font-size: 0.75rem; color: rgba(255,255,255,0.35); letter-spacing: 1px;">Birthday Bonkers · Coimbatore, Tamil Nadu · +91 98940 63930</p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Enquiry from ${name} (${email}) sent successfully`);
    res.json({ success: true, message: "Thanks! We'll get back to you within 24 hours. 🎉" });
  } catch (error) {
    console.error('❌ Email error:', error.message);
    res.status(500).json({ success: false, error: 'Failed to send enquiry. Please call us directly!' });
  }
});

app.get('/api/health', (req, res) => res.json({ status: 'ok', brand: 'Birthday Bonkers' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🎪 Birthday Bonkers server running on port ${PORT}`));
