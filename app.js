const path = require('node:path')
const express = require('express')

const app = express()
app.use(express.urlencoded({ extended: true }));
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

app.get('/new', (req, res) => {
  res.render('form')
})

app.post('/new', (req, res) => {
  const { name, message } = req.body
  messages.push({ text: message, user: name, added: new Date() })
  res.redirect('/');
})

app.get('/message/:id', (req, res) => {
  const messageIndex = parseInt(req.params.id)
  const message = messages[messageIndex]
  if (message) {
    res.render('details', { message: message })
  } else {
    res.status(404).send('Message not found')
  }
})

const PORT = 3001

app.listen(PORT, () => {
  console.log('App running on port:', PORT)
})