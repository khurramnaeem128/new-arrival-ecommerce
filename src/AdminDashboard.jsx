
import { useEffect, useState } from 'react'
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  Package,
  RefreshCw,
  ArrowLeft,
  ShieldCheck,
  Save,
  X,
  TrendingUp,
  Edit,
  Plus,
  Trash2,
  MessageSquare,
  CreditCard
} from 'lucide-react'
import './AdminDashboard.css'

const API = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/admin`
const COMPLAINT_API = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/complaints`

const initialProduct = {
  name: '',
  category: '',
  price: '',
  old_price: '',
  description: '',
  image: '',
  stock: '0'
}

function AdminDashboard({ authToken, onClose }) {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0
  })

  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [customers, setCustomers] = useState([])
  const [complaints, setComplaints] = useState([])

  const [activeTab, setActiveTab] = useState('dashboard')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  const [editingProduct, setEditingProduct] = useState(null)
  const [newPrice, setNewPrice] = useState('')

  const [showProductForm, setShowProductForm] = useState(false)
  const [newProduct, setNewProduct] = useState(initialProduct)

  const headers = {
    Authorization: `Bearer ${authToken}`,
    'Content-Type': 'application/json'
  }

  // ADMIN API REQUEST
  const request = async (url, options = {}) => {
    const response = await fetch(`${API}${url}`, {
      ...options,
      headers: { ...headers, ...options.headers }
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Request failed')
    }

    return data
  }

  // COMPLAINT API REQUEST
  const complaintRequest = async (url, options = {}) => {
    const response = await fetch(`${COMPLAINT_API}${url}`, {
      ...options,
      headers: { ...headers, ...options.headers }
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Request failed')
    }

    return data
  }

  // LOAD ALL DASHBOARD DATA
  const loadDashboard = async () => {
    setLoading(true)
    setError('')

    try {
      const [s, p, o, c, complaintsData] = await Promise.all([
        request('/stats'),
        request('/products'),
        request('/orders'),
        request('/customers'),
        complaintRequest('/admin')
      ])

      setStats(s.stats)
      setProducts(p.products || [])
      setOrders(o.orders || [])
      setCustomers(c.customers || [])
      setComplaints(complaintsData.complaints || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboard()
  }, [authToken])

  // CURRENCY FORMAT
  const money = value =>
    `Rs. ${Number(value || 0).toLocaleString('en-PK')}`

  // SEARCH FILTER
  const filtered = list =>
    list.filter(item =>
      JSON.stringify(item).toLowerCase().includes(search.toLowerCase())
    )

  // ADD PRODUCT
  const addProduct = async e => {
    e.preventDefault()

    if (
      !newProduct.name.trim() ||
      !newProduct.category.trim() ||
      newProduct.price === ''
    ) {
      alert('Product name, category and price are required.')
      return
    }

    try {
      await request('/products', {
        method: 'POST',
        body: JSON.stringify({
          ...newProduct,
          price: Number(newProduct.price),
          old_price:
            newProduct.old_price === ''
              ? Number(newProduct.price)
              : Number(newProduct.old_price),
          stock: Number(newProduct.stock)
        })
      })

      setNewProduct(initialProduct)
      setShowProductForm(false)
      await loadDashboard()
      alert('Product added successfully!')
    } catch (err) {
      alert(err.message)
    }
  }

  // DELETE PRODUCT
  const deleteProduct = async id => {
    const confirmed = window.confirm(
      `Are you sure you want to delete product #${id}?`
    )

    if (!confirmed) return

    try {
      await request(`/products/${id}`, {
        method: 'DELETE'
      })

      await loadDashboard()
      alert('Product deleted successfully!')
    } catch (err) {
      alert(err.message)
    }
  }

  // UPDATE PRODUCT PRICE
  const updatePrice = async id => {
    const price = Number(newPrice)

    if (!Number.isFinite(price) || price < 0 || newPrice === '') {
      alert('Enter a valid price.')
      return
    }

    try {
      await request(`/products/${id}/price`, {
        method: 'PATCH',
        body: JSON.stringify({ price })
      })

      setEditingProduct(null)
      setNewPrice('')
      await loadDashboard()
      alert('Product price updated successfully!')
    } catch (err) {
      alert(err.message)
    }
  }

  // UPDATE ORDER STATUS
  const updateOrderStatus = async (id, status) => {
    try {
      await request(`/orders/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
      })

      await loadDashboard()
    } catch (err) {
      alert(err.message)
    }
  }

  // VERIFY JAZZCASH PAYMENT
  const updatePaymentStatus = async (id, payment_status) => {
    const confirmed = window.confirm(
      `Change payment status to ${payment_status}?`
    )

    if (!confirmed) return

    try {
      await request(`/orders/${id}/payment`, {
        method: 'PATCH',
        body: JSON.stringify({ payment_status })
      })

      await loadDashboard()
      alert(`Payment marked as ${payment_status}.`)
    } catch (err) {
      alert(err.message)
    }
  }

  // UPDATE COMPLAINT
  const updateComplaint = async (id, status, admin_reply) => {
    try {
      await complaintRequest(`/admin/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          status,
          admin_reply
        })
      })

      await loadDashboard()
      alert('Complaint updated successfully!')
    } catch (err) {
      alert(err.message)
    }
  }

  const navItems = [
    ['dashboard', 'Dashboard', LayoutDashboard],
    ['products', 'Products', Package],
    ['orders', 'Orders', ShoppingBag],
    ['payments', 'Payments', CreditCard],
    ['complaints', 'Complaints', MessageSquare],
    ['customers', 'Customers', Users]
  ]

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <h2>NEW ARRIVAL</h2>
        <p className="admin-sidebar-label">ADMIN PANEL</p>

        {navItems.map(([id, label, Icon]) => (
          <button
            key={id}
            className={`admin-nav ${activeTab === id ? 'active' : ''}`}
            onClick={() => {
              setActiveTab(id)
              setSearch('')
              setShowProductForm(false)
            }}
          >
            <Icon size={19} />
            {label}
          </button>
        ))}

        <button className="admin-back" onClick={onClose}>
          <ArrowLeft size={18} />
          Back to Store
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main">

        {/* HEADER */}
        <header className="admin-header">
          <div>
            <h1>
              {navItems.find(item => item[0] === activeTab)?.[1]}
            </h1>
            <p>New Arrival Store Administration</p>
          </div>

          <div className="admin-profile">
            <ShieldCheck size={21} />
            <div>
              <strong>Administrator</strong>
              <small>contact.khurram1@gmail.com</small>
            </div>
          </div>
        </header>

        {/* WELCOME */}
        <section className="admin-welcome">
          <div>
            <h2>Store Management</h2>
            <p>Manage your store from one place.</p>
          </div>

          <button
            className="admin-refresh"
            onClick={loadDashboard}
            disabled={loading}
          >
            <RefreshCw size={17} />
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </section>

        {error && <p className="admin-error">{error}</p>}

        {/* DASHBOARD */}
        {activeTab === 'dashboard' && (
          <>
            <section className="admin-stats">
              {[
                ['Total Products', stats.totalProducts, Package],
                ['Total Orders', stats.totalOrders, ShoppingBag],
                ['Total Customers', stats.totalUsers, Users],
                ['Total Revenue', money(stats.totalRevenue), TrendingUp]
              ].map(([title, value, Icon]) => (
                <div className="admin-stat-card" key={title}>
                  <div className="admin-stat-icon">
                    <Icon size={25} />
                  </div>
                  <p>{title}</p>
                  <h2>{loading ? '...' : value}</h2>
                </div>
              ))}
            </section>

            <section className="admin-content-card">
              <h2>Recent Orders</h2>

              {orders.slice(0, 5).map(order => (
                <div className="admin-table-row" key={order.id}>
                  <strong>Order #{order.id}</strong>
                  <span>{order.customer_name || order.full_name}</span>
                  <span>{money(order.total)}</span>
                  <span>{order.status}</span>
                </div>
              ))}

              {orders.length === 0 && <p>No orders yet.</p>}
            </section>
          </>
        )}

        {/* SEARCH */}
        {activeTab !== 'dashboard' && (
          <input
            className="admin-search"
            placeholder={`Search ${activeTab}...`}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        )}

        {/* PRODUCTS */}
        {activeTab === 'products' && (
          <section className="admin-content-card">
            <div className="admin-section-heading">
              <h2>All Products ({products.length})</h2>

              <button
                className="admin-primary-button"
                onClick={() => setShowProductForm(!showProductForm)}
              >
                {showProductForm ? <X size={17} /> : <Plus size={17} />}
                {showProductForm ? 'Close Form' : 'Add Product'}
              </button>
            </div>

            {showProductForm && (
              <form className="admin-product-form" onSubmit={addProduct}>
                <h3>Add New Product</h3>

                <div className="admin-form-grid">
                  <input
                    placeholder="Product Name"
                    value={newProduct.name}
                    onChange={e =>
                      setNewProduct({ ...newProduct, name: e.target.value })
                    }
                    required
                  />

                  <input
                    placeholder="Category (Shoes, Clothing...)"
                    value={newProduct.category}
                    onChange={e =>
                      setNewProduct({ ...newProduct, category: e.target.value })
                    }
                    required
                  />

                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Price"
                    value={newProduct.price}
                    onChange={e =>
                      setNewProduct({ ...newProduct, price: e.target.value })
                    }
                    required
                  />

                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Old Price (Optional)"
                    value={newProduct.old_price}
                    onChange={e =>
                      setNewProduct({ ...newProduct, old_price: e.target.value })
                    }
                  />

                  <input
                    type="number"
                    min="0"
                    step="1"
                    placeholder="Stock"
                    value={newProduct.stock}
                    onChange={e =>
                      setNewProduct({ ...newProduct, stock: e.target.value })
                    }
                    required
                  />

                  <input
                    placeholder="Product Image URL"
                    value={newProduct.image}
                    onChange={e =>
                      setNewProduct({ ...newProduct, image: e.target.value })
                    }
                  />
                </div>

                <textarea
                  placeholder="Product Description"
                  value={newProduct.description}
                  onChange={e =>
                    setNewProduct({
                      ...newProduct,
                      description: e.target.value
                    })
                  }
                  rows="4"
                />

                <button className="admin-primary-button" type="submit">
                  <Plus size={17} /> Save Product
                </button>
              </form>
            )}

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filtered(products).map(product => (
                    <tr key={product.id}>
                      <td>{product.id}</td>
                      <td>{product.name}</td>

                      <td>
                        {editingProduct === product.id ? (
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={newPrice}
                            onChange={e => setNewPrice(e.target.value)}
                          />
                        ) : money(product.price)}
                      </td>

                      <td>{product.category || '-'}</td>
                      <td>{product.stock ?? 0}</td>

                      <td>
                        {editingProduct === product.id ? (
                          <>
                            <button onClick={() => updatePrice(product.id)}>
                              <Save size={16} /> Save
                            </button>

                            <button
                              onClick={() => {
                                setEditingProduct(null)
                                setNewPrice('')
                              }}
                            >
                              <X size={16} /> Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => {
                                setEditingProduct(product.id)
                                setNewPrice(String(product.price))
                              }}
                            >
                              <Edit size={16} /> Edit
                            </button>

                            <button
                              className="admin-delete-button"
                              onClick={() => deleteProduct(product.id)}
                            >
                              <Trash2 size={16} /> Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}

                  {products.length === 0 && (
                    <tr>
                      <td colSpan="6">No products found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ORDERS */}
        {activeTab === 'orders' && (
          <section className="admin-content-card">
            <h2>All Orders ({orders.length})</h2>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Products</th>
                    <th>Total</th>
                    <th>Payment</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {filtered(orders).map(order => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>

                      <td>
                        <strong>
                          {order.customer_name || order.full_name || '-'}
                        </strong>
                        <br />
                        <small>
                          {order.customer_email || order.email || '-'}
                        </small>
                      </td>

                      <td>
                        {order.items?.length > 0
                          ? order.items.map((item, index) => (
                              <div key={`${order.id}-${item.product_id}-${index}`}>
                                <strong>{item.product_name || 'Product'}</strong>
                                <br />
                                <small>
                                  Qty: {item.quantity} | {money(item.price)}
                                  {item.selected_color
                                    ? ` | ${item.selected_color}`
                                    : ''}
                                  {item.selected_size
                                    ? ` | ${item.selected_size}`
                                    : ''}
                                </small>
                              </div>
                            ))
                          : '-'}
                      </td>

                      <td>{money(order.total)}</td>
                      <td>{order.payment_method || '-'}</td>

                      <td>
                        {order.created_at
                          ? new Date(order.created_at).toLocaleDateString()
                          : '-'}
                      </td>

                      <td>
                        <select
                          value={order.status || 'Pending'}
                          onChange={e =>
                            updateOrderStatus(order.id, e.target.value)
                          }
                        >
                          {[
                            'Pending',
                            'Processing',
                            'Shipped',
                            'Delivered',
                            'Cancelled'
                          ].map(status => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}

                  {orders.length === 0 && (
                    <tr>
                      <td colSpan="7">No orders yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* JAZZCASH PAYMENTS */}
        {activeTab === 'payments' && (
          <section className="admin-content-card">
            <h2>JazzCash Payment Verification</h2>
            <p className="admin-info">
              Review customer transaction IDs before marking payments as Paid.
            </p>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Customer</th>
                    <th>Total</th>
                    <th>Transaction ID</th>
                    <th>Payment Status</th>
                    <th>Verify</th>
                  </tr>
                </thead>

                <tbody>
                  {filtered(
                    orders.filter(order =>
                      String(order.payment_method || '').toLowerCase() === 'jazzcash'
                    )
                  ).map(order => (
                    <tr key={order.id}>
                      <td>#{order.id}</td>
                      <td>
                        {order.full_name}
                        <br />
                        <small>{order.email}</small>
                      </td>
                      <td>{money(order.total)}</td>
                      <td>{order.payment_transaction_id || 'Not submitted'}</td>
                      <td>{order.payment_status || 'Not set'}</td>
                      <td>
                        <select
                          value={order.payment_status || 'Pending Verification'}
                          onChange={e =>
                            updatePaymentStatus(order.id, e.target.value)
                          }
                        >
                          <option value="Pending Verification">
                            Pending Verification
                          </option>
                          <option value="Paid">Paid</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                    </tr>
                  ))}

                  {orders.filter(order =>
                    String(order.payment_method || '').toLowerCase() === 'jazzcash'
                  ).length === 0 && (
                    <tr>
                      <td colSpan="6">No JazzCash orders found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* CUSTOMER COMPLAINTS */}
        {activeTab === 'complaints' && (
          <section className="admin-content-card">
            <h2>Customer Complaints ({complaints.length})</h2>

            {filtered(complaints).map(complaint => (
              <ComplaintCard
                key={complaint.id}
                complaint={complaint}
                onUpdate={updateComplaint}
              />
            ))}

            {complaints.length === 0 && (
              <p>No customer complaints found.</p>
            )}
          </section>
        )}

        {/* CUSTOMERS */}
        {activeTab === 'customers' && (
          <section className="admin-content-card">
            <h2>All Customers ({customers.length})</h2>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Joined</th>
                  </tr>
                </thead>

                <tbody>
                  {filtered(customers).map(customer => (
                    <tr key={customer.id}>
                      <td>{customer.id}</td>
                      <td>{customer.name}</td>
                      <td>{customer.email}</td>
                      <td>{customer.phone || '-'}</td>
                      <td>
                        {customer.created_at
                          ? new Date(customer.created_at).toLocaleDateString()
                          : '-'}
                      </td>
                    </tr>
                  ))}

                  {customers.length === 0 && (
                    <tr>
                      <td colSpan="5">No customers found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

      </main>
    </div>
  )
}

// COMPLAINT CARD
function ComplaintCard({ complaint, onUpdate }) {
  const [status, setStatus] = useState(complaint.status || 'Pending')
  const [reply, setReply] = useState(complaint.admin_reply || '')

  return (
    <div className="admin-complaint-card">
      <div className="admin-complaint-header">
        <div>
          <h3>Complaint #{complaint.id}: {complaint.subject}</h3>
          <p>
            {complaint.customer_name} · {complaint.customer_email}
          </p>
          <small>
            {complaint.created_at
              ? new Date(complaint.created_at).toLocaleString()
              : ''}
            {complaint.order_id ? ` · Order #${complaint.order_id}` : ''}
          </small>
        </div>

        <span className="admin-complaint-status">{complaint.status}</span>
      </div>

      <p className="admin-complaint-message">{complaint.message}</p>

      <label>Complaint Status</label>
      <select
        value={status}
        onChange={e => setStatus(e.target.value)}
      >
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>

      <label>Admin Reply</label>
      <textarea
        rows="3"
        placeholder="Write your reply to the customer..."
        value={reply}
        onChange={e => setReply(e.target.value)}
      />

      <button
        className="admin-primary-button"
        onClick={() => onUpdate(complaint.id, status, reply)}
      >
        <Save size={16} /> Save Reply & Status
      </button>
    </div>
  )
}

export default AdminDashboard
