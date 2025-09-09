const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Contact form
app.post('/api/contact', (req, res) => {
    const { name, message } = req.body;
    
    if (!name || !message) {
        return res.status(400).json({ 
            success: false, 
            message: 'Barcha maydonlarni to\'ldiring' 
        });
    }
    
    console.log('\n=== YANGI XABAR ===');
    console.log(`Ism: ${name}`);
    console.log(`Xabar: ${message}`);
    console.log('==================\n');
    
    res.json({ 
        success: true, 
        message: 'Xabaringiz qabul qilindi!' 
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🌐 Server ${PORT}-portda ishlamoqda`);
    console.log(`📱 Portfolio: http://localhost:${PORT}`);
});