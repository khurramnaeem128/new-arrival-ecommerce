
import { useEffect, useState } from 'react'
import products from './product.js'
import AdminDashboard from './AdminDashboard.jsx'
import Chatbot from './Chatbot.jsx'
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  User,
  ArrowRight,
  Star,
  X,
  Plus,
  Minus,
  Trash2,
  Truck,
  ShieldCheck,
  Headphones,
} from 'lucide-react'
import './App.css'

const Facebook = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.5v3h2.6v8z" />
  </svg>
)

const Instagram = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
  </svg>
)

const Youtube = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M23 7a3 3 0 0 0-2.1-2.1C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7a31 31 0 0 0-.5 5 31 31 0 0 0 .5 5 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5A3 3 0 0 0 23 17a31 31 0 0 0-.5-5 31 31 0 0 0-.5-5zM9.7 15.5v-7l6 3.5z" />
  </svg>
)

const TikTok = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M19.6 7.1a5.6 5.6 0 0 1-3.4-1.2v7.5a5.7 5.7 0 1 1-5.7-5.7c.4 0 .8 0 1.2.1v3.1a2.7 2.7 0 1 0 1.6 2.5V2h3a5.6 5.6 0 0 0 3.3 3.3z" />
  </svg>
)

const WhatsApp = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.5 0 .17 5.33.17 11.88c0 2.09.55 4.13 1.59 5.93L.07 24l6.34-1.66a11.9 11.9 0 0 0 5.64 1.43h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.24-6.15-3.42-8.41ZM12.06 21.75a9.88 9.88 0 0 1-5.03-1.37l-.36-.21-3.76.99 1-3.66-.23-.38a9.86 9.86 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.87-9.89 9.87Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
  </svg>
)

const Google = ({ size = 18 }) => (
  <svg viewBox="0 0 48 48" width={size} height={size}>
    <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5h6.6c3.9-3.6 6.1-8.8 6.1-14.9z" />
    <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.7l-6.6-5c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2A20 20 0 0 0 24 44z" />
    <path fill="#FBBC05" d="M12.6 27.9a12 12 0 0 1 0-7.8v-5.2H5.8a20 20 0 0 0 0 18.2z" />
    <path fill="#EA4335" d="M24 11.7c3 0 5.6 1 7.7 3.1l5.8-5.8C34 5.7 29.5 4 24 4A20 20 0 0 0 5.8 14.9l6.8 5.2c1.6-4.8 6.1-8.4 11.4-8.4z" />
  </svg>
)

const API = 'http://localhost:5001/api'
const ADMIN_EMAIL = 'contact.khurram1@gmail.com'

const authInputStyle = {
  width: '100%',
  boxSizing: 'border-box',
  padding: '13px 14px',
  border: '1px solid #d7ded9',
  borderRadius: 9,
  fontSize: 15,
  outline: 'none',
  background: '#fff',
  color: '#17231f'
}

const categories = [
  'All Products',
  'Shoes',
  'Clothing',
  'Watches',
  'Electronics',
  'Bags',
  'Accessories',
  'Home & Living',
  'Beauty & Personal Care'
]

const requiresSize = product =>
  ['Shoes', 'Clothing'].includes(product?.category)

const getDiscountPercent = product => {
  const oldPrice = Number(
    product?.oldPrice ?? product?.old_price ?? 0
  )
  const price = Number(product?.price || 0)

  if (oldPrice <= price || oldPrice <= 0 || price <= 0) {
    return 0
  }

  return Math.round(((oldPrice - price) / oldPrice) * 100)
}

