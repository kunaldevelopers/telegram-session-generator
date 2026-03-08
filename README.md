# 🚀 Telegram Session Generator

A premium, fast, and fully responsive Telegram Session Generator tool. Log in securely via QR code and save your session string instantly for use in automated scripts.

![Telegram QR Login](https://img.shields.io/badge/Telegram-2CA5E0?style=for-the-badge&logo=telegram&logoColor=white)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![Socket.io](https://img.shields.io/badge/Socket.io-black?style=for-the-badge&logo=socket.io&badgeColor=010101)

## ✨ Features

- 📱 **Fully Responsive:** Works perfectly on both Mobile and Desktop.
- 🎨 **Modern UI:** Beautiful Glassmorphism design with smooth animations.
- ⚡ **Real-time Updates:** Powered by Socket.io for instant QR generation and status.
- 🔒 **Secure:** Uses official Telegram GramJS library for QR authentication.
- 📁 **Auto-save:** Automatically saves generated session strings to `sessions.txt`.

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/kunaldevelopers/telegram-session-generator.git
cd telegram-session-generator
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory and add your credentials:
```env
API_ID=your_api_id
API_HASH=your_api_hash
```
> [!TIP]
> Get your `API_ID` and `API_HASH` from [my.telegram.org](https://my.telegram.org).

### 4. Start the Server
```bash
npm start
```

## 🚀 How to Use

1. Open `http://localhost:4390` in your browser.
2. Click on **"Generate QR Code"**.
3. Open your Telegram App: **Settings > Devices > Link Desktop Device**.
4. Scan the QR code.
5. Once scanned, your session string will be saved in `sessions.txt`.

## 📂 Project Structure

- `server.js`: Node.js Express server with Socket.io & GramJS logic.
- `public/`: Frontend HTML and CSS files.
- `sessions.txt`: Where your generated sessions are saved.

## 🤝 Contributing

Feel free to fork this project and submit pull requests. For major changes, please open an issue first to discuss what you would like to change.

## 👤 Author

**Kunal Developers**
- GitHub: [@kunaldevelopers](https://github.com/kunaldevelopers)

---
⭐️ If you found this tool useful, don't forget to give it a star!
