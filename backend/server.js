const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db.js');
const userRoutes = require('./routes/userRoutes.js');

dotenv.config();

// Connect to mock DB if needed (uncomment to test locally when mongodb is running)
// connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);

// Mock products route for simplicity without models connected directly
app.get('/api/products', (req, res) => {
    res.json([
        { _id: '1', name: 'Classic White Tee', image: '/images/tee.jpg', price: 29.99, category: 'Men' },
        { _id: '2', name: 'Denim Jacket', image: '/images/jacket.jpg', price: 89.99, category: 'Women' },
    ]);
});

app.get('/api/products/trending', (req, res) => {
    res.json([
        { _id: '3', name: 'Summer Dress', image: '/images/dress.jpg', price: 49.99, category: 'Women' },
        { _id: '4', name: 'Kids Casual Set', image: '/images/kids.jpg', price: 34.99, category: 'Kids' },
        { _id: '5', name: 'Minimalist Hoodie', image: '/images/hoodie.jpg', price: 59.99, category: 'Men' }
    ]);
});

app.get('/api/products/:id', (req, res) => {
    res.json({ _id: req.params.id, name: 'Sample Product', image: '/images/sample.jpg', price: 49.99, category: 'Unisex', description: 'Premium quality material for everyday wear.', countInStock: 10, rating: 4.5, numReviews: 12 });
});

// Mock Stripe integration
app.post('/api/orders/checkout', (req, res) => {
    res.json({ url: '/order/confirmation' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`));
