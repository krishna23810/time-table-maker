const express = require('express');
const app = express();

const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const cors = require('cors');
const dotenv = require('dotenv');

// Connect to database
const { connectDB } = require('./config/dbconnection');

dotenv.config();

const PORT = process.env.PORT || 4000;

app.use(express.json());

app.use(cookieParser());
app.use(bodyParser.json());

// Connect to MongoDB
connectDB();


app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
}));

const user = require('./routes/userRout');
const building = require('./routes/buildingRout');
const classroom = require('./routes/classesRoute');
const lab = require('./routes/labRout');
const lecture = require('./routes/lectureRoute');
const timeTable = require('./routes/timeTable');
const course = require('./routes/courseRoute');

// Route middlewares

app.use('/v1/auth', user);
app.use('/v1/building', building);
app.use('/v1/classroom', classroom);
app.use('/v1/lab', lab);
app.use('/v1/lecture', lecture);
app.use('/v1/timeTable', timeTable);
app.use('/v1/course', course);

// Home route
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome here you can create Time table easily for collages and schools',
        version: '1.0.0',
        documentation: '/v1/docs'
    });
});


// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
