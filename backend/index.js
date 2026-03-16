const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const prisma = require("./prisma/prisma.js")

dotenv.config();

const app = express()
const Routes = require("./routes/route.js")

const PORT = process.env.PORT || 5000

app.use(express.json({ limit: '10mb' }))
app.use(cors())

// Middleware to map Prisma 'id' to Mongo-style '_id' for frontend compatibility
app.use((req, res, next) => {
    const originalSend = res.send;
    res.send = function (data) {
        if (data && typeof data === 'object') {
            const mapIds = (obj) => {
                if (Array.isArray(obj)) {
                    return obj.map(mapIds);
                } else if (obj !== null && typeof obj === 'object') {
                    const newObj = {};
                    for (const key in obj) {
                        let destKey = key;
                        if (key === 'id') {
                            newObj['_id'] = obj[key];
                        }
                        if (key === 'sclass') {
                            destKey = 'sclassName'; // map sclass to sclassName for frontend compatibility
                        }
                        newObj[destKey] = mapIds(obj[key]);
                    }
                    return newObj;
                }
                return obj;
            };
            
            try {
                // If it's a string, try parsing it first (sometimes data is sent as stringified JSON)
                let body = data;
                if (typeof data === 'string') {
                    try { body = JSON.parse(data); } catch (e) { /* not JSON */ }
                }
                const mappedData = mapIds(body);
                return originalSend.call(this, mappedData);
            } catch (err) {
                return originalSend.call(this, data);
            }
        }
        return originalSend.call(this, data);
    };
    next();
});


// SQLite Database Connection Check (Prisma)
async function connectDB() {
    try {
        await prisma.$connect();
        console.log("Connected to SQL Database (SQLite)");
    } catch (err) {
        console.error("CRITICAL: COULD NOT CONNECT TO SQL DATABASE.", err.message);
        process.exit(1);
    }
}
connectDB();

app.get('/test', async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.json({
            status: 'Server is up and running',
            database: 'SQL (SQLite) is connected'
        });
    } catch (err) {
        res.status(500).json({
            status: 'Server error',
            database: 'Failed to connect'
        });
    }
});

app.use('/', Routes);

app.listen(PORT, () => {
    console.log(`Server started at port no. ${PORT} | Database: SQL`)
})