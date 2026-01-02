📬 Newsletter Management System – Backend

This is the backend service for the Mini MERN Newsletter System, built using Node.js, Express, MongoDB, and JWT-based authentication.
It provides APIs for user authentication and newsletter CRUD operations with proper validation and error handling.

🛠 Tech Stack

Node.js

Express.js

MongoDB + Mongoose

JWT Authentication

Joi (Request validation)

bcrypt (Password hashing)

dotenv (Environment configuration)

📁 Folder Structure
server/
│
├── src/
│   ├── controllers/        # Handles request & response logic
│   ├── services/           # Business logic (DB operations)
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API route definitions
│   ├── middlewares/        # Auth & validation middleware
│   ├── validations/        # Joi validation schemas
│   ├── utils/              # Helper utilities (JWT, constants)
│   └── app.js              # Express app configuration
│
├── .env.example            # Environment variable template
├── package.json
└── README.md

📌 Why this structure?

Separation of concerns
Controllers handle HTTP logic, services handle business logic, and models handle DB schema.

Scalable & maintainable
Easy to add new modules (e.g., comments, subscriptions) without breaking existing code.

Test-friendly
Services can be tested independently of controllers.

⚙️ Setup Instructions (Run Locally)
1️⃣ Clone the repository
git clone https://github.com/SUBBIAH98/mini-mern-newsletter-system.git
cd mini-mern-newsletter-system/server

2️⃣ Install dependencies
npm install

3️⃣ Configure Environment Variables

Create a .env file using .env.example as reference:

PORT=4107
MONGO_URI=mongodb://localhost:27017/newsletter-db
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d

4️⃣ Start the server
npm run dev


Server will run on:

http://localhost:4107

🔐 Authentication Flow
Register
POST /api/auth/register

{
  "name": "Subbiah Sudar",
  "email": "subbiah.sudar@example.com",
  "password": "Password@123"
}

Login
POST /api/auth/login

{
  "email": "subbiah.sudar@example.com",
  "password": "Password@123"
}


On success, a JWT token is returned

Token must be sent in headers for protected routes:

Authorization: Bearer <token>

📰 Newsletter APIs (Protected)
Method	Endpoint	Description
POST	/api/newsletter	Create newsletter
GET	/api/newsletter	List newsletters
GET	/api/newsletter/:id	Get single newsletter
PUT	/api/newsletter/:id	Full update
PATCH	/api/newsletter/:id	Partial update
DELETE	/api/newsletter/:id	Delete newsletter
✅ Validation & Error Handling
Input Validation

Joi is used for validating request bodies

Prevents invalid or malformed data from reaching DB

Example:

status: Joi.string().valid("DRAFT", "SCHEDULED", "SENT")

Error Handling

Centralized error responses

Meaningful HTTP status codes:

400 → Validation errors

401 → Unauthorized

404 → Not found

500 → Server errors

🧠 Architecture Decisions
Why JWT Authentication?

Stateless and scalable

No server-side session storage

Easy integration with frontend

Why Services Layer?

Keeps controllers clean

Avoids repeated database logic

Improves readability and testability

Why Joi instead of manual validation?

Declarative and readable

Centralized validation logic

Easy to maintain and extend

⚖️ Trade-offs & Limitations

❌ No refresh token mechanism (simple JWT only)

❌ No role-based authorization (admin/user)

❌ No pagination for newsletter listing

❌ No email sending integration (newsletter delivery)

These were intentionally skipped to keep the project focused and readable.

🚀 Suggested Improvements (With More Time)

Add refresh tokens

Implement role-based access control

Add pagination & filtering

Add unit tests (Jest)

Integrate email service (SendGrid / SES)

Add rate limiting & security headers

📌 Final Notes

This backend is designed with:

✔ Clean code

✔ Proper structure

✔ Strong validation

✔ Clear separation of responsibilities

No unnecessary abstractions or over-engineering were used.