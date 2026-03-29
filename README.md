# 🎪 Birthday Bonkers — Website

**Carnival Games & Event Services · Coimbatore, Tamil Nadu**

---

## Tech Stack
- **Frontend**: React 18
- **Backend**: Node.js + Express
- **Styling**: Custom CSS (Bebas Neue + DM Sans fonts)
- **Theme**: Blush Pink (#c9848a) & Royal Blue (#1a3a6b)

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
# Server
cd server
npm install

# Client
cd ../client
npm install
```

### 2. Run the Server

```bash
cd server
node index.js
# Runs on http://localhost:5000
```

### 3. Run the Client (in a new terminal)

```bash
cd client
npm start
# Opens on http://localhost:3000
```

---

## 📁 Project Structure

```
birthday-bonkers/
├── client/                  # React frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js           # All components
│       ├── App.css          # All styles
│       └── index.js
├── server/
│   └── index.js             # Express API
└── README.md
```

---

## 📬 Contact Form API

The contact form POSTs to `POST /api/contact` with:
```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "eventType": "string",
  "message": "string"
}
```

To connect email notifications, add your SMTP credentials to `server/index.js` using nodemailer.

---

## 📞 Contact Details in the Website
- **Phone/WhatsApp**: +91 98940 63930
- **Instagram**: [@birthdaybonkers](https://www.instagram.com/birthdaybonkers)
- **Location**: Coimbatore, Tamil Nadu
