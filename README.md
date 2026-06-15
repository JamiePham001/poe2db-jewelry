# Ecommerce Storefront

## Project Overview

A full-stack ecommerce storefront built with **Node.js and Express.js**. It provides a shopping platform for fashion and other goods like tech, featuring separate catalogue sections for men's and women's items, product browsing capabilities, and an admin interface for inventory management.

## Key Features

### 🛒 Shopping Experience

- **Homepage**: Displays one unique product from each category to showcase variety
- **Product Catalogue**: Browse products organised by gender (Men/Women) and category
- **Category Organization**:
  - Men's: Clothing, Shoes
  - Women's: Clothing, Dresses, Shoes, Tops
  - All Shoes: Unified shoe collection across genders
- **Individual Product Pages**: Detailed product views with information and imagery
- **Search Functionality**: Find products across the catalog
- **Dynamic Item Cards**: Reusable product display components

### 🔧 Admin Features

- **Admin Dashboard**: Complete product management interface
- **Product Updates**: Modify product details (price, name, category, etc.)
- **Security**: Admin page access control via security middleware

### ⚡ Performance Features

- **Response Caching**: 5-minute cache on HTTP responses for improved performance
- **Database Caching**: In-memory cache for product queries to reduce database calls
- **Efficient Queries**: Optimised SQL queries to fetch specific product categories

## Technology Stack

### Backend

- **Framework**: Express.js 5.1.0
- **Node.js Runtime**: Server-side JavaScript execution
- **View Engine**: EJS (Embedded JavaScript templating)

### Database

- **PostgreSQL** (pg 8.16.3): Relational database for product storage and management
- **Connection Pooling**: Efficient database connection management via pg pool

### Frontend

- **EJS Templates**: Server-side rendering for dynamic HTML
- **CSS**: Modular stylesheets for consistent UI
- **JavaScript**: Client-side interactivity and form handling

### Validation & Security

- **express-validator** 7.2.1: Input validation and sanitization
- **dotenv** 17.2.2: Environment variable management for sensitive configuration

## Project Structure

```
poe2db-jewelry/
├── app.js                          # Main Express application entry point
├── package.json                    # Project dependencies and metadata
├── controllers/                    # Route handlers and business logic
│   ├── index.js                   # Homepage and general handlers
│   ├── mens.js                    # Men's section handlers
│   └── womens.js                  # Women's section handlers
├── models/                         # Database layer
│   ├── pool.js                    # PostgreSQL connection pool
│   ├── populatedb.js              # Database seeding script
│   └── queries.js                 # Database query functions
├── routes/                         # URL route definitions
│   ├── index.js                   # Homepage and general routes
│   ├── mens.js                    # Men's catalogue routes
│   └── womens.js                  # Women's catalogue routes
├── views/                          # EJS template files
│   ├── index.ejs                  # Homepage template
│   ├── product.ejs                # Product detail template
│   ├── search.ejs                 # Search results template
│   ├── shoes.ejs                  # All shoes collection template
│   ├── admin/                     # Admin templates
│   │   ├── admin.ejs              # Admin dashboard
│   │   └── update-item.ejs        # Product update form
│   ├── mens/                      # Men's section templates
│   │   ├── mens.ejs               # Men's homepage
│   │   ├── clothing.ejs           # Men's clothing
│   │   └── shoes.ejs              # Men's shoes
│   ├── women's/                    # Women's section templates
│   │   ├── women's.ejs             # Women's homepage
│   │   ├── clothing.ejs           # Women's clothing
│   │   ├── dresses.ejs            # Women's dresses
│   │   ├── shoes.ejs              # Women's shoes
│   │   └── tops.ejs               # Women's tops
│   └── partials/                  # Reusable template components
│       ├── header.ejs             # Navigation header
│       └── itemCard.ejs           # Product card component
├── public/                         # Static client-side files
│   ├── adminSecurity.js           # Admin access control script
│   └── css/                       # Stylesheets
│       ├── admin.css              # Admin interface styling
│       ├── header.css             # Header/navigation styling
│       └── index.css              # Global styling
└── README.md                       # Project documentation
```

## Core Functionality

### Database Layer (`models/queries.js`)

- **Product Retrieval**: Functions to fetch all products, shoes, men's wear, women's wear
- **Category Filtering**: Queries using SQL `ILIKE` and `WHERE` clauses for category-specific searches
- **Product Updates**: Dynamic update queries for modifying inventory
- **Caching System**: 5-minute in-memory cache to minimise database queries

### Routing System

- **Base Routes** (`/`): Homepage, product details, shoes catalogue, search, admin
- **Men's Routes** (`/men`): Men's catalogue, clothing, shoes
- **Women's Routes** (`/women`): Women's catalogue, clothing, dresses, shoes, tops

### View Rendering

- Server-side rendering with EJS for dynamic content
- Component-based partials for code reusability
- Responsive layout supporting desktop and mobile views

## API Endpoints

### Public Routes

| Route                 | Handler             | Purpose                         |
| --------------------- | ------------------- | ------------------------------- |
| `GET /`               | `getIndex`          | Homepage with featured products |
| `GET /product/:slug`  | `getProductByTitle` | Individual product detail page  |
| `GET /shoes`          | `getShoes`          | All shoes catalog               |
| `GET /search`         | Search handler      | Product search results          |
| `GET /men`            | Men's home          | Men's catalog homepage          |
| `GET /men/clothing`   | Men's clothing      | Men's clothing products         |
| `GET /men/shoes`      | Men's shoes         | Men's shoes                     |
| `GET /women`          | Women's home        | Women's catalog homepage        |
| `GET /women/clothing` | Women's clothing    | Women's clothing                |
| `GET /women/dresses`  | Women's dresses     | Women's dresses                 |
| `GET /women/shoes`    | Women's shoes       | Women's shoes                   |
| `GET /women/tops`     | Women's tops        | Women's tops                    |

### Admin Routes

| Route                | Handler        | Purpose                |
| -------------------- | -------------- | ---------------------- |
| `GET /admin`         | `getAdmin`     | Admin dashboard        |
| `POST /admin/update` | Product update | Modify product details |

## Server Configuration

- **Port**: 3000
- **Host**: localhost
- **Cache Control**: Public responses cached for 5 minutes (300 seconds)
- **Error Handling**: Custom 404 error handling and error middleware
- **Static Files**: Served from `/public` directory

## Dependencies

| Package           | Version | Purpose               |
| ----------------- | ------- | --------------------- |
| express           | 5.1.0   | Web framework         |
| ejs               | 3.1.10  | Template engine       |
| pg                | 8.16.3  | PostgreSQL client     |
| express-validator | 7.2.1   | Input validation      |
| dotenv            | 17.2.2  | Environment variables |

## Security Considerations

- Admin interface protected by `adminSecurity.js` middleware
- Input validation using express-validator
- Environment variables stored in `.env` file (not committed to version control)
- SQL injection prevention through parameterized queries

## Getting Started

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Environment Setup**

   - Create `.env` file with PostgreSQL connection details
   - Configure database URL and credentials

3. **Database Setup**

   ```bash
   node models/populatedb.js
   ```

4. **Start Server**
   ```bash
   node app.js
   ```
   - Server runs on `http://localhost:3000`

## Future Enhancement Opportunities

- Shopping cart and checkout functionality
- User authentication and accounts
- Order history and tracking
- Product ratings and reviews
- Wishlist feature
- Email notifications
- Payment gateway integration
- Advanced search filters
- Product recommendations
- Analytics dashboard
