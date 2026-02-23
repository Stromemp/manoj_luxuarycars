# LUXURY CARS — Web Application

## Complete Project Documentation

---

## 1. WHAT IS THIS PROJECT?

**Luxury Cars** is a website where people can browse and inquire about high-end luxury cars (priced $500,000 and above). Think of it like an online showroom for brands like Ferrari, Lamborghini, Porsche, Rolls-Royce, etc.

The application has **two sides**:

### For Customers (Regular Users)
- Browse the car collection and filter by brand, body type, or price
- Click on any car to see full details — engine specs, features, safety, history
- Send an inquiry about a car (ask for price quote, schedule a test drive, etc.)
- Create an account with personalized car preferences (favorite brands, budget, features)
- Manage their profile and choose what email notifications they want

### For Admin (Dealership Staff)
- Add new cars to the inventory with all details and images
- Edit or remove existing cars
- View customer inquiries and reply to them via email
- See a dashboard with stats — how many cars are available, sold, reserved, etc.

### How the Two Parts Connect

```
┌─────────────────────┐          ┌─────────────────────┐
│                     │  Talks   │                     │
│   FRONTEND (React)  │◄────────►│  BACKEND (Java)     │
│   What users see    │  via API │  Handles logic &    │
│   in the browser    │          │  stores data        │
│                     │          │                     │
│   Runs on port 3000 │          │  Runs on port 8080  │
└─────────────────────┘          └──────────┬──────────┘
                                            │
                                            ▼
                                 ┌─────────────────────┐
                                 │   MySQL DATABASE     │
                                 │   Stores all cars,   │
                                 │   users, inquiries   │
                                 └─────────────────────┘
```

The **frontend** (what users see) is built with **React** — it shows the pages, buttons, forms, and images. It does NOT store any data itself.

The **backend** (behind the scenes) is built with **Spring Boot (Java)** — it receives requests from the frontend, processes them, saves/fetches data from the database, and sends emails.

---

## 2. WHAT TOOLS & TECHNOLOGIES ARE USED?

### Backend (Server Side)

| What | Why We Use It |
|---|---|
| **Java 17** | The programming language used to write the backend code |
| **Spring Boot 4.0.2** | A framework that makes it easy to build web servers in Java |
| **Spring Data JPA** | Lets us talk to the database using Java objects instead of writing raw SQL queries |
| **Spring Security** | Handles login security — password hashing, access control |
| **Spring Mail** | Sends emails (inquiry notifications, welcome emails, responses) |
| **JWT (JSON Web Token)** | Creates a secure "pass" after login — the frontend sends this pass with every request to prove the user is logged in |
| **MySQL** | The database where all cars, users, and inquiries are stored |
| **Maven** | A tool that downloads all the required libraries and builds the project |

### Frontend (What Users See in the Browser)

| What | Why We Use It |
|---|---|
| **React 19** | A JavaScript library for building the user interface — pages, buttons, forms |
| **React Router 7** | Handles page navigation (e.g., clicking from Home to Car Details) without full page reloads |
| **Axios** | Makes HTTP requests from the browser to the backend (e.g., "get all cars", "submit login") |
| **CSS** | Styles the pages — colors, layout, fonts, spacing |

---

## 3. HOW THE PAGES ARE ORGANIZED

### Frontend Pages (What Users Navigate)

| Page | URL | Who Can Access | What It Does |
|---|---|---|---|
| **Home** | `/` | Everyone | Shows all luxury cars in a grid. Users can filter by brand, body type, and price range |
| **Car Details** | `/car/:id` | Everyone | Shows full details of one car — gallery, specs, features, safety, ownership history. Has an "Inquire" button |
| **Login** | `/login` | Everyone | Login form for regular users |
| **Sign Up** | `/signup` | Everyone | 2-step registration: Step 1 fills in name/email/password, Step 2 picks car preferences |
| **User Dashboard** | `/dashboard` | Logged-in Users | Users can edit their profile, update car preferences, and toggle notification settings |
| **Admin Login** | `/admin/login` | Everyone | Separate login page for admin staff |
| **Admin Dashboard** | `/admin` | Admin Only | Manage cars (add/edit/delete), view and respond to customer inquiries, see stats |

### How Page Protection Works

