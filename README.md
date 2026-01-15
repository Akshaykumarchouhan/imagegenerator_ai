# Imagify - AI Image Generator

Imagify is a full-stack AI Image Generator application that allows users to generate images based on text prompts. It features a modern, responsive user interface and a robust backend for handling user authentication, payments, and image generation requests.

## 🚀 Technology Stack

### Client (Frontend)
- **Framework**: [React](https://react.dev/) (v19)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (v4)
- **Animations**: [Motion](https://motion.dev/) (formerly Framer Motion)
- **Routing**: [React Router](https://reactrouter.com/)
- **HTTP Client**: [Axios](https://axios-http.com/)

### Server (Backend)
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) (with [Mongoose](https://mongoosejs.com/))
- **Authentication**: JWT (JSON Web Tokens)
- **Payments**: [Razorpay](https://razorpay.com/)
- **Security**: Bcrypt (Password Hashing), CORS

## 🛠️ Installation & Setup

Follow these steps to set up the project locally.

### 1. Clone the Repository

```bash
git clone <repository-url>
cd imagify
```

### 2. Install Dependencies

**Client:**

```bash
cd client
npm install
```

**Server:**

```bash
cd ../server
npm install
```

### 3. Environment Variables

Create `.env` files in both the `client` and `server` directories with the following variables:

**Server (`server/.env`):**
```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
# Add any other API keys (e.g., OpenAI, Cloudinary) if used
```

**Client (`client/.env`):**
```env
VITE_BACKEND_URL=http://localhost:4000
# Add Razorpay public key if needed on frontend
```

### 4. Run the Application

**Start the Backend Server:**

```bash
cd server
npm run server
# OR
npm start
```
*The server will typically run on `http://localhost:4000` (or the port defined in .env)*

**Start the Frontend Development Server:**

```bash
cd client
npm run dev
```
*The client will typically run on `http://localhost:5173`*

## 📂 Project Structure

```
imagify/
├── client/          # React Frontend
│   ├── src/
│   ├── public/
│   └── package.json
├── server/          # Node.js Backend
│   ├── models/
│   ├── routes/
│   ├── server.js    # Entry point
│   └── package.json
└── README.md
```

## ✨ Features

- **User Authentication**: Secure Login and Signup.
- **Image Generation**: Generate images from text prompts (Integration specific).
- **Payment Gateway**: Integration with Razorpay for credit/subscription purchasing.
- **Responsive Design**: Works on Desktop and Mobile.
