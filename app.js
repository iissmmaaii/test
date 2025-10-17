const express = require('express');
const bodyParser = require('body-parser');
const flash = require('connect-flash');
const sequelize = require('./util/database');

const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/course'); 

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(flash());

const defineAssociations = require('./models/association');
defineAssociations();

app.use( authRoutes);
app.use( courseRoutes);

app.get('/', (req, res) => res.send('Course Enrollment API is up'));

sequelize.sync({force:true})
  .then(() => {
    const port = 3001;
    app.listen(port, '0.0.0.0', () => {
    });
  })
  .catch(err => {
    console.error('Database sync error:', err);
  });