- **User Dashboard**: If someone tries to visit `/dashboard` without being logged in, they are redirected to `/login`
- **Admin Dashboard**: If someone tries to visit `/admin` without admin privileges, they are redirected to `/admin/login`
- The system checks the user's role stored in the browser — either "USER" or "ADMIN"

---

## 4. WHAT DATA IS STORED (Database Tables)

The application stores 5 types of data:

### 4.1 Users
Stores everyone who registers — both customers and admin staff.

| Field | What It Stores |
|---|---|
| id | Unique number for each user (auto-generated) |
| email | User's email (must be unique — can't register twice with same email) |
| password | User's password (stored in encrypted form, not readable) |
| fullName | User's full name |
| phone | Phone number |
| role | Either "USER" (customer) or "ADMIN" (staff) |
| emailNotifications | Whether user wants email updates (on/off) |
| smsNotifications | Whether user wants SMS updates (on/off) |
| newCarAlerts | Get notified when a matching car is added (on/off) |
| priceDropAlerts | Get notified about price drops (on/off) |
| newsletterSubscribed | Receive weekly newsletter (on/off) |

### 4.2 User Preferences
Stores what kind of cars each user is interested in (set during sign-up, editable later).

| Field | What It Stores | Example |
|---|---|---|
| preferredBrands | Favorite car brands | "Ferrari,Porsche,BMW" |
| preferredModels | Favorite models | "911,F8,X5" |
| preferredCarTypes | Body type preferences | "Sports,SUV,Coupe" |
| preferredColors | Color preferences | "Black,Red,White" |
| preferredFuelTypes | Fuel preferences | "Gasoline,Hybrid" |
| minimumHorsepower | Minimum HP wanted | 500 |
| budgetMin / budgetMax | Budget range | $500,000 – $2,000,000 |
| preferredFeatures | Desired features | "Sunroof,Navigation,Carbon Fiber" |
| purchaseTimeline | When they plan to buy | "1-3 Months" |
| purchasePurpose | Why they want to buy | "Personal" / "Collection" |

### 4.3 Cars
Stores every car in the inventory with extensive details.

| Category | Fields Stored |
|---|---|
| **Basic** | brand, model, year, price, condition (New/Used/Certified Pre-Owned), status (Available/Sold/Reserved) |
| **Appearance** | exterior color, interior color, body type (SUV/Coupe/Sports/etc.) |
| **Engine & Performance** | engine type, horsepower, torque, top speed, 0-60 acceleration, transmission, drivetrain, fuel type |
| **Dimensions** | number of doors, number of seats |
| **Features** | comfort features, safety features, entertainment features, performance upgrades |
| **Ownership** | warranty, previous owners, service history, accident-free status |
| **Identification** | VIN number, stock number |
| **Description** | detailed text description, key selling highlights |

### 4.4 Car Images
Each car can have multiple photos. Images are stored as URLs (web links to where the image is hosted).

### 4.5 Inquiries
When a customer submits a question about a car, it's stored here.

| Field | What It Stores |
|---|---|
| name, email, phone | Customer's contact info |
| message | What the customer wrote |
| carId, carDetails | Which car they're asking about |
| inquiryType | "General", "Test Drive", "Price Quote", "Trade-In", or "Financing" |
| status | Tracks progress: "New" → "In Progress" → "Responded" → "Closed" |
| priority | "Low", "Medium", or "High" |
| adminNotes | Internal notes by admin (not visible to customer) |
| assignedTo | Which admin staff is handling this inquiry |

### How Tables Are Related

```
User ────── has one ──────► User Preferences  (each user has their car preferences)
Car  ────── has many ─────► Car Images         (each car can have multiple photos)
```

---

## 5. HOW FRONTEND TALKS TO BACKEND (API Communication)

When a user does something on the website (like clicking "Login" or "Submit Inquiry"), the frontend sends a request to the backend. Here's what each action does behind the scenes:

### 5.1 User & Login Actions

| What the User Does | What Happens Behind the Scenes |
|---|---|
| **Signs Up** | Frontend sends name, email, phone, password → Backend creates account, encrypts password, returns a login token |
| **Logs In** | Frontend sends email + password → Backend checks if credentials are correct → Sends back a token (secure "pass") |
| **Admin Logs In** | Same as user login, but backend also confirms the user has "ADMIN" role. Rejects if not admin |
| **Views Profile** | Frontend asks for user details → Backend returns name, email, phone, notification settings |
| **Updates Profile** | Frontend sends updated info → Backend saves the changes to the database |
| **Changes Notifications** | Frontend sends which alerts to turn on/off → Backend saves the new settings |
| **Saves Preferences** | After sign-up step 2, frontend sends brand/color/budget preferences → Backend saves them |
| **Updates Preferences** | From dashboard, frontend sends edited preferences → Backend updates them |

