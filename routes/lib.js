const express= require('express');
const router=express.Router();
const {
    insertBook,
    deleteBook,
    borrowBook,
    returnBook
}=require('../controllers/libController');

router.post('/books',insertBook);
router.delete('/books/:name',deleteBook);
router.post('/books/borrow',borrowBook);
router.post('/books/return',returnBook);


module.exports=router;