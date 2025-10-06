const connectToMongo = require('./db'); // assuming db.js is the file name
const express = require('express')
var cors = require('cors')

const app = express()
const port = 5000
app.use(express.json()); // Middleware to parse JSON bodies
app.use(cors())

connectToMongo();


//Available Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));


app.listen(port, () => {
  console.log(`iNoteBook Backend listening on port http://localhost:${port}`)
})