### 5.2 Car Actions

| What Happens | Behind the Scenes |
|---|---|
| **Home page loads** | Frontend asks for the full car list → Backend sends all cars with their photos |
| **User clicks a car** | Frontend asks for that specific car's details → Backend sends everything about it |
| **Admin adds a car** | Admin fills the form with details + image URLs → Backend saves the car and notifies matching users |
| **Admin edits a car** | Admin changes details → Backend updates all fields |
| **Admin deletes a car** | Admin clicks delete → Backend removes the car and all its images permanently |

### 5.3 Inquiry Actions

| What Happens | Behind the Scenes |
|---|---|
| **Customer sends inquiry** | Customer fills form on car page → Backend saves it, emails the admin about it, and sends customer an auto-confirmation |
| **Admin views inquiries** | Dashboard loads all inquiries sorted by newest first |
| **Admin changes status** | Admin updates status (New → In Progress → Responded → Closed) |
| **Admin replies to inquiry** | Admin writes a response → Backend sends that response to the customer's email |
| **Admin deletes inquiry** | Admin removes an inquiry from the system |

---

## 6. WHICH PAGE CALLS WHICH BACKEND API

### Home Page
- Loads all cars from the backend when the page opens
- Filtering (by brand, type, price) happens directly in the browser — no extra backend calls needed

### Car Details Page
- Fetches the specific car's full details when opened
- If user is logged in, automatically fills the inquiry form with their name, email, and phone
- When user submits an inquiry, sends it to the backend

### Login / Admin Login Pages
- Sends email + password to backend
- On success, saves the token and user info in the browser storage

### Sign Up Page
- **Step 1**: Sends basic info → creates the account
- **Step 2**: Sends car preferences → saves them linked to the new account

### User Dashboard
- Loads profile and preferences when opened
- Saves changes when user clicks "Save" on any section (profile, preferences, or notifications)

### Admin Dashboard
- Loads all cars and all inquiries when opened
- Each action (add car, edit car, delete car, respond to inquiry) triggers a separate backend call

---

## 7. HOW LOGIN & SECURITY WORKS

Here's the step-by-step flow:

1. **User registers** → their password is encrypted using BCrypt (a one-way encryption — even the database admin cannot see the original password)
2. **User logs in** → backend verifies the password against the encrypted version. If correct, it creates a **JWT token** — a long encoded string that acts as a secure "session pass"
3. **Token is saved** in the browser along with user ID, role, name, and email
4. **On every page** the frontend checks the stored token and role to decide:
   - Show/hide navigation links (e.g., show "Dashboard" only to logged-in users)
   - Allow or block access to protected pages (e.g., admin panel)
5. **Token expires** after 1 hour — user will need to log in again

---

## 8. HOW EMAILS WORK

The app sends emails automatically using **Gmail** in these situations:

| When This Happens | Who Gets the Email | What It Says |
|---|---|---|
| New user signs up | The new user | "Welcome to Luxury Cars!" |
| Customer submits inquiry | Admin staff | Full inquiry details — customer name, email, which car, their message |
| Customer submits inquiry | The customer | "We received your inquiry. Reference #123. We'll get back to you soon." |
| Admin responds to inquiry | The customer | The admin's personalized reply message |
| A new car is added | Users whose preferences match that car | Alert about the new car in inventory |

---

## 9. HOW TO SET UP AND RUN THE PROJECT

### What You Need Installed First
- **Java 17** — for running the backend
- **Node.js v18+** — for running the frontend
- **MySQL** — for the database

### Step 1: Create the Database

Open MySQL and run this single command:
```sql
CREATE DATABASE luxury_car_db;
```
That's all — the application automatically creates all tables when it starts for the first time.

### Step 2: Configure the Backend

Open the file `LuxuryCars/src/main/resources/application.properties` and update:
- Your **MySQL password** (replace the `spring.datasource.password` value)
- Your **Gmail credentials** for sending emails (use a Gmail App Password, not your regular password)

### Step 3: Start the Backend

Open a terminal in the `LuxuryCars` folder and run:
```
mvnw.cmd spring-boot:run
```
This starts the server at **http://localhost:8080**

