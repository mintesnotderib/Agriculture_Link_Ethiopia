# 🌱 AgriLink Ethiopia

### Connecting Ethiopian Farmers with Buyers

AgriLink Ethiopia is a full-stack agricultural marketplace designed to connect farmers directly with buyers across Ethiopia. It provides a digital platform where farmers can list and manage their agricultural products while buyers can discover products, compare available listings, and contact farmers directly.

The goal is to make agricultural trading easier, improve market accessibility, and create better connections between Ethiopian farmers and buyers.

## 🚀 Features

### 👨‍🌾 Farmer
- Register and securely log in.
- Create agricultural product listings.
- Manage, update, and delete products.
- Set product availability.
- View inquiries from interested buyers.
- Respond to and manage inquiries.

### 🛒 Buyer
- Register and securely log in.
- Browse available agricultural products.
- Search and filter products by category and location.
- View product details and farmer information.
- Contact farmers directly.
- Send inquiries about products.
- Track submitted inquiries and their status.

### 🛡️ Administrator
- Access an administrative dashboard.
- View platform statistics.
- Manage registered users.
- Activate or deactivate user accounts.
- View and manage product listings.
- Update product availability or remove listings.

### 🌍 Additional Features
- English and Amharic language support.
- Responsive interface for desktop, tablet, and mobile.
- Secure authentication and role-based access.
- Ethiopian locations and ETB pricing.
- Cloud-based product image storage.

## 🧰 Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Multer
- Cloudinary

## 📁 Project Structure

```text
AgriLinkEthiopia/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── .env.example
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── i18n/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/AgriLinkEthiopia.git
cd AgriLinkEthiopia
```

### 2. Install dependencies

Install root dependencies if needed:

```bash
npm install
```

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` directory.

Configure the following variables using your own credentials:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

**Important:** Never commit `.env` files or expose your private credentials.

### 4. Start the backend

```bash
cd backend
npm run dev
```

### 5. Start the frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## 🔐 User Roles

AgriLink Ethiopia supports three user roles:

| Role | Main Responsibility |
|---|---|
| Farmer | Publish and manage agricultural products |
| Buyer | Discover products and contact farmers |
| Admin | Manage users and product listings |

## 🎯 Project Objectives

- Connect farmers directly with potential buyers.
- Improve access to agricultural market information.
- Reduce barriers between agricultural producers and customers.
- Support digital transformation in Ethiopian agriculture.
- Provide a platform accessible in both English and Amharic.

## 🔮 Future Improvements

- Advanced product analytics.
- Improved marketplace recommendations.
- Mobile application.
- More Ethiopian languages.
- Expanded agricultural market insights.

## 👨‍💻 Developer

**Mintesnot Derib**

Software Engineering Student  
Bahir Dar University – Bahir Dar Institute of Technology

GitHub: [@mintesnotderib](https://github.com/mintesnotderib)

---

**AgriLink Ethiopia — Growing Connections, Empowering Agriculture.** 🌱