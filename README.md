# FoodHub – Online Restaurant Ordering System

## 1. Project Description

FoodHub is a MERN stack restaurant ordering application. It allows customers to browse food items, search the menu, add items to a cart, and place restaurant orders. Administrators can log in separately, view customer orders, and update order statuses.

## 2. Features

### Customer
- Customer registration and login.
- Browse available food items.
- Search and filter food by category and food type.
- Add, remove, and update cart quantities.
- Place Dine-In and Home Delivery orders.
- View order confirmation after submission.

### Admin
- Separate admin login.
- View customer orders.
- View order details and totals.
- Update order status.
- View order summary information.

## 3. Technologies Used

- **MongoDB** – Database
- **Express.js** – Backend API framework
- **React.js** – Frontend user interface
- **Node.js** – Backend runtime
- **Mongoose** – MongoDB object modeling
- **JWT** – Authentication
- **bcryptjs** – Password hashing
- **Vite** – Frontend development server

## 4. Application Architecture

```text
FoodHub
│
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── Auth.jsx
│       ├── Admin.jsx
│       ├── App.css
│       ├── Admin.css
│       └── index.css
│
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Food.js
│   │   ├── Order.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── foodRoutes.js
│   │   └── orderRoutes.js
│   ├── seedFoods.js
│   └── server.js
│
└── README.md
```

### Workflow

1. React frontend sends HTTP requests to the Express backend.
2. Express routes process requests and interact with MongoDB through Mongoose.
3. MongoDB stores food items, customer accounts, and orders.
4. The backend sends JSON responses to the React frontend.
5. JWT authentication is used for login and protected admin operations.

## 5. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or MongoDB server
- Git

### Clone the repository

```bash
git clone https://github.com/nandasandhya-gif/foodhub.git
cd foodhub
```

### Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Start the backend:

```bash
node server.js
```

Backend runs at `http://localhost:5000`.

### Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

## 6. Running the Application

1. Start MongoDB connection through the backend configuration.
2. Start the Express backend.
3. Start the React frontend.
4. Register a customer account or log in.
5. Browse food items and place an order.
6. Log in as admin to view and manage orders.



## 7. Screenshots and Demonstration

### Customer Menu
![Customer Menuu](screenshots/customer-menuu.png)

### Customer Login
![Customer Login](screenshots/customerloginpage.png)

### Cart and Checkout
![Cart and Checkout](screenshots/cart-checkout.png)

### Order Confirmation
![Order Confirmation](screenshots/order-confirmation.png)

### Admin Login
![Admin Login](screenshots/adminloginpage.png)

### Admin Dashboard
![Admin Dashboard](screenshots/Admindashboard.png)
## 8. AI Development Experience – Code0

Code0 VS Code Extension was used as an AI development assistant during the development of FoodHub.

The extension helped analyze the project structure, review backend APIs, identify potential security issues, and suggest testing approaches.

### Development Activities Using Code0

**Activity 1: Project Understanding and Architecture Analysis**

- Asked Code0 to analyze the MERN project structure and explain the frontend, backend, routes, models, and customer ordering workflow.
- Code0 identified important implementation limitations, including temporary cart state and missing customer order ownership.
- Independently verified the findings against the React components, Express routes, and Mongoose models.
- Outcome: Improved understanding of the complete application architecture.

**Activity 2: Backend API and Security Review**

- Asked Code0 to review food, order, and authentication APIs.
- It identified improvements related to server-side order total calculation, API authentication, input validation, error handling, and MongoDB ID validation.
- Independently compared its findings with the backend route files and authentication middleware.
- Outcome: Identified security and maintainability improvements for future updates.

**Activity 3: Testing and Debugging Review**

- Asked Code0 to identify important customer and admin workflows that require testing.
- It suggested checks for login persistence, cart behavior, API requests, invalid IDs, order integrity, and deployment compatibility.
- Independently reviewed the suggested workflows against the existing frontend and backend implementation.
- Outcome: Prepared a practical manual testing checklist and identified areas requiring further testing.

## 9. Known Limitations

- Cart data is stored in React state and is not persistent after a page refresh.
- Frontend API URLs currently use localhost.
- Customer order creation is not linked to the authenticated customer account.
- Order totals are currently accepted from the client and should be recalculated on the server.
- Payment integration and customer order tracking are not implemented.
- Automated frontend and backend test suites have not yet been added.

## 10. Future Improvements

- Persist cart data.
- Associate orders with authenticated customer accounts.
- Validate food prices and calculate order totals on the server.
- Add automated frontend and backend tests.
- Add payment integration and customer order tracking.
- Configure environment-based API URLs for deployment.

## 11. GitHub Repository

[FoodHub – Public GitHub Repository](https://github.com/nandasandhya-gif/foodhub)

---

**Developed using the MERN stack with assistance from Code0.**
