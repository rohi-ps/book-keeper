const borrowed=require('../models/libraryModel');
const Books=require('../models/books');


//controller to insert a book
exports.insertBook=async(req,res)=>{
    try{
        const {name,author} = req.body;
        const books= new Books({
            name,
            author
        });
        await books.save();
        res.status(201).json({message:"Book added successfully"});
    }catch(err){
        res.status(500).json({message:err.message});
    }
}
//controller to delete a book
exports.deleteBook=async(req,res)=>{
    try{
        const {name}=req.params;
        await Books.findOneAndDelete({name});
        res.status(200).json({message:"Book deleted successfully"});
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

//controller to borrow a book
exports.borrowBook=async(req,res)=>{
    try{
        const {bookName,borrowerName}=req.body;
        const book=await Books.findOne({name:bookName});
        if(!book){
            return res.status(404).json({message:"Book not found"});
        }
        const borrowedBook=new borrowed({
            book:book._id,
            borrowedBy:borrowerName,
            borrowDate:Date.now()
        });
        await borrowedBook.save();
        res.status(201).json({message:"Book borrowed successfully"});
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

//Controller to return a book
exports.returnBook=async(req,res)=>{
    try{
        const {bookName,borrowerName}=req.body;
        const book=await Books.findOne({name:bookName});
        if(!book){
            return res.status(404).json({message:"Book not found"});
        }
        const borrowedBook=await borrowed.findOne({book:book._id,borrowedBy:borrowerName,returnDate:null});
        if(!borrowedBook){
            return res.status(404).json({message:"No record of this book being borrowed by this user"});
        }
        borrowedBook.returnDate=Date.now();
        //fine for late return
        const borrowDuration=Math.ceil((borrowedBook.returnDate-borrowedBook.borrowDate)/(1000*60*60*24));
        if(borrowDuration>10){
            const fine=(borrowDuration-10)*10; 
            borrowedBook.fine=fine;

        }
        await borrowedBook.save();
        console.log(borrowedBook)
        res.status(200).json({message:"Book returned successfully", fine:borrowedBook.fine});
    }catch(err){
        res.status(500).json({message:err.message});
    }
}


