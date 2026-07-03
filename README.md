# 👖 Jeans – Full-Stack E-Commerce Platform

A modern **Full-Stack E-Commerce Platform** built using the **MERN Stack (MongoDB, Express.js, React.js, Node.js)**. The application provides a seamless shopping experience with secure authentication, product browsing, shopping cart management, and an admin dashboard for managing products.

---

## 🚀 Features

### 👤 User Features

- User Registration & Login
- Secure JWT Authentication
- Browse Products
- Product Search
- Product Filtering
- Product Details
- Shopping Cart
- Responsive Design
- Protected Routes

### 👨‍💼 Admin Features

- Admin Authentication
- Add Products
- Update Products
- Delete Products
- Manage Product Catalog
- Dashboard

### ⚙ Backend Features

- RESTful APIs
- CRUD Operations
- MongoDB Integration
- JWT Authentication
- Password Encryption
- Error Handling
- Middleware Support

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios

## Backend

- Node.js
- Express.js

## Database

- MongoDB
- Mongoose

## Authentication

- JWT (JSON Web Token)
- bcrypt

## Development Tools

- VS Code
- Git
- GitHub
- Postman
- MongoDB Compass

---

# 🏗 Project Architecture

```
                 Client
                    │
                    ▼
          React + Vite Frontend
                    │
               Axios Requests
                    │
                    ▼
          Express REST API Server
                    │
        Authentication & Controllers
                    │
                    ▼
             MongoDB Database
```

---

# 📂 Project Structure

```text
E-COMMERCE/
│
├── 📁 admin/
│   ├── public/
│   ├── src/
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── README.md
│
├── 📁 backend/
│   ├── config/
│   ├── controller/
│   ├── middleware/
│   ├── model/
│   ├── public/
│   ├── route/
│   ├── .env
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
├── 📁 frontend/
│   ├── public/
│   ├── src/
│   ├── utils/
│   ├── .env
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── README.md
│
└── README.md
```

> **Note:** `node_modules` folders are intentionally excluded because they should not be committed to GitHub.

---

# ⚙ Installation

## Clone the Repository

```bash
git clone https://github.com/your-username/E-COMMERCE.git
```

## Navigate to the Project

```bash
cd E-COMMERCE
```

---

## Install Dependencies

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd ../frontend
npm install
```

### Admin

```bash
cd ../admin
npm install
```

---

# 🔑 Environment Variables

## Backend (`backend/.env`)

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

## Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000
```

## Admin (`admin/.env`)

```env
VITE_API_URL=http://localhost:5000
```

---

# ▶ Running the Application

## Start Backend

```bash
cd backend
npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

## Start Frontend

```bash
cd frontend
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## Start Admin

```bash
cd admin
npm run dev
```

Admin runs on:

```
http://localhost:5174
```

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | `/api/auth/register` |
| POST | `/api/auth/login` |

---

## Products

| Method | Endpoint |
|---------|----------|
| GET | `/api/products` |
| GET | `/api/products/:id` |
| POST | `/api/products` |
| PUT | `/api/products/:id` |
| DELETE | `/api/products/:id` |

---

## Cart

| Method | Endpoint |
|---------|----------|
| GET | `/api/cart` |
| POST | `/api/cart` |
| PUT | `/api/cart/:id` |
| DELETE | `/api/cart/:id` |

---

# 🚀 Future Enhancements

- 💳 Stripe Integration
- 💳 Razorpay Integration
- 📦 Order Management
- ❤️ Wishlist
- ⭐ Product Reviews
- 📈 Sales Analytics
- 📧 Email Notifications
- 🚚 Order Tracking
- 🔔 Push Notifications
- 📱 Progressive Web App (PWA)

---

# 📸 Screenshots

Add screenshots of your application here.

```
screenshots/
├── home.png
├── products.png
├── cart.png
├── login.png
└── admin-dashboard.png
```

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/new-feature
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push the branch.

```bash
git push origin feature/new-feature
```

5. Open a Pull Request.

---

# 👨‍💻 Author

**Sunny Kumar**

Computer Science & Engineering Undergraduate

**Skills**

- React.js
- Node.js
- Express.js
- MongoDB
- JavaScript
- Tailwind CSS
- REST APIs

---

# 📄 License

This project is licensed under the **MIT License**.

---

## ⭐ Support

If you found this project helpful, please consider giving it a ⭐ on GitHub.

Made with ❤️ by **Sunny Kumar**
