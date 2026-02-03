const exprees = require('express')

const { getAllBooks } = require('../controlars/books.contolar')

const router=exprees.Router()


router.get('/', getAllBooks)

module.exports = router