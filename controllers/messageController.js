const db = require('../db/queries')
const { body, validationResult } = require('express-validator')

const title = 'Mini Messageboard'
const usernameErr = 'must be between 3 and 20 characters'
const messageErr = 'must be a minimum of 1 character'

const validateMessage = [
  body('name').trim()
    .isLength({ min: 3, max: 20 }).withMessage(`Username ${usernameErr}`),
  body('message').trim()
    .isLength({ min: 1 }).withMessage(`Message ${messageErr}`),
]

async function listMessages(req, res, next) {
  try {
    const messages = await db.getAllMessages()
    res.render('index', { title, messages })
  } catch (error) {
    next(error)
  }
}

function renderNewMessageForm(req, res) {
  res.render('form', { errors: [], data: {} })
}

async function createMessage(req, res, next) {
  const errors = validationResult(req)

  if (!errors.isEmpty()) {
    return res.status(400).render('form', {
      errors: errors.array(),
      data: req.body,
    })
  }

  try {
    const { name, message } = req.body
    await db.insertMessage({ message, username: name, time: new Date() })
    res.redirect('/')
  } catch (error) {
    next(error)
  }
}

async function getMessageDetails(req, res, next) {
  try {
    const messageIndex = parseInt(req.params.id, 10)
    const message = await db.getMessageById(messageIndex)

    if (message) {
      res.render('details', { message })
    } else {
      res.status(404).send('Message not found')
    }
  } catch (error) {
    next(error)
  }
}

module.exports = {
  listMessages,
  renderNewMessageForm,
  createMessage,
  getMessageDetails,
  validateMessage,
}