function App() {
  const [displayProducts, setDisplayProducts] = useState(products)
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [activeCategory, setActiveCategory] = useState('All Products')
  const [currentPage, setCurrentPage] = useState('home')
  const [searchTerm, setSearchTerm] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [checkoutLoading, setCheckoutLoading] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')

  const [checkoutForm, setCheckoutForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    address: '',
    payment_method: 'Cash on Delivery',
    payment_transaction_id: ''
  })

  const [selectedColors, setSelectedColors] = useState({})
  const [selectedSizes, setSelectedSizes] = useState({})
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectionError, setSelectionError] = useState('')

  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState('login')

  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  })

  const [currentUser, setCurrentUser] = useState(null)

  const [authToken, setAuthToken] = useState(
    () => localStorage.getItem('newArrivalToken') || ''
  )

  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState('')
  const [authMessage, setAuthMessage] = useState('')

  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(false)
  const [ordersError, setOrdersError] = useState('')
  const [ordersOpen, setOrdersOpen] = useState(false)

  const [complaints, setComplaints] = useState([])
  const [complaintsOpen, setComplaintsOpen] = useState(false)
  const [complaintsLoading, setComplaintsLoading] = useState(false)
  const [complaintsError, setComplaintsError] = useState('')
  const [complaintsMessage, setComplaintsMessage] = useState('')
  const [complaintForm, setComplaintForm] = useState({
    order_id: '',
    subject: '',
    message: ''
  })

  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false)

  // LOAD PRODUCTS FROM DATABASE
  const loadProducts = async () => {
    try {
      const response = await fetch(`${API}/products`)
      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error('Could not load database products')
      }

      const databaseProducts = Array.isArray(data.products)
        ? data.products
        : []

      const updatedProducts = databaseProducts.map(dbProduct => {
        const existingProduct = products.find(
          product =>
            Number(product.id) === Number(dbProduct.id) ||
            product.name?.toLowerCase() === dbProduct.name?.toLowerCase()
        )

        return {
          ...(existingProduct || {}),
          id: Number(dbProduct.id),
          name: dbProduct.name,
          category: dbProduct.category,
          price: Number(dbProduct.price || 0),
          oldPrice: Number(
            dbProduct.old_price ?? existingProduct?.oldPrice ?? 0
          ),
          description:
            dbProduct.description || existingProduct?.description || '',
          image: existingProduct?.image || dbProduct.image || '',
          stock: Number(dbProduct.stock ?? existingProduct?.stock ?? 0),
          colors: existingProduct?.colors || [],
          sizes: existingProduct?.sizes || [],
          rating: existingProduct?.rating ?? 5
        }
      })

      setDisplayProducts(updatedProducts)
    } catch (error) {
      console.error('PRODUCTS ERROR:', error)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  // RESTORE CUSTOMER SESSION
  useEffect(() => {
    if (!authToken) {
      setCurrentUser(null)
      return
    }

    fetch(`${API}/auth/profile`, {
      headers: {
        Authorization: `Bearer ${authToken}`
      }
    })
      .then(async response => {
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Session expired')
        }

        setCurrentUser(data.user)
      })
      .catch(() => {
        localStorage.removeItem('newArrivalToken')
        setAuthToken('')
        setCurrentUser(null)
      })
  }, [authToken])

  // LOAD CART
  const loadCart = async (token = authToken) => {
    if (!token) {
      setCart([])
      return
    }

    try {
      const response = await fetch(`${API}/cart`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not load cart')
      }

      const savedCart = (data.cart || []).map(item => {
        const product = displayProducts.find(
          p => p.id === Number(item.product_id)
        ) || products.find(
          p => p.id === Number(item.product_id)
        )

        const color = product?.colors?.find(
          c => c.name === item.selected_color
        )

        return {
          ...(product || {}),
          id: Number(item.product_id),
          cartId: Number(item.id),
          cartKey: String(item.id),
          name: item.name || product?.name,
          price: Number(item.price || product?.price || 0),
          image: product?.image || item.image,
          selectedColor: color || (
            item.selected_color
              ? {
                  name: item.selected_color,
                  image: product?.image
                }
              : null
          ),
          selectedSize: item.selected_size || '',
          quantity: Number(item.quantity)
        }
      })

      setCart(savedCart)
    } catch (error) {
      console.error('LOAD CART ERROR:', error.message)
    }
  }

  useEffect(() => {
    if (authToken) {
      loadCart(authToken)
    } else {
      setCart([])
    }
  }, [authToken, displayProducts])

  // LOGIN / SIGNUP
  const handleAuthSubmit = async event => {
    event.preventDefault()
    setAuthLoading(true)
    setAuthError('')
    setAuthMessage('')

    const endpoint = authMode === 'signup' ? 'signup' : 'login'

    try {
      const response = await fetch(`${API}/auth/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(
          authMode === 'signup'
            ? authForm
            : {
                email: authForm.email,
                password: authForm.password
              }
        )
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed')
      }

      localStorage.setItem('newArrivalToken', data.token)
      setAuthToken(data.token)
      setCurrentUser(data.user)
      setAuthMessage(data.message || 'Success!')

      setAuthForm({
        name: '',
        email: '',
        password: '',
        phone: ''
      })

      setTimeout(() => setAuthOpen(false), 700)
    } catch (error) {
      setAuthError(error.message || 'Something went wrong.')
    } finally {
      setAuthLoading(false)
    }
  }

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem('newArrivalToken')
    setAuthToken('')
    setCurrentUser(null)
    setCart([])
    setOrders([])
    setOrdersOpen(false)
    setComplaints([])
    setComplaintsOpen(false)
    setAdminDashboardOpen(false)
    setAuthMessage('You have been logged out.')
    setAuthError('')
    setAuthMode('login')
  }

  const getSelectedColor = product =>
    selectedColors[product.id] || null

  const getSelectedSize = product =>
    selectedSizes[product.id] || ''

  const getProductImage = (product, color) =>
    color?.image || product.colors?.[0]?.image || product.image

  const selectColor = (productId, color) => {
    setSelectedColors(prev => ({
      ...prev,
      [productId]: color
    }))
    setSelectionError('')
  }

  const selectSize = (productId, size) => {
    setSelectedSizes(prev => ({
      ...prev,
      [productId]: size
    }))
    setSelectionError('')
  }

  // ADD TO CART
  const addToCart = async product => {
    const selectedColor = getSelectedColor(product)
    const selectedSize = getSelectedSize(product)

    if (product.colors?.length > 0 && !selectedColor) {
      setSelectedProduct(product)
      setSelectionError('Please select a colour before adding this product to your cart.')
      return
    }

    if (requiresSize(product) && !selectedSize) {
      setSelectedProduct(product)
      setSelectionError('Please select a size before adding this product to your cart.')
      return
    }

    if (!authToken) {
      setAuthMode('login')
      setAuthError('Please login before adding products to your cart.')
      setAuthOpen(true)
      return
    }

    try {
      const response = await fetch(`${API}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`
        },
        body: JSON.stringify({
          product_id: product.id,
          quantity: 1,
          selected_color: selectedColor?.name || null,
          selected_size: selectedSize || null
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not add product')
      }

      await loadCart(authToken)
      setSelectionError('')
      setSelectedProduct(null)
      setCartOpen(true)
    } catch (error) {
      alert(error.message)
    }
  }

  // UPDATE QUANTITY
  const updateQuantity = async (cartKey, change) => {
    const item = cart.find(product => product.cartKey === cartKey)

    if (!item || !item.cartId) return

    const newQuantity = item.quantity + change

    try {
      const response = await fetch(
        `${API}/cart/${item.cartId}`,
        {
          method: newQuantity <= 0 ? 'DELETE' : 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`
          },
          ...(newQuantity > 0
            ? {
                body: JSON.stringify({
                  quantity: newQuantity
                })
              }
            : {})
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not update quantity')
      }

      await loadCart(authToken)
    } catch (error) {
      alert(error.message)
    }
  }

  // REMOVE FROM CART
  const removeFromCart = async cartKey => {
    const item = cart.find(product => product.cartKey === cartKey)

    if (!item || !item.cartId) return

    try {
      const response = await fetch(
        `${API}/cart/${item.cartId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${authToken}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not remove product')
      }

      await loadCart(authToken)
    } catch (error) {
      alert(error.message)
    }
  }

  // CHECKOUT
  const handleCheckout = async event => {
    event.preventDefault()

    if (!authToken) {
      setCheckoutError('Please login first.')
      return
    }

    setCheckoutLoading(true)
    setCheckoutError('')

    try {
      const response = await fetch(`${API}/orders/checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`
        },
        body: JSON.stringify(checkoutForm)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Checkout failed')
      }

      setCart([])
      setCheckoutOpen(false)
      setCartOpen(false)

      setCheckoutForm({
        full_name: '',
        email: '',
        phone: '',
        address: '',
        payment_method: 'Cash on Delivery',
        payment_transaction_id: ''
      })

      await loadProducts()

      const successMessage =
        checkoutForm.payment_method === 'JazzCash'
          ? `Order placed successfully! Order ID: ${data.order.id}. Your JazzCash payment is pending admin verification.`
          : `Order placed successfully! Order ID: ${data.order.id}`

      alert(successMessage)
    } catch (error) {
      setCheckoutError(error.message)
    } finally {
      setCheckoutLoading(false)
    }
  }

  // LOAD ORDERS
  const loadOrders = async () => {
    if (!authToken) return

    setOrdersLoading(true)
    setOrdersError('')
    setOrdersOpen(true)

    try {
      const response = await fetch(`${API}/orders`, {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not load orders')
      }

      setOrders(data.orders || [])
    } catch (error) {
      setOrdersError(error.message)
    } finally {
      setOrdersLoading(false)
    }
  }

  // LOAD CUSTOMER COMPLAINTS
  const loadComplaints = async () => {
    if (!authToken) return

    setComplaintsLoading(true)
    setComplaintsError('')
    setComplaintsMessage('')
    setComplaintsOpen(true)

    try {
      const response = await fetch(`${API}/complaints/my`, {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not load complaints')
      }

      setComplaints(data.complaints || [])
    } catch (error) {
      setComplaintsError(error.message)
    } finally {
      setComplaintsLoading(false)
    }
  }

  // SUBMIT CUSTOMER COMPLAINT
  const handleComplaintSubmit = async event => {
    event.preventDefault()

    if (!authToken) {
      setComplaintsError('Please login first.')
      return
    }

    setComplaintsLoading(true)
    setComplaintsError('')
    setComplaintsMessage('')

    try {
      const response = await fetch(`${API}/complaints`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`
        },
        body: JSON.stringify({
          order_id: complaintForm.order_id || null,
          subject: complaintForm.subject,
          message: complaintForm.message
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not submit complaint')
      }

      setComplaintForm({
        order_id: '',
        subject: '',
        message: ''
      })

      setComplaintsMessage('Your complaint has been submitted successfully.')
      await loadComplaints()
      setComplaintsMessage('Your complaint has been submitted successfully.')
    } catch (error) {
      setComplaintsError(error.message)
    } finally {
      setComplaintsLoading(false)
    }
  }

  // WISHLIST
  const toggleWishlist = id => {
    setWishlist(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  // CATEGORY PAGE NAVIGATION
  const openCategory = category => {
    setActiveCategory(category)
    setSearchTerm('')
    setCurrentPage('category')
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goHome = () => {
    setCurrentPage('home')
    setActiveCategory('All Products')
    setSearchTerm('')
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // FILTER PRODUCTS
  const filteredProducts = displayProducts.filter(product => {
    const matchesCategory =
      activeCategory === 'All Products' ||
      product.category === activeCategory

    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    return matchesCategory && matchesSearch
  })

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  // ADMIN DASHBOARD
  if (adminDashboardOpen) {
    return (
      <AdminDashboard
        authToken={authToken}
        onClose={() => setAdminDashboardOpen(false)}
      />
    )
  }

  return (
    <div className="website">
      <div className="announcement">
        <div className="announcement-top">
          <div className="announcement-marquee">
            <div className="announcement-track">
              <Truck size={16} />
              <span>FREE DELIVERY ON ORDERS OF RS. 5,000 OR ABOVE →</span>
            </div>
          </div>
        </div>
      </div>

      <header className="navbar">
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <a href="#" className="brand" onClick={event => { event.preventDefault(); goHome() }}>
          NEW<span>ARRIVAL.</span>
        </a>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#" onClick={event => { event.preventDefault(); goHome() }}>Home</a>
          <a href="#categories" onClick={event => { event.preventDefault(); goHome(); setTimeout(() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' }), 0) }}>Categories</a>
          <a href="#new-arrivals" onClick={event => { event.preventDefault(); openCategory('All Products') }}>New Arrivals</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <div className="nav-icons">
          {currentUser?.role === 'admin' && (
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                setAdminDashboardOpen(true)
              }}
              style={{
                background: '#173d32',
                color: '#fff',
                border: 'none',
                borderRadius: 8,
                padding: '10px 14px',
                fontWeight: 700,
                cursor: 'pointer',
                fontSize: 12,
                whiteSpace: 'nowrap'
              }}
            >
              ADMIN DASHBOARD
            </button>
          )}

          <button
            aria-label="Wishlist"
            onClick={() =>
              document.getElementById('new-arrivals')?.scrollIntoView({
                behavior: 'smooth'
              })
            }
          >
            <Heart />
            <small>{wishlist.length}</small>
          </button>

          <button
            aria-label="Shopping cart"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag />
            <small>{cartCount}</small>
          </button>

          <button
            type="button"
            aria-label="Customer account"
            onClick={() => {
              setAuthMode('login')
              setAuthError('')
              setAuthMessage('')
              setAuthOpen(true)
            }}
            title={
              currentUser
                ? `Signed in as ${currentUser.name}`
                : 'Login / Sign up'
            }
            style={{
              position: 'relative',
              zIndex: 20,
              pointerEvents: 'auto',
              cursor: 'pointer'
            }}
          >
            <User />
            <span style={{ marginLeft: 6, fontSize: 12 }}>Account</span>
          </button>
        </div>
      </header>

      <main>
        {currentPage === 'home' && (
          <>
            <section className="hero-section">
              <div className="hero-content">
                <p className="eyebrow">THE COMPLETE SHOPPING DESTINATION</p>

                <h1>
                  Discover More.
                  <br />
                  <span>Shop Better.</span>
                </h1>

                <p className="hero-description">
                  Explore premium products, the latest gadgets,
                  footwear, fashion and accessories — all in one place.
                </p>

                <button
                  type="button"
                  className="shop-btn"
                  onClick={() => openCategory('All Products')}
                  style={{ border: 0, cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  EXPLORE COLLECTION <ArrowRight size={18} />
                </button>

                <div className="hero-note">
                  QUALITY PRODUCTS. EVERYDAY VALUE.
                </div>
              </div>

              <div className="hero-image">
                <img
                  src="https://www.bringitonline.in/uploads/2/2/4/5/22456530/product-photography-online-store-delhi-ncr-mumbai-product-photography-online-store-india-onp_orig.png"

                  alt="Premium sneakers product collection"
                />
                <div className="image-label">
                  NEW COLLECTION / 2026
                </div>
              </div>
            </section>

            <section className="features">
              <div>
                <Truck />
                FREE SHIPPING
                <span>On selected orders</span>
              </div>

              <div>
                <ShieldCheck />
                SECURE SHOPPING
                <span>Safe shopping experience</span>
              </div>

              <div>
                <Headphones />
                CUSTOMER SUPPORT
                <span>We are here to help</span>
                <a
                  href={`mailto:${ADMIN_EMAIL}`}
                  style={{
                    color: '#285f50',
                    fontSize: 12,
                    fontWeight: 700,
                    overflowWrap: 'anywhere'
                  }}
                >
                  {ADMIN_EMAIL}
                </a>
              </div>
            </section>

            <section className="categories-section" id="categories">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">EXPLORE OUR STORE</p>
                  <h2>Shop by Category</h2>
                </div>

                <button
                  type="button"
                  className="category-view-products"
                  onClick={() => openCategory('All Products')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    border: 0,
                    background: 'transparent',
                    color: '#285f50',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  View Products <ArrowRight size={16} />
                </button>
              </div>

              <div
                className="category-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: 18
                }}
              >
                {[
                  { name: 'Shoes', label: '01 / FOOTWEAR', description: 'Step into everyday style', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&auto=format&fit=crop&q=85', background: 'linear-gradient(135deg, #263b4a, #718b9a)' },
                  { name: 'Clothing', label: '02 / FASHION', description: 'Refresh your wardrobe', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&auto=format&fit=crop&q=85', background: 'linear-gradient(135deg, #6b3d42, #c58b83)' },
                  { name: 'Watches', label: '03 / TIMEPIECES', description: 'Find your perfect detail', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=900&auto=format&fit=crop&q=85', background: 'linear-gradient(135deg, #49443b, #a99b7e)' },
                  { name: 'Electronics', label: '04 / TECHNOLOGY', description: 'Explore smart essentials', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900&auto=format&fit=crop&q=85', background: 'linear-gradient(135deg, #243c50, #668aa7)' },
                  { name: 'Bags', label: '05 / EVERYDAY CARRY', description: 'Carry what matters', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&auto=format&fit=crop&q=85', background: 'linear-gradient(135deg, #554538, #a98a6b)' },
                  { name: 'Accessories', label: '06 / FINISHING TOUCHES', description: 'Complete your look', image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900&auto=format&fit=crop&q=85', background: 'linear-gradient(135deg, #51445e, #9585aa)' },
                  { name: 'Home & Living', label: '07 / YOUR SPACE', description: 'Thoughtful home essentials', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&auto=format&fit=crop&q=85', background: 'linear-gradient(135deg, #40554a, #8aa08d)' },
                  { name: 'Beauty & Personal Care', label: '08 / SELF CARE', description: 'Everyday care and beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&auto=format&fit=crop&q=85', background: 'linear-gradient(135deg, #714b60, #bd91a5)' },
                  { name: 'All Products', label: '09 / THE FULL COLLECTION', description: 'Browse everything in store', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&auto=format&fit=crop&q=85', background: 'linear-gradient(135deg, #173d32, #527c6b)' }
                ].map(category => (
                  <button
                    key={category.name}
                    type="button"
                    className="category-card"
                    onClick={() => openCategory(category.name)}
                    style={{
                      position: 'relative',
                      isolation: 'isolate',
                      overflow: 'hidden',
                      background: category.background,
                      minHeight: 250,
                      width: '100%',
                      padding: 0,
                      borderRadius: 14,
                      textAlign: 'left',
                      color: '#fff',
                      border: 0,
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                      fontFamily: 'inherit'
                    }}
                  >
                    <img
                      src={category.image}
                      alt={`${category.name} category`}
                      loading="lazy"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        zIndex: -2,
                        transition: 'transform 350ms ease'
                      }}
                    />
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        zIndex: -1,
                        background: 'linear-gradient(180deg, rgba(0,0,0,0.04) 10%, rgba(0,0,0,0.78) 100%)'
                      }}
                    />
                    <div style={{ position: 'relative', zIndex: 1, padding: '22px 20px' }}>
                      <span style={{ fontSize: 11, letterSpacing: 1.5, fontWeight: 700 }}>{category.label}</span>
                      <h3 style={{ margin: '9px 0 5px', fontSize: 23, lineHeight: 1.2 }}>{category.name}</h3>
                      <p style={{ margin: 0, fontSize: 13, opacity: 0.95 }}>{category.description} →</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </>
        )}

        {currentPage === 'category' && (
          <section className="products-section" id="new-arrivals">
            <div className="section-heading">
              <div>
                <p className="eyebrow">EXPLORE THE COLLECTION</p>
                <h2>{activeCategory === 'All Products' ? 'All Products' : `${activeCategory} Collection`}</h2>
              </div>

              <p>Browse products from this collection.</p>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 12,
                alignItems: 'center',
                marginBottom: 22
              }}
            >
              <button
                type="button"
                onClick={goHome}
                style={{
                  border: '1px solid #285f50',
                  background: '#fff',
                  color: '#285f50',
                  borderRadius: 8,
                  padding: '11px 16px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                ← Back to Categories
              </button>

              {activeCategory !== 'All Products' && (
                <button
                  type="button"
                  onClick={() => openCategory('All Products')}
                  style={{
                    border: 0,
                    background: '#285f50',
                    color: '#fff',
                    borderRadius: 8,
                    padding: '11px 16px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  View All Products
                </button>
              )}
            </div>

            <div className="product-toolbar">
              <div className="search-box">
                <Search size={19} />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={event => setSearchTerm(event.target.value)}
                />
              </div>
            </div>

            <div className="product-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map(product => {
                  const discount = getDiscountPercent(product)
                  const oldPrice = Number(product.oldPrice || 0)
                  const selectedColor = getSelectedColor(product)

                  return (
                    <article
                      className="product-card"
                      key={product.id}
                      onClick={() => {
                        setSelectedProduct(product)
                        setSelectionError('')
                      }}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="product-image">
                        <img
                          src={getProductImage(product, selectedColor)}
                          alt={`${product.name} - ${selectedColor?.name || ''}`}
                        />

                        <span className="new-tag">NEW</span>

                        {discount > 0 && (
                          <span className="discount-badge">
                            {discount}% OFF
                          </span>
                        )}

                        <button
                          className="wishlist-btn"
                          onClick={event => {
                            event.stopPropagation()
                            toggleWishlist(product.id)
                          }}
                          aria-label="Toggle wishlist"
                        >
                          <Heart
                            fill={
                              wishlist.includes(product.id)
                                ? 'currentColor'
                                : 'none'
                            }
                          />
                        </button>

                        <button
                          className="add-btn"
                          onClick={event => {
                            event.stopPropagation()
                            addToCart(product)
                          }}
                        >
                          ADD TO CART +
                        </button>
                      </div>

                      <div className="product-info">
                        <p>{product.category}</p>
                        <h3>{product.name}</h3>

                        <div className="price">
                          Rs. {Number(product.price).toLocaleString()}

                          {oldPrice > Number(product.price) && (
                            <del className="old-price">
                              Rs. {oldPrice.toLocaleString()}
                            </del>
                          )}
                        </div>

                        <div className="rating">
                          <Star size={14} fill="currentColor" />
                          {product.rating}
                        </div>

                        {product.colors?.length > 0 && (
                          <>
                            <div className="product-colors">
                              {product.colors.map(color => (
                                <button
                                  key={color.name}
                                  type="button"
                                  className={
                                    selectedColor?.name === color.name
                                      ? 'color-swatch selected'
                                      : 'color-swatch'
                                  }
                                  style={{ backgroundColor: color.hex }}
                                  title={color.name}
                                  aria-label={`Select ${color.name}`}
                                  onClick={event => {
                                    event.stopPropagation()
                                    selectColor(product.id, color)
                                  }}
                                />
                              ))}
                            </div>

                            <small className="selected-color-label">
                              Color: {selectedColor?.name || 'Please select a colour'}
                            </small>
                          </>
                        )}
                      </div>
                    </article>
                  )
                })
              ) : (
                <p className="no-products">
                  No products found. Try another search.
                </p>
              )}
            </div>
          </section>
        )}

        {currentPage === 'home' && (
          <section className="about-section" id="about">
            <p className="eyebrow">WELCOME TO NEW ARRIVAL</p>

            <h2>
              Everything You Need.
              <br />
              All in One Place.
            </h2>

            <p>
              Explore quality products, discover great deals
              and enjoy a better shopping experience.
            </p>

            <p style={{ marginTop: 18, color: '#285f50', fontWeight: 600 }}>
              Need help? Email our support team:
              {' '}
              <a
                href={`mailto:${ADMIN_EMAIL}`}
                style={{
                  textDecoration: 'underline',
                  overflowWrap: 'anywhere'
                }}
              >
                {ADMIN_EMAIL}
              </a>
            </p>

            <button
              type="button"
              className="shop-btn"
              onClick={() => openCategory('All Products')}
              style={{
                border: 0,
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              START SHOPPING <ArrowRight size={18} />
            </button>
          </section>
        )}
      </main>

      {/* PRODUCT DETAILS */}
      {selectedProduct && (
        <div
          className="details-overlay"
          onClick={() => {
            setSelectedProduct(null)
            setSelectionError('')
          }}
        >
          <div
            className="details-container"
            onClick={event => event.stopPropagation()}
          >
            <button
              className="details-close"
              onClick={() => {
                setSelectedProduct(null)
                setSelectionError('')
              }}
              aria-label="Close product details"
            >
              <X size={22} />
            </button>

            <div className="details-image">
              <img
                src={getProductImage(
                  selectedProduct,
                  getSelectedColor(selectedProduct)
                )}
                alt={selectedProduct.name}
              />
            </div>

            <div className="details-info">
              <p className="details-category">
                {selectedProduct.category}
              </p>

              <h2>{selectedProduct.name}</h2>

              <div className="details-rating">
                <Star size={16} fill="currentColor" />
                {selectedProduct.rating} / 5
              </div>

              <div className="details-price">
                Rs. {Number(selectedProduct.price).toLocaleString()}

                {Number(selectedProduct.oldPrice || 0) >
                  Number(selectedProduct.price) && (
                  <del>
                    Rs. {Number(selectedProduct.oldPrice).toLocaleString()}
                  </del>
                )}

                {getDiscountPercent(selectedProduct) > 0 && (
                  <span
                    className="discount-badge"
                    style={{ marginLeft: 10 }}
                  >
                    {getDiscountPercent(selectedProduct)}% OFF
                  </span>
                )}
              </div>

              <p className="details-description">
                {selectedProduct.description}
              </p>

              <p className="details-stock">
                Stock Available: {selectedProduct.stock}
              </p>

              {selectedProduct.colors?.length > 0 && (
                <div className="details-colors">
                  <strong>
                    Select Color: {getSelectedColor(selectedProduct)?.name || 'Not selected'}
                  </strong>

                  <div className="product-colors">
                    {selectedProduct.colors.map(color => (
                      <button
                        key={color.name}
                        type="button"
                        className={
                          getSelectedColor(selectedProduct)?.name === color.name
                            ? 'color-swatch selected'
                            : 'color-swatch'
                        }
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                        aria-label={`Select ${color.name}`}
                        onClick={() => selectColor(selectedProduct.id, color)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {requiresSize(selectedProduct) && (
                <div className="details-sizes">
                  <strong>
                    Select Size: {getSelectedSize(selectedProduct) || 'Not selected'}
                  </strong>

                  <div className="size-options">
                    {(selectedProduct.sizes || []).map(size => (
                      <button
                        key={size}
                        type="button"
                        className={
                          getSelectedSize(selectedProduct) === size
                            ? 'size-option selected'
                            : 'size-option'
                        }
                        onClick={() => selectSize(selectedProduct.id, size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectionError && (
                <p className="selection-error">
                  {selectionError}
                </p>
              )}

              <button
                className="details-add-btn"
                onClick={() => addToCart(selectedProduct)}
                disabled={Number(selectedProduct.stock) <= 0}
              >
                {Number(selectedProduct.stock) <= 0
                  ? 'OUT OF STOCK'
                  : 'ADD TO CART +'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER / CONTACT */}
      <footer
        id="contact"
        style={{
          background: '#111111',
          color: '#ffffff',
          padding: '55px 7% 25px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 30,
          width: '100%',
          boxSizing: 'border-box',
          marginTop: 50,
          textAlign: 'left'
        }}
      >
        <div>
          <a
            href="#"
            className="brand"
            onClick={event => { event.preventDefault(); goHome() }}
            style={{
              color: '#e5d4ae',
              fontSize: 27,
              fontWeight: 800,
              textDecoration: 'none',
              display: 'inline-block'
            }}
          >
            NEW<span style={{ color: '#ffffff' }}>ARRIVAL.</span>
          </a>

          <p style={{ color: '#cccccc', marginTop: 12 }}>
            Your everyday shopping destination.
          </p>

          <div style={{ marginTop: 22 }}>
            <strong style={{ display: 'block', marginBottom: 10 }}>
              Customer Support
            </strong>

            <a
              href={`mailto:${ADMIN_EMAIL}`}
              style={{
                color: '#e5d4ae',
                textDecoration: 'underline',
                overflowWrap: 'anywhere'
              }}
            >
              {ADMIN_EMAIL}
            </a>
          </div>

          <div
            className="social-links"
            style={{ justifyContent: 'flex-start', marginTop: 22 }}
          >
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Facebook"
              title="Facebook"
              style={{ color: '#fff', borderColor: '#555' }}
            >
              <Facebook size={18} />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Instagram"
              title="Instagram"
              style={{ color: '#fff', borderColor: '#555' }}
            >
              <Instagram size={18} />
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit YouTube"
              title="YouTube"
              style={{ color: '#fff', borderColor: '#555' }}
            >
              <Youtube size={18} />
            </a>

            <a
              href="https://www.tiktok.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit TikTok"
              title="TikTok"
              style={{ color: '#fff', borderColor: '#555' }}
            >
              <TikTok size={18} />
            </a>

            <a
              href="https://wa.me/923255476128"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              title="WhatsApp"
              style={{ color: '#fff', borderColor: '#555' }}
            >
              <WhatsApp size={18} />
            </a>
          </div>
        </div>

        <p style={{ color: '#aaaaaa', fontSize: 13, margin: 0 }}>
          © 2026 NEW ARRIVAL. All rights reserved.
        </p>
      </footer>

      {/* CART DRAWER */}
      {cartOpen && (
        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="cart-drawer"
            onClick={event => event.stopPropagation()}
          >
            <div className="cart-header">
              <h2>Your Shopping Bag ({cartCount})</h2>

              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                <X />
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-cart">
                Your shopping bag is empty.
              </p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div className="cart-item" key={item.cartKey}>
                      <img
                        src={getProductImage(item, item.selectedColor)}
                        alt={item.name}
                      />

                      <div className="cart-item-info">
                        <h3>{item.name}</h3>

                        <p>
                          Rs. {Number(item.price).toLocaleString()}
                        </p>

                        {item.selectedColor?.name && (
                          <small>Color: {item.selectedColor.name}</small>
                        )}

                        {item.selectedSize && (
                          <small>Size: {item.selectedSize}</small>
                        )}

                        <div className="quantity-controls">
                          <button
                            onClick={() => updateQuantity(item.cartKey, -1)}
                          >
                            <Minus size={14} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() => updateQuantity(item.cartKey, 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      <button
                        className="remove-item"
                        onClick={() => removeFromCart(item.cartKey)}
                        aria-label="Remove item"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  <span>Subtotal</span>
                  <strong>Rs. {cartTotal.toLocaleString()}</strong>
                </div>

                <button
                  className="checkout-btn"
                  onClick={() => {
                    if (!authToken) {
                      setAuthOpen(true)
                      setAuthMode('login')
                      setAuthError('Please login before checkout.')
                      return
                    }

                    setCheckoutForm({
                      full_name: currentUser?.name || '',
                      email: currentUser?.email || '',
                      phone: currentUser?.phone || '',
                      address: '',
                      payment_method: 'Cash on Delivery',
                      payment_transaction_id: ''
                    })

                    setCheckoutError('')
                    setCheckoutOpen(true)
                  }}
                >
                  PROCEED TO CHECKOUT <ArrowRight size={17} />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* CHECKOUT MODAL */}
      {checkoutOpen && (
        <div
          className="auth-overlay"
          onClick={() => setCheckoutOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            background: 'rgba(0,0,0,0.72)',
            overflowY: 'auto'
          }}
        >
          <div
            onClick={event => event.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 480,
              maxHeight: '90vh',
              overflowY: 'auto',
              background: '#fff',
              color: '#17231f',
              padding: 28,
              borderRadius: 16,
              position: 'relative'
            }}
          >
            <button
              onClick={() => setCheckoutOpen(false)}
              style={{
                position: 'absolute',
                right: 18,
                top: 18,
                border: 0,
                background: 'transparent',
                cursor: 'pointer'
              }}
            >
              <X />
            </button>

            <h2>Complete Your Order</h2>
            <p>Enter your delivery details below.</p>

            <form
              onSubmit={handleCheckout}
              style={{ display: 'grid', gap: 13, marginTop: 20 }}
            >
              <input
                style={authInputStyle}
                placeholder="Full Name"
                value={checkoutForm.full_name}
                onChange={e => setCheckoutForm({
                  ...checkoutForm,
                  full_name: e.target.value
                })}
                required
              />

              <input
                type="email"
                style={authInputStyle}
                placeholder="Email Address"
                value={checkoutForm.email}
                onChange={e => setCheckoutForm({
                  ...checkoutForm,
                  email: e.target.value
                })}
                required
              />

              <input
                type="tel"
                style={authInputStyle}
                placeholder="Phone Number"
                value={checkoutForm.phone}
                onChange={e => setCheckoutForm({
                  ...checkoutForm,
                  phone: e.target.value
                })}
                required
              />

              <textarea
                style={{
                  ...authInputStyle,
                  minHeight: 90,
                  resize: 'vertical'
                }}
                placeholder="Complete Delivery Address"
                value={checkoutForm.address}
                onChange={e => setCheckoutForm({
                  ...checkoutForm,
                  address: e.target.value
                })}
                required
              />

              <label style={{ fontWeight: 600 }}>
                Payment Method
              </label>

              <select
                style={authInputStyle}
                value={checkoutForm.payment_method}
                onChange={e => setCheckoutForm({
                  ...checkoutForm,
                  payment_method: e.target.value,
                  payment_transaction_id: ''
                })}
              >
                <option value="Cash on Delivery">Cash on Delivery</option>
                <option value="JazzCash">JazzCash (Manual Transfer)</option>
              </select>

              {checkoutForm.payment_method === 'JazzCash' && (
                <div
                  style={{
                    padding: 15,
                    background: '#fff8e8',
                    border: '1px solid #f0d69a',
                    borderRadius: 9,
                    display: 'grid',
                    gap: 9
                  }}
                >
                  <strong>JazzCash Manual Payment</strong>

                  <p style={{ margin: 0 }}>
                    Send the total amount to this JazzCash number:
                  </p>

                  <strong style={{ fontSize: 20, color: '#173d32' }}>
                    03255476128
                  </strong>

                  <p style={{ margin: 0, fontSize: 13 }}>
                    After transferring the payment, enter your transaction
                    ID/reference below. Your payment will remain pending until
                    the admin verifies it.
                  </p>

                  <input
                    style={authInputStyle}
                    type="text"
                    placeholder="JazzCash Transaction ID / Reference"
                    value={checkoutForm.payment_transaction_id}
                    onChange={e => setCheckoutForm({
                      ...checkoutForm,
                      payment_transaction_id: e.target.value
                    })}
                    maxLength={100}
                    required
                  />
                </div>
              )}

              <div
                style={{
                  padding: 14,
                  background: '#f3f6f4',
                  borderRadius: 9
                }}
              >
                <p>Subtotal: Rs. {cartTotal.toLocaleString()}</p>
                <p>
                  Delivery Fee: Rs. {cartTotal >= 5000 ? 0 : 200}
                </p>

                <strong>
                  Total: Rs. {(cartTotal + (cartTotal >= 5000 ? 0 : 200)).toLocaleString()}
                </strong>
              </div>

              {checkoutError && (
                <p style={{ color: 'red' }}>{checkoutError}</p>
              )}

              <button
                type="submit"
                disabled={checkoutLoading}
                className="checkout-btn"
              >
                {checkoutLoading ? 'PLACING ORDER...' : 'PLACE ORDER'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* CUSTOMER ACCOUNT */}
      {authOpen && (
        <div
          className="auth-overlay"
          onClick={() => setAuthOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            background: 'rgba(0,0,0,0.72)',
            overflowY: 'auto'
          }}
        >
          <div
            className="auth-modal"
            onClick={event => event.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 430,
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '36px 28px 28px',
              borderRadius: 18,
              background: '#fff',
              color: '#17231f',
              boxShadow: '0 20px 70px rgba(0,0,0,0.35)'
            }}
          >
            <button
              className="auth-close"
              onClick={() => setAuthOpen(false)}
              aria-label="Close account"
            >
              <X />
            </button>

            {currentUser ? (
              <div className="account-content">
                <User size={40} />
                <h2>My Account</h2>
                <p>Welcome, {currentUser.name}!</p>

                <div className="account-details">
                  <p><strong>Name:</strong> {currentUser.name}</p>
                  <p><strong>Email:</strong> {currentUser.email}</p>
                  <p>
                    <strong>Phone:</strong> {currentUser.phone || 'Not provided'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={loadOrders}
                  style={{
                    width: '100%',
                    padding: 14,
                    marginBottom: 14,
                    border: '1px solid #285f50',
                    borderRadius: 9,
                    background: '#fff',
                    color: '#285f50',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  <ShoppingBag
                    size={17}
                    style={{ verticalAlign: 'middle', marginRight: 8 }}
                  />
                  MY ORDERS
                </button>

                {ordersOpen && (
                  <div
                    style={{
                      marginBottom: 18,
                      padding: 14,
                      background: '#f3f6f4',
                      borderRadius: 10,
                      maxHeight: 300,
                      overflowY: 'auto'
                    }}
                  >
                    <h3 style={{ marginTop: 0 }}>My Orders</h3>

                    {ordersLoading && <p>Loading your orders...</p>}

                    {ordersError && (
                      <p style={{ color: 'red' }}>{ordersError}</p>
                    )}

                    {!ordersLoading && !ordersError && orders.length === 0 && (
                      <p>You have not placed any orders yet.</p>
                    )}

                    {!ordersLoading && orders.map(order => (
                      <div
                        key={order.id}
                        style={{
                          padding: 12,
                          marginBottom: 12,
                          background: '#fff',
                          borderRadius: 8,
                          border: '1px solid #e1e8e3'
                        }}
                      >
                        <strong>Order #{order.id}</strong>
                        <p>Total: Rs. {Number(order.total).toLocaleString()}</p>
                        <p>Status: <strong>{order.status}</strong></p>
                        <p>Payment: {order.payment_method}</p>

                        {order.payment_method === 'JazzCash' && (
                          <>
                            <p>
                              Payment Status:{' '}
                              <strong>
                                {order.payment_status || 'Pending Verification'}
                              </strong>
                            </p>

                            {order.payment_transaction_id && (
                              <p style={{ overflowWrap: 'anywhere' }}>
                                Transaction ID: {order.payment_transaction_id}
                              </p>
                            )}

                            {order.payment_admin_note && (
                              <p>Admin Note: {order.payment_admin_note}</p>
                            )}
                          </>
                        )}

                        <p>
                          Date: {new Date(order.created_at).toLocaleDateString()}
                        </p>

                        <strong>Products:</strong>

                        {order.items?.map((item, index) => (
                          <div
                            key={index}
                            style={{ marginTop: 8, fontSize: 13 }}
                          >
                            <p>
                              {item.product_name} × {item.quantity}
                            </p>

                            <p style={{ color: '#65736c' }}>
                              Color: {item.selected_color || 'Default'}
                              {item.selected_size && ` | Size: ${item.selected_size}`}
                            </p>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={loadComplaints}
                  style={{
                    width: '100%',
                    padding: 14,
                    marginBottom: 14,
                    border: '1px solid #285f50',
                    borderRadius: 9,
                    background: '#fff',
                    color: '#285f50',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  CUSTOMER SUPPORT / MY COMPLAINTS
                </button>

                {complaintsOpen && (
                  <div
                    style={{
                      marginBottom: 18,
                      padding: 14,
                      background: '#f3f6f4',
                      borderRadius: 10
                    }}
                  >
                    <h3 style={{ marginTop: 0 }}>Submit a Complaint</h3>

                    <form
                      onSubmit={handleComplaintSubmit}
                      style={{ display: 'grid', gap: 10 }}
                    >
                      <input
                        style={authInputStyle}
                        type="number"
                        min="1"
                        placeholder="Order ID (optional)"
                        value={complaintForm.order_id}
                        onChange={event => setComplaintForm({
                          ...complaintForm,
                          order_id: event.target.value
                        })}
                      />

                      <input
                        style={authInputStyle}
                        type="text"
                        placeholder="Complaint Subject"
                        maxLength={200}
                        value={complaintForm.subject}
                        onChange={event => setComplaintForm({
                          ...complaintForm,
                          subject: event.target.value
                        })}
                        required
                      />

                      <textarea
                        style={{
                          ...authInputStyle,
                          minHeight: 95,
                          resize: 'vertical'
                        }}
                        placeholder="Describe your complaint..."
                        value={complaintForm.message}
                        onChange={event => setComplaintForm({
                          ...complaintForm,
                          message: event.target.value
                        })}
                        required
                      />

                      {complaintsError && (
                        <p style={{ color: '#b42318', margin: 0 }}>
                          {complaintsError}
                        </p>
                      )}

                      {complaintsMessage && (
                        <p style={{ color: '#21804b', margin: 0 }}>
                          {complaintsMessage}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={complaintsLoading}
                        className="checkout-btn"
                      >
                        {complaintsLoading
                          ? 'PLEASE WAIT...'
                          : 'SUBMIT COMPLAINT'}
                      </button>
                    </form>

                    <div style={{ marginTop: 20 }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 10
                        }}
                      >
                        <h3 style={{ margin: 0 }}>My Complaints</h3>

                        <button
                          type="button"
                          onClick={loadComplaints}
                          style={{
                            border: '1px solid #285f50',
                            background: '#fff',
                            color: '#285f50',
                            borderRadius: 7,
                            padding: '7px 10px',
                            cursor: 'pointer'
                          }}
                        >
                          Refresh
                        </button>
                      </div>

                      {complaintsLoading && <p>Loading complaints...</p>}

                      {!complaintsLoading && complaints.length === 0 && (
                        <p>You have not submitted any complaints yet.</p>
                      )}

                      {complaints.map(complaint => (
                        <div
                          key={complaint.id}
                          style={{
                            marginTop: 12,
                            padding: 12,
                            background: '#fff',
                            border: '1px solid #e1e8e3',
                            borderRadius: 8
                          }}
                        >
                          <strong>{complaint.subject}</strong>

                          <p style={{ whiteSpace: 'pre-wrap' }}>
                            {complaint.message}
                          </p>

                          <p>
                            Status: <strong>{complaint.status}</strong>
                          </p>

                          {complaint.order_id && (
                            <p>Order ID: #{complaint.order_id}</p>
                          )}

                          {complaint.admin_reply && (
                            <div
                              style={{
                                padding: 10,
                                background: '#eef5f0',
                                borderRadius: 7
                              }}
                            >
                              <strong>Admin Reply</strong>

                              <p
                                style={{
                                  marginBottom: 0,
                                  whiteSpace: 'pre-wrap'
                                }}
                              >
                                {complaint.admin_reply}
                              </p>
                            </div>
                          )}

                          <small style={{ color: '#65736c' }}>
                            {complaint.created_at
                              ? new Date(complaint.created_at).toLocaleString()
                              : ''}
                          </small>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {currentUser.role === 'admin' && (
                  <button
                    type="button"
                    onClick={() => {
                      setAuthOpen(false)
                      setAdminDashboardOpen(true)
                    }}
                    style={{
                      width: '100%',
                      padding: 14,
                      marginBottom: 14,
                      border: 0,
                      borderRadius: 9,
                      background: '#173d32',
                      color: '#fff',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    ADMIN DASHBOARD
                  </button>
                )}

                <button
                  type="button"
                  className="auth-submit"
                  style={{
                    width: '100%',
                    padding: 14,
                    border: 0,
                    borderRadius: 9,
                    background: '#285f50',
                    color: '#fff',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                  onClick={handleLogout}
                >
                  LOGOUT
                </button>
              </div>
            ) : (
              <>
                <h2 style={{ margin: '8px 0', fontSize: 26 }}>
                  {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
                </h2>

                <p
                  className="auth-description"
                  style={{ color: '#65736c', margin: '0 0 14px' }}
                >
                  {authMode === 'login'
                    ? 'Login to your New Arrival account.'
                    : 'Create your customer account to get started.'}
                </p>

                <form
                  onSubmit={handleAuthSubmit}
                  style={{ display: 'grid', gap: 12, marginTop: 20 }}
                >
                  {authMode === 'signup' && (
                    <>
                      <input
                        type="text"
                        placeholder="Full Name"
                        style={authInputStyle}
                        value={authForm.name}
                        onChange={event => setAuthForm({
                          ...authForm,
                          name: event.target.value
                        })}
                        required
                      />

                      <input
                        type="tel"
                        placeholder="Phone Number"
                        style={authInputStyle}
                        value={authForm.phone}
                        onChange={event => setAuthForm({
                          ...authForm,
                          phone: event.target.value
                        })}
                      />
                    </>
                  )}

                  <input
                    type="email"
                    placeholder="Email Address"
                    style={authInputStyle}
                    value={authForm.email}
                    onChange={event => setAuthForm({
                      ...authForm,
                      email: event.target.value
                    })}
                    required
                  />

                  <input
                    type="password"
                    placeholder="Password (minimum 8 characters)"
                    style={authInputStyle}
                    value={authForm.password}
                    onChange={event => setAuthForm({
                      ...authForm,
                      password: event.target.value
                    })}
                    minLength={8}
                    required
                  />

                  {authError && (
                    <p className="auth-error">{authError}</p>
                  )}

                  {authMessage && (
                    <p className="auth-success">{authMessage}</p>
                  )}

                  <button
                    type="submit"
                    className="auth-submit"
                    style={{
                      width: '100%',
                      padding: 14,
                      border: 0,
                      borderRadius: 9,
                      background: '#285f50',
                      color: '#fff',
                      fontWeight: 700,
                      cursor: authLoading ? 'wait' : 'pointer'
                    }}
                    disabled={authLoading}
                  >
                    {authLoading
                      ? 'PLEASE WAIT...'
                      : authMode === 'login'
                        ? 'LOGIN'
                        : 'CREATE ACCOUNT'}
                  </button>
                </form>

                <p className="auth-switch">
                  {authMode === 'login'
                    ? "Don't have an account?"
                    : 'Already have an account?'}

                  <button
                    type="button"
                    style={{
                      border: 0,
                      background: 'transparent',
                      color: '#285f50',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                    onClick={() => {
                      setAuthMode(authMode === 'login' ? 'signup' : 'login')
                      setAuthError('')
                      setAuthMessage('')
                    }}
                  >
                    {authMode === 'login' ? ' Sign Up' : ' Login'}
                  </button>
                </p>
              </>
            )}
          </div>
        </div>
      )}

      <Chatbot />
    </div>
  )
}

export default App
