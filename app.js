const path = require('node:path')
const express = require('express')

const app = express()

app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')

const title = "Mini Messageboard"

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];


app.get('/', (req, res) => {
  res.render('index', { title: title, messages: messages })
})

const PORT = 3001

app.listen(PORT, () => {
  console.log('App running on port:', PORT)
})