# Overview

PalmMart is a full-stack e-commerce web application for a startup business that sells palm oil and other agricultural products. The application allows customers to browse products, view product details, and place orders. It also provides an administrator area for managing products and viewing customer orders.
For the Cloud Database implementation, PalmMart integrates MongoDB Atlas as its cloud-hosted database. The Node.js and Express.js backend uses Mongoose to connect to MongoDB Atlas, define database schemas, retrieve and modify data, and manage relationships between collections. Product information, orders, and administrator account information are stored in the cloud database.

To use PalmMart, users can visit the website and browse the available products. Products and product details are retrieved dynamically from MongoDB Atlas. Customers can use the order form to select a product, specify a quantity, and submit an order. The application stores the order in MongoDB and automatically updates the available product quantity.
Administrators can access the administrator login page and authenticate using their account credentials. After successful authentication, administrators can manage products through Create, Read, Update, and Delete operations and view customer orders. Administrator routes are protected using JWT authentication and role-based authorization.

My purpose for developing PalmMart is to gain practical experience building a full-stack application that uses a cloud database to store and manage real application data. The project helped me understand how a Node.js and Express.js application communicates with MongoDB Atlas, how Mongoose models and relationships work, and how authentication can be used to protect database operations.

# Software Demo Video [https://byupathway.zoom.us/rec/share/UXhS46wWtBukf5wdqs9UouPK48-qAbB6n6OhWxKhSxOPLzq_hhJr9X-ni4TLAgbb.9AUVS7A9LuzQt5EL?startTime=1786578053000]

# Cloud Database

PalmMart uses MongoDB Atlas as its cloud database platform. MongoDB Atlas provides the cloud-hosted MongoDB database used by the application. The Node.js backend connects to the database using a MongoDB connection string stored in an environment variable rather than placing database credentials directly in the source code.
Mongoose is used as the Object Data Modeling (ODM) library for MongoDB. It provides schemas, validation, database queries, document creation, updates, deletion, and relationships between collections.
The PalmMart database currently contains the following main collections:
Products
The products collection stores information about products available for sale.
Administrators can create, read, update, and delete product documents through the PalmMart administrator interface.
Orders
The orders collection stores customer orders submitted through the application.
The order items contain a reference to a product document using MongoDB's ObjectId. Mongoose uses the ref: "Product" relationship and populate() to retrieve the related product information.
This creates a relationship between the orders and products collections:
orders → items.product → products
When an order is submitted, the application retrieves the selected product from MongoDB, calculates the order total, creates the order document, and reduces the available product quantity.
Users
The users collection stores administrator account information used to authenticate access to protected administrative functionality.
Passwords are hashed using bcrypt before being stored in MongoDB. JSON Web Tokens (JWT) are used to authenticate administrators, while middleware verifies the token and checks that the authenticated user has the admin role before allowing access to protected product and order management routes.
Sensitive configuration such as the MongoDB connection string and JWT secret is stored in environment variables.

# Development Environment

# Tools Used

• Visual Studio Code
• Node.js
• npm
• Git and GitHub
• Google Chrome Developer Tools
• MongoDB Atlas
• MongoDB Atlas database interface

# Programming Languages and Frameworks

• JavaScript
• HTML5
• CSS3
• Node.js
• Express.js
• EJS

# Libraries and Technologies

• Mongoose - MongoDB object data modeling
• MongoDB Atlas - Cloud database
• bcrypt - Password hashing
• JSON Web Token (JWT) - Authentication
• cookie-parser - Authentication cookie handling
• dotenv - Environment variable management
• Nodemon - Development server monitoring

# Useful Websites

• MongoDB Atlas Documentation - https://www.mongodb.com/docs/atlas/
• MongoDB Documentation - https://www.mongodb.com/docs/
• Mongoose Documentation - https://www.mongodb.com/docs/
• Express.js Documentation - https://expressjs.com/
• Node.js Documentation - https://nodejs.org/docs/latest/api/
• JSON Web Tokens - https://jwt.io/
• bcrypt npm Package - https://www.npmjs.com/package/bcrypt
• GitHub Documentation - https://docs.github.com/

# Future Work

• Implement customer registration and customer login.
• Develop a persistent shopping cart for customers.
• Improve the checkout process to work directly from the shopping cart.
• Add product search and category filtering.
• Add customer-specific order history and account management.
• Add confirmation and database storage for contact form messages.
• Add login and logout controls to the main website header.
• Further improve the user interface and user experience.
• Deploy the PalmMart application to a cloud hosting platform.
• Add additional order-management features for administrators.