**On first startup**, the system automatically:
- Creates a default admin account: **admin@luxurycars.com** / **admin123**
- Loads 10+ sample luxury cars (Ferrari SF90, Porsche 911 GT3 RS, Lamborghini Revuelto, Rolls-Royce, etc.) with images

### Step 4: Start the Frontend

Open a **second terminal** in the `luxury-car-frontend` folder and run:
```
npm install
npm start
```
This starts the website at **http://localhost:3000**

### Step 5: Open in Browser

| URL | What You'll See |
|---|---|
| `http://localhost:3000` | Home page — browse the car collection |
| `http://localhost:3000/signup` | Create a new account |
| `http://localhost:3000/login` | Login as a regular user |
| `http://localhost:3000/admin/login` | Login as admin staff |

### Default Admin Login
- **Email:** `admin@luxurycars.com`
- **Password:** `admin123`

---

## 10. PROJECT FOLDER STRUCTURE

```
CARS APPL/
│
├── LuxuryCars/                          ← BACKEND (Java/Spring Boot)
│   ├── pom.xml                          ← Lists all backend libraries needed
│   └── src/main/
│       ├── java/.../
│       │   ├── config/
│       │   │   └── DataInitializer.java ← Seeds sample data on first run
│       │   ├── controller/              ← Receives requests from frontend
│       │   │   ├── AuthController.java  ← Login, signup, profile APIs
│       │   │   ├── CarController.java   ← Car add/edit/delete/list APIs
│       │   │   └── InquiryController.java ← Inquiry management APIs
│       │   ├── entity/                  ← Defines what data each table holds
│       │   │   ├── Car.java, User.java, Inquiry.java, etc.
│       │   ├── repositary/             ← Reads/writes data to the database
│       │   ├── security/               ← Password encryption & JWT tokens
│       │   └── service/                ← Core logic (validation, emails, etc.)
│       └── resources/
│           └── application.properties   ← Database & email settings
│
└── luxury-car-frontend/                 ← FRONTEND (React)
    ├── package.json                     ← Lists all frontend libraries needed
    └── src/
        ├── App.js                       ← Defines all page routes
        ├── components/Navbar.js         ← Top navigation bar
        ├── pages/
        │   ├── Home.js                  ← Car catalog with filters
        │   ├── CarDetails.js            ← Single car full detail page
        │   ├── Login.js                 ← User login
        │   ├── Signup.js                ← 2-step registration
        │   ├── AdminLogin.js            ← Admin login
        │   ├── AdminDashboard.js        ← Admin panel (cars + inquiries)
        │   └── UserDashboard.js         ← User profile & preferences
        └── styles/                      ← CSS files for visual styling
```

---

## 11. USER FLOW SUMMARY

### Customer Journey
```
Visit Home Page
    → Browse Cars (filter by brand, type, price)
    → Click on a Car
    → View Full Details (specs, features, photos, ownership)
    → Click "Request Information" or "Schedule Test Drive"
    → Fill in the inquiry form
    → Submit → Receive confirmation email
    → Admin gets notified → Admin replies via email
```

### Registration Journey
```
Click Sign Up
    → Step 1: Enter Name, Email, Phone, Password
    → Step 2: Pick Preferred Brands, Colors, Body Types, Budget, Features
    → Account Created → Welcome Email Sent
    → Can now manage profile from User Dashboard
    → Get alerts when matching cars are added
```

### Admin Journey
```
Login at /admin/login
    → See Dashboard Stats (total cars, available, sold, inquiries count)
    → Cars Tab: Add, Edit, or Delete cars (with full details and images)
    → Inquiries Tab: View all customer inquiries
        → Change status (New → In Progress → Responded → Closed)
        → Reply to customer via email
        → Delete old inquiries
```

---

## 12. BUILDING FOR PRODUCTION

When ready to deploy to a real server:

### Backend
```
cd LuxuryCars
mvnw.cmd clean package -DskipTests
java -jar target/LuxuryCars-0.0.1-SNAPSHOT.jar
```

### Frontend
```
cd luxury-car-frontend
npm run build
```
The `build/` folder will contain all the production-ready files that can be hosted on any web server.

---

*This document covers the complete Luxury Cars web application — its purpose, technologies, database design, how the frontend and backend communicate, page structure, security, email features, and setup instructions.*
