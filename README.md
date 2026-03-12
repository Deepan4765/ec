# Aster - Modern E-Commerce Website Template

A professional, fully-featured, responsive e-commerce website template built with **React**, **Vite**, and **Tailwind CSS**. This project showcases best practices for modern web development including component-driven architecture, state management, and accessible UI patterns.

![Aster E-Commerce](/public/screenshot.png)

## 🎯 Features

### ✨ Pages & Functionality
- **Home Page** - Hero banner, featured categories, best sellers, promotional tiles, newsletter signup
- **Category Listing** - Filterable products with sort options, pagination, responsive grid
- **Product Detail** - Image gallery with zoom, detailed specifications, customer reviews, related products
- **Shopping Cart** - Add/remove items, quantity adjustment, order summary with calculated taxes/shipping
- **Checkout** - Multi-step checkout (Shipping → Payment → Review) with form validation
- **Order Confirmation** - Order details, tracking info, and recommended products
- **Login/Signup** - Authentication forms with validation (mock implementation)
- **User Profile** - Order history, saved addresses, account settings
- **Wishlist** - Save favorite products, move to cart functionality
- **404 Page** - Friendly error page with navigation options

### 🎨 UI Components
- **ProductCard** - Image hover effects, badges, ratings, quick add, wishlist
- **ProductGallery** - Multi-image viewer with thumbnails and zoom
- **Header** - Sticky navigation with search, cart badge, theme toggle
- **MegaMenu** - Category navigation with dropdown menus
- **Filters Panel** - Price range, rating, brand filters with accordion
- **Rating Stars** - Reusable star rating display and input
- **Modal & Toast** - Accessible modal dialogs and notification toasts
- **Pagination** - Smart pagination with page number limits
- **Skeleton Loaders** - Loading states for better UX
- **Empty States** - Contextual empty state messages

### 🔧 Technical Features
- **State Management** - Context API for Cart and Wishlist with localStorage persistence
- **Responsive Design** - Mobile-first, 12-column grid system
- **Accessibility** - WCAG AA compliant, keyboard navigation, ARIA labels
- **Performance** - Lazy loading images, code splitting, optimized assets
- **Theming** - Light/dark mode toggle with Tailwind CSS
- **Mock Services** - Simulated API calls with realistic delays
- **TypeSafe Components** - Well-structured React components with prop validation
- **Animations** - Smooth transitions and subtle animations (150-250ms)

## 📁 Project Structure

```
ecommerce/
├── src/
│   ├── components/
│   │   ├── header/              # Header with search and cart
│   │   │   └── Header.jsx
│   │   ├── navigation/          # Navigation and footer
│   │   │   ├── MegaMenu.jsx
│   │   │   └── Footer.jsx
│   │   ├── product/             # Product-related components
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductGallery.jsx
│   │   │   ├── ReviewList.jsx
│   │   │   ├── QuickViewModal.jsx
│   │   │   └── FiltersPanel.jsx
│   │   └── ui/                  # Reusable UI components
│   │       ├── RatingStars.jsx
│   │       ├── Badge.jsx
│   │       ├── Toast.jsx
│   │       ├── Modal.jsx
│   │       ├── Skeleton.jsx
│   │       ├── Breadcrumbs.jsx
│   │       ├── Price.jsx
│   │       ├── QuantityStepper.jsx
│   │       ├── Tabs.jsx
│   │       ├── Accordion.jsx
│   │       ├── EmptyState.jsx
│   │       ├── Pagination.jsx
│   │       └── Tooltip.jsx
│   ├── pages/                   # Page components
│   │   ├── Home.jsx
│   │   ├── Category.jsx
│   │   ├── Product.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── OrderConfirmation.jsx
│   │   ├── Auth.jsx
│   │   ├── Profile.jsx
│   │   ├── Wishlist.jsx
│   │   └── NotFound.jsx
│   ├── hooks/                   # Custom hooks
│   │   ├── useCart.js
│   │   ├── useWishlist.js
│   │   ├── useLocalStorage.js
│   │   └── useDebounce.js
│   ├── context/                 # Context providers
│   │   ├── CartContext.jsx
│   │   └── WishlistContext.jsx
│   ├── services/                # Mock API services
│   │   ├── products.js
│   │   ├── categories.js
│   │   └── reviews.js
│   ├── data/                    # Mock data
│   │   ├── products.json
│   │   ├── categories.json
│   │   └── reviews.json
│   ├── index.css               # Global styles
│   ├── App.jsx                 # Main app component
│   └── main.jsx                # Entry point
├── public/                      # Static assets
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
```bash
cd ecommerce
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized build will be generated in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization Guide

### Changing Colors & Theme

