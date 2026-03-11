# ShopHub - Premium E-commerce Frontend

A modern, fully responsive e-commerce website built with React.js, featuring a clean minimalist design, advanced filtering, and smooth user experience.

## ✨ Features

### Core Functionality
- 🛍️ **Product Catalog** - Browse 20+ curated products with high-quality images
- 🔍 **Advanced Search** - Real-time search across product titles and descriptions
- 🏷️ **Smart Filtering** - Filter by category, price range, and sort options
- 🛒 **Shopping Cart** - Add, remove, and manage quantities with live updates
- ❤️ **Wishlist** - Save favorite products for later
- 💾 **Persistent Storage** - Cart and wishlist saved in localStorage
- 🔔 **Toast Notifications** - Real-time feedback for user actions

### UI/UX Excellence
- 🎨 **Minimalist Design** - Clean slate-900 color scheme inspired by Apple/Nike
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- ✨ **Smooth Animations** - Subtle hover effects and transitions
- 🧭 **Breadcrumb Navigation** - Easy navigation on product pages
- 💰 **Price Display** - Original price, discount, and savings shown
- ⭐ **Rating System** - Visual star ratings for products
- 📊 **Product Counter** - Shows filtered results count
- 🎯 **Empty States** - Beautiful empty cart/wishlist designs

### Advanced Features
- 💲 **Price Range Slider** - Interactive price filtering
- 📂 **Sidebar Filters** - Organized category and sort options
- 🏷️ **Product Badges** - Sale tags and stock indicators
- 🚚 **Shipping Info** - Free shipping indicators
- 🔄 **Quick Add** - Add to cart from product cards
- 📈 **Sort Options** - Price (low/high) and rating sorting
- 🎁 **Related Products** - Smart product recommendations

## 🛠️ Tech Stack

- **React.js 18** - Modern functional components with Hooks
- **React Router DOM v6** - Client-side routing
- **Tailwind CSS 3** - Utility-first styling
- **Context API** - Global state management
- **LocalStorage** - Data persistence
- **Unsplash Images** - High-quality product photos

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js              # Navigation with cart/wishlist counters
│   ├── Footer.js              # Footer with links
│   ├── ProductCard.js         # Reusable product card with quick actions
│   ├── CategoryCard.js        # Category cards with images
│   ├── SearchBar.js           # Search input component
│   ├── CartItem.js            # Cart item with quantity controls
│   ├── RatingStars.js         # Star rating display
│   ├── Toast.js               # Notification component
│   ├── Breadcrumb.js          # Navigation breadcrumbs
│   ├── PriceFilter.js         # Price range slider
│   └── LoadingSpinner.js      # Loading state component
├── pages/
│   ├── Home.js                # Landing page with hero & featured products
│   ├── Products.js            # Product catalog with sidebar filters
│   ├── ProductDetails.js      # Detailed product view
│   ├── Cart.js                # Shopping cart with summary
│   └── Wishlist.js            # Saved products
├── context/
│   └── AppContext.js          # Global state management
├── data/
│   └── products.json          # 20 product dataset
├── App.js                     # Main app component
├── index.js                   # Entry point
└── index.css                  # Global styles & animations
```

## 🚀 Installation & Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Start the development server:**
```bash
npm start
```

3. **Open your browser:**
Navigate to `http://localhost:3000`

The app will automatically reload when you make changes.

## 📱 Available Pages

| Page | Route | Description |
|------|-------|-------------|
| **Home** | `/` | Hero section, categories, featured products, stats |
| **Products** | `/products` | Full catalog with sidebar filters & search |
| **Product Details** | `/product/:id` | Detailed view with related products |
| **Cart** | `/cart` | Shopping cart with order summary |
| **Wishlist** | `/wishlist` | Saved favorite products |

## 🎨 Key Features Breakdown

### Home Page
- Elegant hero section with gradient background
- Interactive category cards with hover effects
- Featured products showcase
- Trust indicators (stats section)
- Special offers banner

### Products Page
- **Sidebar Filters:**
  - Category selection
  - Price range slider
  - Sort options (price, rating)
- Real-time search
- Product count display
- Empty state with clear filters option

### Product Details
- Breadcrumb navigation
- Large product image
- Price with discount display
- Stock & shipping info
- Add to cart/wishlist buttons
- Trust badges (free shipping, verified, easy return)
- Related products carousel

### Shopping Cart
- Item list with images
- Quantity controls (+/-)
- Remove item option
- Order summary with tax calculation
- Free shipping indicator
- Sticky checkout sidebar

### Wishlist
- Grid layout of saved products
- Quick add to cart
- Remove from wishlist
- Empty state design

## Customization

### Adding More Products
Edit `src/data/products.json` to add more products. Each product should have:
- id (unique number)
- title (string)
- category (string)
- price (number)
- image (URL string)
- rating (number 0-5)
- description (string)

### Styling
The project uses Tailwind CSS. Customize colors in `tailwind.config.js`:
```javascript
colors: {
  primary: '#3b82f6',  // Change primary color
  secondary: '#8b5cf6', // Change secondary color
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for learning or commercial purposes.
