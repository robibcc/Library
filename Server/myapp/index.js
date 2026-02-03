const express = require('express')
const app = express()
const port = 3000

const booksRoutes =require('./routes/book.route')

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.use('/api/books', booksRoutes)
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
