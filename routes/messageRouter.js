const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController')

router.get('/', messageController.listMessages)

router.get('/new', messageController.renderNewMessageForm)

router.post('/new', messageController.validateMessage, messageController.createMessage)

router.get('/message/:id', messageController.getMessageDetails)

module.exports = router;