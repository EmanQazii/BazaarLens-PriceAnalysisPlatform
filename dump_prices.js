const mongoose = require('mongoose');

async function dumpData() {
    try {
        const uri = 'mongodb+srv://emanqazi786_db_user:s2oPjTCMzWVZklUd@pricetracker.nqmc1kx.mongodb.net/PriceTracker?retryWrites=true&w=majority&tlsAllowInvalidCertificates=true';
        await mongoose.connect(uri);
        console.log('Connected to DB');

        const Product = mongoose.model('Product', new mongoose.Schema({
            name: String,
            price: mongoose.Schema.Types.Mixed,
            category: String,
            source: String
        }));

        const phonics = await Product.find({ category: { $in: ['Phone', 'mobile', 'Phones'] } });
        console.log(`Found ${phonics.length} products in Phone-related categories`);

        phonics.forEach(p => {
            const priceStr = String(p.price);
            // My previous fix:
            const match = priceStr.replace(/,/g, '').match(/\d+/);
            const parsed = match ? parseInt(match[0], 10) : 0;

            console.log(`[${p.category}] ${p.name.substring(0, 40)}... | RAW: ${p.price} | PARSED: ${parsed} | SRC: ${p.source}`);
        });

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

dumpData();
