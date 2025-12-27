const mongoose = require('mongoose');

async function checkPrices() {
    try {
        await mongoose.connect('mongodb+srv://emanqazi786_db_user:s2oPjTCMzWVZklUd@pricetracker.nqmc1kx.mongodb.net/PriceTracker?retryWrites=true&w=majority&tlsAllowInvalidCertificates=true');
        console.log('Connected to DB');

        const Product = mongoose.model('Product', new mongoose.Schema({
            name: String,
            price: mongoose.Schema.Types.Mixed,
            category: String,
            source: String
        }));

        const products = await Product.find({ category: 'Phone' });
        console.log(`Found ${products.length} products in 'Phone' category`);

        products.forEach(p => {
            const priceStr = String(p.price);
            const parsed = parseInt(priceStr.replace(/[^0-9]/g, ''), 10) || 0;
            if (parsed > 100000) {
                console.log(`OUTLIER: ${p.name} | Raw Price: ${p.price} | Parsed: ${parsed} | Source: ${p.source}`);
            }
        });

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

checkPrices();
