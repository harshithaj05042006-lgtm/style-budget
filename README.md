# StyleBudget - Smart Fashion E-Commerce Platform

A complete, modern fashion e-commerce website built with pure HTML, CSS, and JavaScript. Shop smart, look great, and stay within your budget!

## 🌟 Features

### ✅ Complete E-Commerce Functionality
- **Category-Based Shopping**: Browse products by Tops, Pants, Shoes, and Accessories
- **Product Cards**: Each product displays with image, name, price, and action buttons
- **Product Details Page**: Click "View Details" to see full product information
- **Multiple Images**: Every product has front and back view images
- **Image Gallery**: Switch between images using thumbnails or navigation buttons
- **Smooth Animations**: Beautiful transitions and hover effects

### 🛒 Shopping Features
- **Shopping Cart**: Add items to cart and see them in "My Selection"
- **Cart Management**: Remove individual items or clear entire cart
- **Real-Time Total**: See cart total update instantly
- **Favorites System**: Like products and save them to favorites
- **Persistent Storage**: Cart and favorites saved across browser sessions

### 💰 Budget Management
- **Budget Setting**: Enter your budget at the start
- **Real-Time Tracking**: See total budget, cart total, and remaining budget
- **Budget Alerts**: Get warnings when you exceed your budget
- **Visual Indicators**: Color-coded remaining budget (green/yellow/red)

### 💬 Feedback System
- **Star Ratings**: Rate your experience from 1-5 stars
- **Comments**: Write detailed feedback
- **Feedback Display**: See all submitted feedback with ratings

### 📱 Responsive Design
- **Mobile-Friendly**: Works perfectly on all devices
- **Hamburger Menu**: Mobile navigation menu
- **Adaptive Layouts**: Grid layouts adjust based on screen size

## 🚀 How to Use

1. **Open the Website**: Simply open `index.html` in your web browser

2. **Set Your Budget**:
   - Enter your budget in the hero section
   - Click "Set Budget" to activate budget tracking

3. **Browse Products**:
   - Scroll through categories: Tops, Pants, Shoes, Accessories
   - Hover over products to see "View Details" button

4. **View Product Details**:
   - Click "View Details" on any product
   - See large images with front/back views
   - Click thumbnails or use arrow buttons to switch images
   - Read product description and style tips
   - Add to cart or like the product

5. **Manage Cart**:
   - Click "Add to Cart" on any product
   - View cart by clicking "Cart" in navigation
   - Remove items or clear entire cart
   - See budget warnings if you exceed your limit

6. **Save Favorites**:
   - Click the ❤️ "Like" button on any product
   - View all favorites in the Favorites section
   - Add favorites to cart or remove them

7. **Submit Feedback**:
   - Go to Feedback section
   - Enter your name
   - Select star rating (1-5)
   - Write your comment
   - Submit to see it displayed below

## 📦 Product Catalog

The website includes 16 real products across 4 categories:

- **Tops** (4 products): Shirts, T-shirts, Polo shirts
- **Pants** (4 products): Jeans, Trousers, Chinos, Joggers
- **Shoes** (4 products): Sneakers, Formal shoes, Canvas shoes, Running shoes
- **Accessories** (4 products): Watch, Backpack, Sunglasses, Belt

All products feature:
- Real images from Unsplash
- Front and back view images
- Detailed descriptions
- Style tips
- Realistic pricing (₹599 - ₹3299)

## 🎨 Design Features

- **Myntra-Style Interface**: Clean, modern e-commerce design
- **White Cards**: Soft shadows and rounded corners
- **Hover Effects**: Zoom on product images, elevated shadows
- **Smooth Animations**: Fade transitions, slide effects
- **Color Scheme**: Purple/pink gradient hero, professional color palette
- **Icons & Emojis**: Visual enhancement throughout

## 💾 Data Persistence

All data is saved in browser localStorage:
- Shopping cart items
- Favorited products
- User budget
- Feedback submissions

Data persists across browser sessions until you clear browser data.

## 🛠️ Technical Details

- **Pure Vanilla JavaScript**: No frameworks or libraries
- **Responsive CSS**: Mobile-first design with media queries
- **Modular Architecture**: Separate managers for cart, favorites, budget
- **Object-Oriented**: Clean class-based structure
- **LocalStorage API**: For data persistence
- **Semantic HTML**: Proper document structure

## 📁 File Structure

```
stylebudget/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # All styling
├── js/
│   ├── models.js          # Data models
│   ├── shoppingDatabase.js # Product catalog
│   ├── productCatalog.js  # Catalog manager
│   ├── cartManager.js     # Cart functionality
│   ├── favoritesManager.js # Favorites functionality
│   ├── budgetTracker.js   # Budget management
│   ├── imageGallery.js    # Image gallery
│   └── app.js             # Main application
└── README.md              # This file
```

## 🌐 Browser Compatibility

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## 📝 Notes

- All product images are loaded from Unsplash CDN
- No backend server required - runs entirely in browser
- Data is stored locally in your browser
- Clear browser data to reset the application

## 🎯 Key Highlights

✅ Real working product detail pages
✅ Actual image switching (front/back views)
✅ Functional shopping cart
✅ Working favorites system
✅ Real-time budget tracking
✅ Feedback system with star ratings
✅ Fully responsive design
✅ No placeholders - all features work!

## 🚀 Ready to Deploy

This is a complete, production-ready website that can be:
- Uploaded to any web hosting service
- Deployed to GitHub Pages
- Hosted on Netlify, Vercel, or similar platforms
- Run locally by opening index.html

Enjoy shopping with StyleBudget! 🛍️✨
