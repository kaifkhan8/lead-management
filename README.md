# 🧪 Lead Management System

A full-stack Lead Management application built with React, Tailwind CSS, Node.js, Express, and MongoDB.

## 🛠 Technology Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icons

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` file with your MongoDB connection string.

3. **Start the development servers:**
   
   In one terminal, start the backend server:
   ```bash
   npm run server
   ```
   
   In another terminal, start the frontend development server:
   ```bash
   npm run dev
   ```

   The app will be available at:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/leads` | Get all leads |
| POST | `/api/leads` | Create a new lead |
| PUT | `/api/leads/:id` | Update a lead |
| DELETE | `/api/leads/:id` | Delete a lead |

### Sample API Usage

**Create a new lead:**
```bash
curl -X POST http://localhost:5000/api/leads \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "company": "Tech Corp",
    "location": "New York",
    "source": "website",
    "status": "new"
  }'
```

## 🎨 Design Features

- **Modern UI/UX** with clean, professional design
- **Responsive Layout** that works on all devices
- **Interactive Elements** with hover effects and transitions
- **Form Validation** with real-time feedback
- **Loading States** for better user experience
- **Error Handling** with user-friendly messages
- **Search & Filter** functionality for easy lead management

## 🧪 Testing the Application

1. **Add a New Lead:**
   - Navigate to "Add Lead" or click the "+ Add New Lead" button
   - Fill in all required fields (marked with *)
   - Submit the form to see the lead added to the list

2. **View Leads:**
   - See all leads on the main page
   - Use the search bar to find specific leads
   - Use filters to narrow down by status or source

3. **Lead Management:**
   - Click the delete button (trash icon) to remove leads
   - Search functionality works across name, email, and company

## 🔧 Development Scripts

```bash
npm run dev          # Start frontend development server
npm run build        # Build frontend for production
npm run preview      # Preview production build
npm run server       # Start backend server
npm run server:dev   # Start backend with nodemon (auto-reload)
```

## 🌟 Additional Features Implemented

### Form Validation
- Real-time validation for all form fields
- Email format validation
- Phone number format validation
- Required field validation
- Character limits for text fields

### User Experience
- Loading states during API calls
- Error messages for failed operations
- Confirmation dialogs for destructive actions
- Responsive design for all screen sizes
- Clean, modern interface

### Data Management
- Duplicate email prevention
- Automatic timestamps (created/updated)
- Flexible filtering system
- Search across multiple fields
- Data persistence with MongoDB

## 📝 Notes

- **Database**: The app expects MongoDB to be running on the default port (27017). Update the `MONGODB_URI` in `.env` if using a different configuration.
- **CORS**: The backend is configured to accept requests from `http://localhost:3000` by default.
- **Production**: For production deployment, update the environment variables accordingly.

## 🚀 Submission Type

**Full Stack** - This submission includes both frontend and backend implementations with complete integration.

## 👨‍💻 About the Implementation

This Lead Management System demonstrates:
- Clean, maintainable code structure
- Modern React patterns with hooks and context
- RESTful API design principles
- Proper error handling and validation
- Responsive, user-friendly interface
- Professional UI/UX design
- Database integration with MongoDB
- Environment-based configuration

The application is production-ready and follows best practices for both frontend and backend development.