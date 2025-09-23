const path = require('node:path')
const express = require('express')

const app = express()

app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')

const message = "Welcome to my app!"

app.get('/', (req, res) => {
  res.render('index', { message: message })
})

const PORT = 3001

app.listen(PORT, () => {
  console.log('App running on port:', PORT)
})