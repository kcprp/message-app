const express = require('express');
const router = express.Router();
const db = require('../db/queries')

const title = "Mini Messageboard"

router.get('/', async (req, res) => {
  const messages = await db.getAllMessages()

  res.render('index', { title: title, messages: messages })
})

router.get('/new', (req, res) => {
  res.render('form')
})

router.post('/new', async (req, res) => {
  const { name, message } = req.body
  await db.insertMessage({ message: message, username: name, time: new Date() })
  res.redirect('/')
})

router.get('/message/:id', async (req, res) => {
  const messageIndex = parseInt(req.params.id)
  const message = await db.getMessageById(messageIndex)
  if (message) {
    res.render('details', { message: message })
  } else {
    res.status(404).send('Message not found')
  }
})

module.exports = router;