Edit `tailwind.config.js` to customize the color palette:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        600: '#7c3aed',  // Change primary color
      },
      accent: {
        500: '#f59e0b',  // Change accent color
      },
    },
  },
}
```

### Updating Product Data

Edit `src/data/products.json` to add your own products:

```json
{
  "id": 11,
  "name": "Your Product Name",
  "price": 99.99,
  "image": "https://example.com/image.jpg",
  "category": "electronics",
  "rating": 4.5,
  "reviewCount": 120,
  "stock": 25,
  "badge": "Sale",
  "description": "Product description here..."
}
```

### Adding Categories

Edit `src/data/categories.json`:

```json
{
  "id": 7,
  "name": "New Category",
  "slug": "new-category",
  "icon": "ShoppingBag",
  "color": "bg-cyan-100 dark:bg-cyan-900"
}
```

### Customizing Styling

Global styles are in `src/index.css`. Component-specific styles use Tailwind utility classes.

To add custom CSS classes:

```css
@layer components {
  .my-custom-class {
    @apply px-4 py-2 rounded-lg font-semibold transition-colors;
  }
}
```

## 🔌 Integrating Real APIs

### Replace Mock Services

Update `src/services/products.js` to call real endpoints:

```javascript
export const getProducts = async (filters = {}) => {
  const params = new URLSearchParams(filters)
  const response = await fetch(`/api/products?${params}`)
  return response.json()
}
```

### Update Environment Variables

Create `.env` file:

```
VITE_API_URL=https://your-api.com
VITE_API_KEY=your-key-here
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL
```

### Connect Real Cart/Wishlist

Replace localStorage with API calls in `src/context/CartContext.jsx`:

```javascript
const addToCart = useCallback(async (product, quantity) => {
  const response = await fetch('/api/cart', {
    method: 'POST',
    body: JSON.stringify({ productId: product.id, quantity }),
  })
  const updatedCart = await response.json()
  setCart(updatedCart)
}, [])
```

## 📱 Responsive Breakpoints

The project uses Tailwind CSS breakpoints:

```
sm: 640px    (tablets)
md: 768px    (small laptops)
lg: 1024px   (desktops)
xl: 1280px   (large desktops)
2xl: 1536px  (extra large)
```

## ♿ Accessibility Features

- **Semantic HTML** - Proper heading hierarchy, landmark elements
- **ARIA Labels** - Screen reader support with aria-label, aria-live
- **Keyboard Navigation** - Full keyboard support for all interactive elements
- **Focus Management** - Visible focus rings and proper focus trapping
- **Color Contrast** - WCAG AA compliant (4.5:1 minimum)
- **Alt Text** - All images have descriptive alt text
- **Form Labels** - All inputs properly labeled

## ⚡ Performance Tips

1. **Optimize Images** - Use tools like ImageOptim to compress images
2. **Code Splitting** - Routes are automatically split by Vite
3. **Lazy Load** - Use `loading="lazy"` attribute on images
4. **Caching** - Configure your server to cache static assets
5. **Minify CSS/JS** - Automatically handled by Vite build

## 🧪 Testing

Components can be tested using React Testing Library:

```javascript
import { render, screen } from '@testing-library/react'
import { ProductCard } from './ProductCard'

test('displays product name', () => {
  const product = { id: 1, name: 'Test Product' }
  render(<ProductCard product={product} />)
  expect(screen.getByText('Test Product')).toBeInTheDocument()
})
```

## 📚 Dependencies

### Core
- **react** - UI library
- **react-dom** - React for web
- **react-router-dom** - Client-side routing
- **lucide-react** - Icon library

### Styling
- **tailwindcss** - Utility-first CSS framework
- **postcss** - CSS processing
- **autoprefixer** - Vendor prefixes

### Development
- **vite** - Build tool and dev server
- **@vitejs/plugin-react** - React plugin for Vite

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 License

This template is free to use and modify for personal and commercial projects.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 💡 Best Practices Used

1. **Component Composition** - Small, reusable components
2. **Props Drilling** - Context API for global state
3. **Custom Hooks** - Encapsulated logic (useCart, useWishlist)
4. **Error Handling** - Try-catch in services, error boundaries
5. **Loading States** - Skeleton loaders and spinners
6. **Empty States** - User-friendly empty messages
7. **Form Validation** - Client-side validation before submit
8. **Optimistic UI** - Immediate feedback on actions
9. **Responsive Images** - Lazy loading and srcSet
10. **Performance** - Code splitting and lazy routes

## 🔐 Security Notes

- **Never commit secrets** - Use .env files for sensitive data
- **Validate all inputs** - Both client and server validation
- **Sanitize output** - Prevent XSS attacks
- **Use HTTPS** - Always in production
- **CSRF Protection** - If using real backend
- **Rate Limiting** - Implement on server-side APIs

## 📞 Support

For questions or issues, please check the documentation or create an issue in the repository.

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Router Docs](https://reactrouter.com)
- [Vite Guide](https://vitejs.dev)

---

**Happy Coding! 🚀** Build something amazing with Aster!
