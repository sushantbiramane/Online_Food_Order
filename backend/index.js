const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

// Import routes
const restaurantsRoute = require('./routes/restaurants');
const menuRoute = require('./routes/menu');
const cuisinesRoute = require('./routes/cuisines');
const mealtypesRoute = require('./routes/mealtypes');
const locationRoute = require('./routes/location');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Mount routes
app.use('/restaurants', restaurantsRoute);
app.use('/menu', menuRoute);
app.use('/cuisines', cuisinesRoute);
app.use('/mealtypes', mealtypesRoute);
app.use('/location', locationRoute);

// Root route
app.get('/', (req, res) => {
  res.send('Zomato API is running!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
