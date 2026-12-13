
import { useEffect, useRef, useState } from 'react'
import './App.css'

const initialProducts = [
  { id: 1, name: 'Designer Saree', category: 'Sarees', price: 1499, image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=85', description: 'Elegant designer saree for special occasions.' },
  { id: 7, name: 'Silk Wedding Saree', category: 'Sarees', price: 2199, image: 'https://images.unsplash.com/photo-1583391733981-849840a3e2b4?auto=format&fit=crop&w=700&q=85', description: 'Beautiful silk saree for weddings and celebrations.' },
  { id: 8, name: 'Traditional Cotton Saree', category: 'Sarees', price: 1299, image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=700&q=85', description: 'Comfortable and elegant traditional saree.' },
  { id: 9, name: 'Party Wear Saree', category: 'Sarees', price: 1899, image: 'https://images.unsplash.com/photo-1610189012906-4c5e5b6a7e8c?auto=format&fit=crop&w=700&q=85', description: 'Stylish saree for parties and special events.' },
  { id: 2, name: 'Traditional Kurti', category: 'Kurtis', price: 899, image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e5?auto=format&fit=crop&w=700&q=85', description: 'Beautiful traditional kurti for everyday style.' },
  { id: 5, name: 'Floral Kurti', category: 'Kurtis', price: 999, image: 'https://images.unsplash.com/photo-1597983073493-88cd35cf93e4?auto=format&fit=crop&w=700&q=85', description: 'Comfortable floral kurti with a lovely design.' },
  { id: 10, name: 'Printed Cotton Kurti', category: 'Kurtis', price: 799, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=85', description: 'Beautiful printed kurti for daily wear.' },
  { id: 11, name: 'Elegant Party Kurti', category: 'Kurtis', price: 1199, image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85', description: 'Elegant kurti for festive occasions.' },
  { id: 3, name: 'Western Dress', category: 'Western Wear', price: 1199, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85', description: 'Stylish western dress for a modern look.' },
  { id: 12, name: 'Floral Summer Dress', category: 'Western Wear', price: 1099, image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85', description: 'Lovely summer dress for a fresh look.' },
  { id: 13, name: 'Casual Fashion Dress', category: 'Western Wear', price: 1299, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85', description: 'Comfortable and stylish casual dress.' },
  { id: 14, name: 'Elegant Midi Dress', category: 'Western Wear', price: 1399, image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85', description: 'Trendy midi dress for a beautiful look.' },
  { id: 4, name: 'Party Wear Dress', category: 'Party Wear', price: 1799, image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85', description: 'Elegant party wear for memorable moments.' },
  { id: 15, name: 'Evening Gown', category: 'Party Wear', price: 2499, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=700&q=85', description: 'Beautiful evening gown for special occasions.' },
  { id: 16, name: 'Designer Party Dress', category: 'Party Wear', price: 1999, image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85', description: 'Stylish designer dress for celebrations.' },
  { id: 17, name: 'Elegant Celebration Dress', category: 'Party Wear', price: 1899, image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=85', description: 'Elegant outfit for parties and events.' }
]

const fallbackImages = {
  1: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=700&q=85',
  7: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=85',
  8: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=85',
  9: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=85',
  2: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=85',
  5: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85',
  10: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85',
  11: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=700&q=85',
  3: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85',
  12: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=700&q=85',
  13: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=700&q=85',
  14: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=85',
  4: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=85',
  15: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=85',
  16: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=85',
  17: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85'
}

const faqs = [
  {
    question: 'How can I place an order?',
    answer: 'Browse our products, add your favourite items to the cart, log in to your account and complete the checkout process.'
  },
  {
    question: 'Do I need an account to purchase products?',
    answer: 'You can browse products and add items to your cart without an account. You need to register or log in before placing an order.'
  },
  {
    question: 'What payment methods are accepted?',
    answer: 'Our demo website provides Cash on Delivery, Debit Card and Credit Card options. Card payments are only simulated for this student project.'
  },
  {
    question: 'Can I cancel my order?',
    answer: 'Please contact our customer support with your order details to request a cancellation. Cancellation is subject to order status.'
  },
  {
    question: 'How can I track my order?',
    answer: 'Log in to your account and visit My Orders to check the latest order status.'
  },
  {
    question: 'How long does delivery take?',
    answer: 'Delivery time depends on the delivery location. Our team will provide delivery information when your order is processed.'
  },
  {
    question: 'Can I return or exchange a product?',
    answer: 'Please contact our support team with your order details and reason for return or exchange. The request will be reviewed.'
  },
  {
    question: 'How can I contact customer support?',
    answer: 'You can use the contact form on this page or reach us using the email and phone details displayed here.'
  }
]

// FASHION IMAGES FOR HOME PAGE SLIDESHOW

const offerSlides = [
  {
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=90',
    title: 'Elegant Traditional Collection'
  },
  {
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1600&q=90',
    title: 'Beautiful Western Collection'
  },
  {
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1600&q=90',
    title: 'Party Wear Collection'
  },
  {
    image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1600&q=90',
    title: 'Latest Fashion Collection'
  }
]

// JAVASCRIPT CLOSURE

function createOfferSlider(totalSlides) {
  let currentIndex = 0

  return {
    next: function () {
      currentIndex = (currentIndex + 1) % totalSlides
      return currentIndex
    },

    previous: function () {
      currentIndex = (currentIndex - 1 + totalSlides) % totalSlides
      return currentIndex
    },

    goTo: function (index) {
      currentIndex = index
      return currentIndex
    },

    current: function () {
      return currentIndex
    }
  }
}

function getMixedProducts(productList) {
  const categories = ['Sarees', 'Kurtis', 'Western Wear', 'Party Wear']

  const grouped = categories.map(category =>
    productList.filter(product => product.category === category)
  )

  const mixed = []
  const maxItems = Math.max(0, ...grouped.map(group => group.length))

  for (let index = 0; index < maxItems; index += 1) {
    grouped.forEach(group => {
      if (group[index]) mixed.push(group[index])
    })
  }

  return mixed
}

function getSavedData(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

function App() {
  const [products, setProducts] = useState(() => {
    const saved = getSavedData('boutiqueProducts', [])
    const cleaned = saved.filter(product => product.category !== 'Accessories')

    const refreshedSaved = cleaned.map(product => {
      const updatedDefault = initialProducts.find(item => item.id === product.id)
      return updatedDefault
        ? { ...product, image: updatedDefault.image }
        : product
    })

    const existingIds = refreshedSaved.map(product => product.id)
    const missingProducts = initialProducts.filter(
      product => !existingIds.includes(product.id)
    )

    return [...refreshedSaved, ...missingProducts]
  })

  const [cart, setCart] = useState(() => getSavedData('boutiqueCart', []))
  const [orders, setOrders] = useState(() => getSavedData('boutiqueOrders', []))
  const [reviews, setReviews] = useState(() => getSavedData('boutiqueReviews', []))
  const [users, setUsers] = useState(() => getSavedData('boutiqueUsers', []))
  const [currentUser, setCurrentUser] = useState(() => getSavedData('boutiqueCurrentUser', null))

  const [page, setPage] = useState('home')
  const [category, setCategory] = useState('All')
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery')

  const [currentOfferIndex, setCurrentOfferIndex] = useState(0)

  const offerSliderRef = useRef(null)

  if (offerSliderRef.current === null) {
    offerSliderRef.current = createOfferSlider(offerSlides.length)
  }

  const [adminAuthenticated, setAdminAuthenticated] = useState(false)
  const [adminPassword, setAdminPassword] = useState('')

  const [cardDetails, setCardDetails] = useState({
    holder: '',
    number: '',
    expiry: '',
    cvv: ''
  })

  const [authMode, setAuthMode] = useState('register')
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: ''
  })

  const [reviewName, setReviewName] = useState('')
  const [reviewText, setReviewText] = useState('')
  const [rating, setRating] = useState('5')

  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Sarees',
    price: '',
    image: '',
    description: ''
  })

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [openFaq, setOpenFaq] = useState(0)

  // AUTOMATIC SLIDESHOW: CHANGES EVERY 3 SECONDS

  useEffect(() => {
    if (page !== 'home') return

    const slideTimer = setInterval(() => {
      const nextIndex = offerSliderRef.current.next()
      setCurrentOfferIndex(nextIndex)
    }, 3000)

    return () => clearInterval(slideTimer)
  }, [page])

  const showNextOffer = () => {
    setCurrentOfferIndex(offerSliderRef.current.next())
  }

  const showPreviousOffer = () => {
    setCurrentOfferIndex(offerSliderRef.current.previous())
  }

  const showOffer = (index) => {
    setCurrentOfferIndex(offerSliderRef.current.goTo(index))
  }

  useEffect(() => {
    localStorage.setItem('boutiqueProducts', JSON.stringify(products))
  }, [products])

  useEffect(() => {
    localStorage.setItem('boutiqueCart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('boutiqueOrders', JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    localStorage.setItem('boutiqueReviews', JSON.stringify(reviews))
  }, [reviews])

  useEffect(() => {
    localStorage.setItem('boutiqueUsers', JSON.stringify(users))
  }, [users])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('boutiqueCurrentUser', JSON.stringify(currentUser))
    } else {
      localStorage.removeItem('boutiqueCurrentUser')
    }
  }, [currentUser])

  const handleAdminLogin = (event) => {
    event.preventDefault()

    if (adminPassword === '123') {
      setAdminAuthenticated(true)
      setAdminPassword('')
      setPage('admin')
    } else {
      alert('Incorrect admin password. Please try again.')
      setAdminPassword('')
    }
  }

  const adminLogout = () => {
    setAdminAuthenticated(false)
    setAdminPassword('')
    setPage('home')
  }

  const addToCart = (product) => {
    setCart(previous => {
      const existing = previous.find(item => item.id === product.id)

      if (existing) {
        return previous.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previous, { ...product, quantity: 1 }]
    })

    alert('Product added to cart!')
  }

  const changeQuantity = (id, amount) => {
    setCart(previous =>
      previous
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter(item => item.quantity > 0)
    )
  }

  const removeFromCart = (id) => {
    setCart(previous => previous.filter(item => item.id !== id))
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const handleAuthSubmit = (event) => {
    event.preventDefault()
    const email = authForm.email.trim().toLowerCase()

    if (authMode === 'register') {
      if (users.some(user => user.email === email)) {
        alert('This email is already registered. Please login.')
        return
      }

      const newUser = {
        id: Date.now(),
        name: authForm.name.trim(),
        email,
        password: authForm.password,
        phone: authForm.phone.trim(),
        address: authForm.address.trim()
      }

      setUsers(previous => [...previous, newUser])
      setCurrentUser(newUser)
      setAuthForm({ name: '', email: '', password: '', phone: '', address: '' })
      alert('Registration successful! Welcome to Subi Boutique.')
      setPage('home')
    } else {
      const foundUser = users.find(
        user => user.email === email && user.password === authForm.password
      )

      if (!foundUser) {
        alert('Invalid email or password.')
        return
      }

      setCurrentUser(foundUser)
      setAuthForm({ name: '', email: '', password: '', phone: '', address: '' })
      alert('Login successful!')
      setPage('home')
    }
  }

  const logout = () => {
    setCurrentUser(null)
    setPaymentMethod('Cash on Delivery')
    alert('You have logged out successfully!')
    setPage('home')
  }

  const placeOrder = (event) => {
    event.preventDefault()

    if (cart.length === 0) {
      alert('Your cart is empty!')
      return
    }

    if (!currentUser) {
      alert('Please login or register before placing an order.')
      setPage('auth')
      return
    }

    if (paymentMethod === 'Debit Card' || paymentMethod === 'Credit Card') {
      if (!cardDetails.holder.trim() || !cardDetails.number.trim() ||
          !cardDetails.expiry || !cardDetails.cvv.trim()) {
        alert('Please enter all card details.')
        return
      }
    }

    const order = {
      id: Date.now(),
      customer: currentUser.name,
      email: currentUser.email,
      phone: currentUser.phone,
      address: currentUser.address,
      items: cart.map(item => ({ ...item })),
      total,
      payment: paymentMethod,
      status: 'Order Placed',
      date: new Date().toLocaleDateString()
    }

    setOrders(previous => [...previous, order])
    setCart([])
    setCardDetails({ holder: '', number: '', expiry: '', cvv: '' })
    alert('Your order has been placed successfully!')
    setPage('orders')
  }

  const submitReview = (event) => {
    event.preventDefault()

    const newReview = {
      id: Date.now(),
      name: currentUser ? currentUser.name : reviewName,
      message: reviewText,
      rating: Number(rating)
    }

    if (!newReview.name.trim() || !reviewText.trim()) {
      alert('Please enter your name and review.')
      return
    }

    setReviews(previous => [...previous, newReview])
    setReviewName('')
    setReviewText('')
    setRating('5')
    alert('Thank you for your review!')
  }

  const addProduct = (event) => {
    event.preventDefault()

    const product = {
      ...newProduct,
      id: Date.now(),
      price: Number(newProduct.price)
    }

    setProducts(previous => [...previous, product])
    setNewProduct({
      name: '',
      category: 'Sarees',
      price: '',
      image: '',
      description: ''
    })

    alert('Product added successfully!')
  }

  const deleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(previous => previous.filter(item => item.id !== id))
    }
  }

  const submitContactForm = (event) => {
    event.preventDefault()

    if (
      !contactForm.name.trim() ||
      !contactForm.email.trim() ||
      !contactForm.message.trim()
    ) {
      alert('Please fill in all required fields.')
      return
    }

    alert('Thank you for contacting Subi Boutique! Your message has been submitted in this demo.')

    setContactForm({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
  }

  const filteredProducts = category === 'All'
    ? products
    : products.filter(item => item.category === category)

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo" onClick={() => setPage('home')}>
          SUBI <span>BOUTIQUE</span>
        </h2>

        <div className="nav-links">
          <button onClick={() => setPage('home')}>Home</button>
          <button onClick={() => setPage('products')}>Products</button>
          <button onClick={() => setPage('cart')}>
            Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
          </button>
          <button onClick={() => setPage('orders')}>My Orders</button>
          <button onClick={() => setPage('reviews')}>Reviews</button>
          <button onClick={() => setPage(adminAuthenticated ? 'admin' : 'admin-login')}>
            Admin
          </button>
          <button onClick={() => setPage('contact')}>Contact</button>

          {currentUser ? (
            <>
              <span className="welcome">Hi, {currentUser.name}</span>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <button onClick={() => {
              setAuthMode('login')
              setPage('auth')
            }}>
              User Login
            </button>
          )}
        </div>
      </nav>

      {page === 'home' && (
        <>
          <section className="hero">
            <div className="hero-content">
              <p className="welcome">WELCOME TO SUBI BOUTIQUE</p>
              <h1>Discover Your<br />Unique Style</h1>
              <p>Fashion that makes you feel beautiful and confident.</p>
              <button className="primary-btn" onClick={() => setPage('products')}>
                Shop Now
              </button>
            </div>
          </section>

          {/* AUTOMATIC CLOSURE-BASED IMAGE SLIDESHOW */}

          <section className="offer-slider">
            <img
              key={currentOfferIndex}
              src={offerSlides[currentOfferIndex].image}
              alt={offerSlides[currentOfferIndex].title}
              className="offer-slide-image"
            />

            <div className="offer-slide-overlay">
              <p>SUBI BOUTIQUE</p>
              <h2>{offerSlides[currentOfferIndex].title}</h2>
              <button
                className="offer-button"
                onClick={() => {
                  setCategory('All')
                  setPage('products')
                }}
              >
                EXPLORE COLLECTION →
              </button>
            </div>

            <button
              type="button"
              className="offer-arrow offer-prev"
              onClick={showPreviousOffer}
              aria-label="Previous image"
            >
              &#10094;
            </button>

            <button
              type="button"
              className="offer-arrow offer-next"
              onClick={showNextOffer}
              aria-label="Next image"
            >
              &#10095;
            </button>

            <div className="offer-dots">
              {offerSlides.map((slide, index) => (
                <button
                  type="button"
                  key={index}
                  className={
                    currentOfferIndex === index
                      ? 'offer-dot active-offer-dot'
                      : 'offer-dot'
                  }
                  onClick={() => showOffer(index)}
                  aria-label={`Show image ${index + 1}`}
                />
              ))}
            </div>
          </section>

          {/* SHOP BY CATEGORY SECTION REMOVED */}

          <section className="section">
            <h2>Featured Collections</h2>
            <p className="subtitle">Explore our latest fashion collections</p>
            <div className="product-list">
              {getMixedProducts(products).slice(0, 8).map(product => (
                <ProductCard key={product.id} product={product} addToCart={addToCart} />
              ))}
            </div>
            <button className="primary-btn view-all" onClick={() => setPage('products')}>
              View All Products
            </button>
          </section>
        </>
      )}

      {page === 'products' && (
        <section className="section page-section">
          <h2>Our Products</h2>
          <p className="subtitle">Choose your favourite outfit</p>
          <div className="filter-list">
            {['All', 'Sarees', 'Kurtis', 'Western Wear', 'Party Wear'].map(item => (
              <button key={item}
                className={category === item ? 'filter active-filter' : 'filter'}
                onClick={() => setCategory(item)}>
                {item}
              </button>
            ))}
          </div>
          <div className="product-list">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))}
          </div>
          {filteredProducts.length === 0 && <p>No products found.</p>}
        </section>
      )}

      {page === 'cart' && (
        <section className="section page-section">
          <h2>Shopping Cart</h2>
          <p className="subtitle">Review your selected products</p>

          {cart.length === 0 ? (
            <div className="empty-state">
              <h3>Your cart is empty!</h3>
              <button className="primary-btn" onClick={() => setPage('products')}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <div className="cart-list">
                {cart.map(item => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div className="cart-info">
                      <h3>{item.name}</h3>
                      <p>₹{item.price}</p>
                      <div className="quantity">
                        <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                      </div>
                      <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                        Remove
                      </button>
                    </div>
                    <strong>₹{item.price * item.quantity}</strong>
                  </div>
                ))}
              </div>

              <div className="checkout">
                <h3>Order Summary</h3>
                <p>Subtotal: ₹{total}</p>
                <p>Delivery: Free</p>
                <h3>Total: ₹{total}</h3>

                {!currentUser ? (
                  <div className="checkout-form">
                    <h3>Login Required</h3>
                    <p>Please login or register to use your saved delivery address and place an order.</p>
                    <button className="primary-btn" onClick={() => {
                      setAuthMode('login')
                      setPage('auth')
                    }}>
                      User Login
                    </button>
                  </div>
                ) : (
                  <form onSubmit={placeOrder} className="checkout-form">
                    <h3>Delivery Details</h3>
                    <div className="contact-card">
                      <p><strong>Name:</strong> {currentUser.name}</p>
                      <p><strong>Email:</strong> {currentUser.email}</p>
                      <p><strong>Phone:</strong> {currentUser.phone}</p>
                      <p><strong>Address:</strong> {currentUser.address}</p>
                      <p>Your registered address will be used for this order.</p>
                    </div>

                    <h3>Select Payment Method</h3>
                    {['Debit Card', 'Credit Card', 'Cash on Delivery'].map(method => (
                      <label className="payment-option" key={method}>
                        <input type="radio" name="payment" value={method}
                          checked={paymentMethod === method}
                          onChange={event => setPaymentMethod(event.target.value)} />
                        {method}
                      </label>
                    ))}

                    {(paymentMethod === 'Debit Card' || paymentMethod === 'Credit Card') && (
                      <div className="checkout-form">
                        <h3>{paymentMethod} Details</h3>
                        <p className="payment-note">
                          Demo payment only. Use dummy card details, not your real bank card.
                        </p>
                        <input type="text" placeholder="Cardholder Name"
                          value={cardDetails.holder}
                          onChange={event => setCardDetails({ ...cardDetails, holder: event.target.value })}
                          required />
                        <input type="text" placeholder="Card Number (13–19 digits)"
                          value={cardDetails.number}
                          onChange={event => setCardDetails({
                            ...cardDetails,
                            number: event.target.value.replace(/\D/g, '').slice(0, 19)
                          })}
                          inputMode="numeric" pattern="[0-9]{13,19}" maxLength="19" required />
                        <label>Expiry Date</label>
                        <input type="month" value={cardDetails.expiry}
                          onChange={event => setCardDetails({ ...cardDetails, expiry: event.target.value })}
                          min={new Date().toISOString().slice(0, 7)} required />
                        <input type="password" placeholder="CVV (3 or 4 digits)"
                          value={cardDetails.cvv}
                          onChange={event => setCardDetails({
                            ...cardDetails,
                            cvv: event.target.value.replace(/\D/g, '').slice(0, 4)
                          })}
                          inputMode="numeric" pattern="[0-9]{3,4}" maxLength="4" required />
                      </div>
                    )}

                    <p className="payment-note">
                      Student project demo only. No real payment is processed.
                      Card details are not saved.
                    </p>
                    <button type="submit" className="primary-btn">
                      {paymentMethod === 'Cash on Delivery' ? 'Place Order' : 'Pay Now & Place Order'}
                    </button>
                  </form>
                )}
              </div>
            </>
          )}
        </section>
      )}

      {page === 'auth' && (
        <section className="section page-section">
          <h2>{authMode === 'register' ? 'Create Your Account' : 'Customer Login'}</h2>
          <p className="subtitle">
            {authMode === 'register'
              ? 'Register once and enjoy easier shopping.'
              : 'Welcome back to Subi Boutique.'}
          </p>

          <form className="admin-form" onSubmit={handleAuthSubmit}>
            {authMode === 'register' && (
              <>
                <input type="text" placeholder="Full Name" value={authForm.name}
                  onChange={event => setAuthForm({ ...authForm, name: event.target.value })} required />
                <input type="tel" placeholder="Phone Number" value={authForm.phone}
                  onChange={event => setAuthForm({ ...authForm, phone: event.target.value })} required />
                <textarea placeholder="Complete Delivery Address" value={authForm.address}
                  onChange={event => setAuthForm({ ...authForm, address: event.target.value })} required />
              </>
            )}
            <input type="email" placeholder="Email Address" value={authForm.email}
              onChange={event => setAuthForm({ ...authForm, email: event.target.value })} required />
            <input type="password" placeholder="Password" value={authForm.password}
              onChange={event => setAuthForm({ ...authForm, password: event.target.value })} required />
            <button type="submit" className="primary-btn">
              {authMode === 'register' ? 'Register' : 'Login'}
            </button>
          </form>

          <div className="section">
            {authMode === 'register' ? (
              <p>Already have an account? <button onClick={() => setAuthMode('login')}>Login Here</button></p>
            ) : (
              <p>New customer? <button onClick={() => setAuthMode('register')}>Create Account</button></p>
            )}
          </div>
        </section>
      )}

      {page === 'admin-login' && (
        <section className="section page-section">
          <h2>Admin Login</h2>
          <p className="subtitle">Enter the admin password to access the dashboard.</p>
          <form className="admin-form" onSubmit={handleAdminLogin}>
            <input
              type="password"
              placeholder="Enter Admin Password"
              value={adminPassword}
              onChange={event => setAdminPassword(event.target.value)}
              required
            />
            <button type="submit" className="primary-btn">Login as Admin</button>
            <button type="button" className="filter" onClick={() => {
              setAdminPassword('')
              setPage('home')
            }}>
              Cancel
            </button>
          </form>
        </section>
      )}

      {page === 'orders' && (
        <section className="section page-section">
          <h2>My Orders</h2>
          <p className="subtitle">Your order history</p>
          {orders.filter(order => !currentUser || order.email === currentUser.email).length === 0 ? (
            <p className="empty-state">No orders placed yet.</p>
          ) : (
            orders
              .filter(order => !currentUser || order.email === currentUser.email)
              .map(order => (
                <div className="order-card" key={order.id}>
                  <h3>Order #{order.id}</h3>
                  <p>Customer: {order.customer}</p>
                  <p>Email: {order.email}</p>
                  <p>Phone: {order.phone}</p>
                  <p>Delivery Address: {order.address}</p>
                  <p>Date: {order.date}</p>
                  <p>Payment: {order.payment}</p>
                  <p>Status: <strong>{order.status}</strong></p>
                  <p>Total: ₹{order.total}</p>
                  <p>Items: {order.items.map(item => item.name).join(', ')}</p>
                </div>
              ))
          )}
        </section>
      )}

      {page === 'reviews' && (
        <section className="section page-section">
          <h2>Customer Reviews</h2>
          <p className="subtitle">Share your shopping experience</p>
          <form className="review-form" onSubmit={submitReview}>
            {!currentUser && (
              <input type="text" placeholder="Your name" value={reviewName}
                onChange={event => setReviewName(event.target.value)} required />
            )}
            {currentUser && <p>Reviewing as: {currentUser.name}</p>}
            <label>Rating</label>
            <select value={rating} onChange={event => setRating(event.target.value)}>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
            <textarea placeholder="Write your review..." value={reviewText}
              onChange={event => setReviewText(event.target.value)} required />
            <button className="primary-btn" type="submit">Submit Review</button>
          </form>

          <div className="reviews-list">
            {reviews.map(review => (
              <div className="review-card" key={review.id}>
                <h3>{review.name}</h3>
                <p className="stars">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</p>
                <p>{review.message}</p>
              </div>
            ))}
            {reviews.length === 0 && <p>No reviews yet. Be the first to review!</p>}
          </div>
        </section>
      )}

      {page === 'admin' && adminAuthenticated && (
        <section className="section page-section">
          <h2>Admin Dashboard</h2>
          <p className="subtitle">Manage your boutique store</p>
          <button className="remove-btn" onClick={adminLogout}>Admin Logout</button>

          <div className="admin-stats">
            <div><h3>{products.length}</h3><p>Total Products</p></div>
            <div><h3>{orders.length}</h3><p>Total Orders</p></div>
            <div><h3>{reviews.length}</h3><p>Customer Reviews</p></div>
          </div>

          <h3 className="admin-heading">Add New Product</h3>
          <form className="admin-form" onSubmit={addProduct}>
            <input placeholder="Product name" value={newProduct.name}
              onChange={event => setNewProduct({ ...newProduct, name: event.target.value })} required />
            <select value={newProduct.category}
              onChange={event => setNewProduct({ ...newProduct, category: event.target.value })}>
              <option>Sarees</option>
              <option>Kurtis</option>
              <option>Western Wear</option>
              <option>Party Wear</option>
            </select>
            <input type="number" min="1" placeholder="Product price" value={newProduct.price}
              onChange={event => setNewProduct({ ...newProduct, price: event.target.value })} required />
            <input type="url" placeholder="Product image URL" value={newProduct.image}
              onChange={event => setNewProduct({ ...newProduct, image: event.target.value })} required />
            <textarea placeholder="Product description" value={newProduct.description}
              onChange={event => setNewProduct({ ...newProduct, description: event.target.value })} required />
            <button type="submit" className="primary-btn">Add Product</button>
          </form>

          <h3 className="admin-heading">Manage Products</h3>
          <div className="admin-product-list">
            {products.map(product => (
              <div className="admin-product" key={product.id}>
                <span>{product.name} – ₹{product.price}</span>
                <button className="remove-btn" onClick={() => deleteProduct(product.id)}>Delete</button>
              </div>
            ))}
          </div>

          <h3 className="admin-heading">Manage Orders</h3>
          {orders.map(order => (
            <div className="admin-product" key={order.id}>
              <span>#{order.id} – {order.customer} – ₹{order.total}</span>
              <select value={order.status} onChange={event => setOrders(previous =>
                previous.map(item => item.id === order.id
                  ? { ...item, status: event.target.value }
                  : item)
              )}>
                <option>Order Placed</option>
                <option>Processing</option>
                <option>Shipped</option>
                <option>Delivered</option>
                <option>Cancelled</option>
              </select>
            </div>
          ))}
        </section>
      )}

      {page === 'contact' && (
        <section className="contact-page">
          <div className="contact-heading">
            <h2>Contact Us</h2>
            <p>We'd love to hear from you 🌸</p>
          </div>

          <div className="contact-details">
            <div className="contact-info-card">
              <div className="contact-icon">📍</div>
              <h3>Address</h3>
              <p>Tamil Nadu, India</p>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon">📞</div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon">✉️</div>
              <h3>Email</h3>
              <p>subiboutique@example.com</p>
            </div>
          </div>

          <div className="contact-message">
            <h3>💌 Send Us a Message</h3>
            <p>Have a question? We'd be happy to help.</p>

            <form className="contact-form" onSubmit={submitContactForm}>
              <label>Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={contactForm.name}
                onChange={event => setContactForm({ ...contactForm, name: event.target.value })}
                required
              />

              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={contactForm.email}
                onChange={event => setContactForm({ ...contactForm, email: event.target.value })}
                required
              />

              <label>Message</label>
              <textarea
                placeholder="Write your message..."
                rows="4"
                maxLength="200"
                value={contactForm.message}
                onChange={event => setContactForm({ ...contactForm, message: event.target.value })}
                required
              />

              <div className="message-counter">
                {contactForm.message.length} / 200 characters
              </div>

              <button type="submit" className="contact-send-btn">
                ✉ Send Message
              </button>

              <button
                type="button"
                className="contact-clear-btn"
                onClick={() => setContactForm({
                  name: '',
                  email: '',
                  subject: '',
                  message: ''
                })}
              >
                Clear
              </button>
            </form>
          </div>

          <div className="faq-section">
            <h3>❓ Frequently Asked Questions</h3>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div className="faq-item" key={index}>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                    aria-expanded={openFaq === index}
                  >
                    <span>{faq.question}</span>
                    <span>{openFaq === index ? '−' : '+'}</span>
                  </button>

                  {openFaq === index && (
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <footer className="footer">
        <h3>SUBI BOUTIQUE</h3>
        <p>Elegance in Every Outfit ❤️</p>
        <p>© 2026 Subi Boutique. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        onError={event => {
          const image = event.currentTarget
          const backup = fallbackImages[product.id]

          if (backup && image.src !== backup) {
            image.src = backup
          } else {
            image.onerror = null
            image.src = `https://placehold.co/600x750?text=${encodeURIComponent(product.name)}`
          }
        }}
      />
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <h4>₹{product.price}</h4>
        <button className="primary-btn" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default App
