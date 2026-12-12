# Image Upload & Advertisement Management System

A full-stack web application built using React.js, Node.js, Express.js, MongoDB, Multer, and Cloudinary.

This application allows users to upload, view, and delete images and advertisements. Actual image files are stored on Cloudinary, while image URLs and metadata are stored in MongoDB.

## Features

### 1. Image Gallery
- Display all uploaded images dynamically.
- Delete images from the gallery.
- Store images on Cloudinary.

### 2. Image Upload
- Select images from your device.
- Preview images before uploading.
- Upload images using Multer and Cloudinary.
- Validate image type and file size.
- Display upload success and error messages.

### 3. Advertisement Management
- Upload advertisement images.
- Preview advertisements before uploading.
- Display all advertisements separately.
- Delete advertisements independently.

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- Cloudinary

## Project Structure

```text
image-ad-management/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── frontend/
│   └── src/
│       ├── pages/
│       ├── api.js
│       ├── App.jsx
│       └── index.css
├── .gitignore
└── README.md
```

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/rajneeshyadav740/image-ad-management.git
cd image-ad-management
```

### 2. Install dependencies

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

Add the following variables:

```env
PORT=5000
CLIENT_URL=http://localhost:5173

MONGODB_URI=your_mongodb_connection_string

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Replace the placeholder values with your own credentials.

### 4. Run the Application

From the root project directory, run:

```bash
npm run dev
```

Frontend: http://localhost:5173

Backend: http://localhost:5000

## REST API Endpoints

### Image APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/images/upload` | Upload an image |
| GET | `/api/images` | Get all images |
| DELETE | `/api/images/:id` | Delete an image |

### Advertisement APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/ads/upload` | Upload an advertisement |
| GET | `/api/ads` | Get all advertisements |
| DELETE | `/api/ads/:id` | Delete an advertisement |

## Image Validation

- Supported formats: JPG, PNG, WEBP.
- Maximum file size: 5 MB.
- Invalid file types and oversized files are rejected.

## Storage

- Cloudinary stores the actual image files.
- MongoDB stores image URLs, Cloudinary public IDs, and creation timestamps.
- Gallery images and advertisements are stored separately.

## Author

**Rajneesh Yadav**

GitHub: [rajneeshyadav740](https://github.com/rajneeshyadav740) 