# 🛍️ UPI Store - Ecommerce with UPI Payment Integration

A modern, full-featured ecommerce application built with Next.js 15, TypeScript, and Tailwind CSS, featuring seamless UPI payment integration for testing.

## 🌟 Features

### Shopping Experience

- ✅ **Product Browsing** - Browse products with images, ratings, and pricing
- ✅ **Product Details** - Detailed product pages with image galleries
- ✅ **Shopping Cart** - Add, update, and remove items with real-time totals
- ✅ **Smart Checkout** - Customer information form with validation
- ✅ **UPI Payments** - QR code and payment link generation

### Technical Features

- ✅ **Type-Safe** - Full TypeScript coverage
- ✅ **Responsive Design** - Mobile-first, works on all devices
- ✅ **State Management** - Custom hooks for cart and payment
- ✅ **Persistent Cart** - localStorage integration
- ✅ **GST Calculation** - Automatic 18% tax calculation
- ✅ **Free Shipping** - Above ₹500 orders
- ✅ **Stock Management** - Real-time stock validation
- ✅ **Payment Status** - Success/failure handling

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, or bun

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd upi-integration

# Install dependencies
npm install
# or
bun install

# Run development server
npm run dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 📁 Project Structure

```
upi-integration/
├── app/                      # Next.js App Router pages
│   ├── page.tsx             # Home page
│   ├── layout.tsx           # Root layout with Header/Footer
│   ├── products/            # Products pages
│   │   ├── page.tsx         # Products listing
│   │   └── [id]/page.tsx    # Product detail
│   ├── cart/page.tsx        # Shopping cart
│   ├── checkout/page.tsx    # Checkout & payment
│   ├── payment/             # Payment result pages
│   │   ├── success/page.tsx
│   │   └── failure/page.tsx
│   └── api/                 # API routes
│       └── payment/
│           └── initiate/route.ts
│
├── components/              # React components
│   ├── layout/             # Header, Footer, Navigation
│   ├── products/           # Product display components
│   ├── cart/               # Cart components
│   └── payment/            # Payment components
│
├── lib/                    # Core business logic
│   ├── types/             # TypeScript type definitions
│   ├── data/              # Mock product data
│   ├── utils/             # Utility functions
│   └── payment/           # Payment integration logic
│
├── hooks/                  # Custom React hooks
│   ├── useCart.ts         # Cart state management
│   └── usePayment.ts      # Payment processing
│
└── public/                # Static assets
    ├── products/          # Product images
    └── icons/             # Icon assets
```

## 🎨 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **State:** Custom React Hooks
- **Payments:** UPI Integration
- **QR Codes:** qrcode library

## 💳 UPI Payment Integration

### Test Mode

The app includes a mock UPI payment system for testing:

- 80% success rate in test mode
- Generates QR codes and payment links
- Simulates payment verification

### Configuration

Create `.env.local` file:

```env
# Base URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# UPI Merchant Configuration
NEXT_PUBLIC_UPI_MERCHANT_ID=your_merchant_id
NEXT_PUBLIC_UPI_MERCHANT_NAME=Your Store Name
NEXT_PUBLIC_UPI_VPA=yourstore@upi

# Payment Gateway API Keys
UPI_API_KEY=your_api_key_here
UPI_API_SECRET=your_api_secret_here
UPI_WEBHOOK_SECRET=your_webhook_secret_here

# Payment Gateway URL
PAYMENT_GATEWAY_URL=https://api.your-payment-gateway.com

# Environment
NODE_ENV=development
```

## 📦 Available Scripts

```bash
# Development
npm run dev          # Start dev server
bun dev             # Start with Bun

# Production
npm run build       # Build for production
npm start           # Start production server

# Linting
npm run lint        # Run ESLint
```

## 🛒 Shopping Flow

1. **Browse Products** → Home page or Products page
2. **View Details** → Click any product
3. **Add to Cart** → Select quantity and add
4. **Review Cart** → Update quantities or remove items
5. **Checkout** → Enter customer information
6. **Pay with UPI** → Scan QR or use payment link
7. **Confirmation** → Success or failure page

## 📊 Product Data

10 sample products across 4 categories:

- 📱 Electronics (Headphones, Smartwatch, Speaker, Mouse)
- 👕 Fashion (T-Shirts)
- 🏠 Home & Living (Chair, Bottle, Yoga Mat, Lamp)
- 📚 Books (Programming books)

Located in: `lib/data/products.ts`

## 🎯 Key Components

### Layout Components

- **Header** - Navigation with cart badge
- **Footer** - Multi-column footer
- **Navigation** - Category navigation

### Product Components

- **ProductCard** - Grid item with image, price, ratings
- **ProductGrid** - Responsive product grid
- **ProductDetails** - Full product page

### Cart Components

- **CartItem** - Editable cart item
- **CartSummary** - Order totals with GST
- **CartButton** - Smart add-to-cart button

### Payment Components

- **UPIPaymentButton** - Payment initiator
- **PaymentQRCode** - QR code generator
- **PaymentStatus** - Success/failure display

## 🔧 Customization

### Add New Products

Edit `lib/data/products.ts`:

```typescript
{
  id: 'prod-011',
  name: 'Your Product',
  description: 'Product description',
  price: 1999,
  originalPrice: 2999,
  currency: 'INR',
  category: 'electronics',
  image: '/products/your-image.jpg',
  stock: 50,
  inStock: true,
  rating: 4.5,
  reviews: 100,
}
```

### Modify Tax Rate

Edit `lib/utils/cart.ts`:

```typescript
const TAX_RATE = 0.18; // Change to your tax rate
```

### Change Shipping Threshold

```typescript
const SHIPPING_THRESHOLD = 500; // Free shipping above this amount
const SHIPPING_COST = 50; // Shipping fee
```

## 🎨 Styling

Built with Tailwind CSS. Customize in:

- `tailwind.config.ts` - Theme configuration
- `app/globals.css` - Global styles

## 🐛 Development Notes

### Testing Payments

- Payments are in test mode by default
- 80% success rate for testing both scenarios
- No actual payment gateway integration required for testing

### Adding Real Payment Gateway

1. Update `lib/payment/upi.ts`
2. Implement actual API calls
3. Update webhook handling
4. Add payment verification

## 📝 Documentation

- **PHASE_1_COMPLETE.md** - Core structure details
- **PHASE_2_COMPLETE.md** - Components documentation
- **PHASE_3_COMPLETE.md** - Pages and routing

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is created for testing UPI integration.

## 🎉 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS
- All open-source contributors

## 📧 Support

For questions or issues, please open an issue in the repository.

---

**Built with ❤️ using Next.js 15, TypeScript, and Tailwind CSS**
