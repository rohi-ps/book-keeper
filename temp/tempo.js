const express = require('express');
const multer = require('multer');
const app = express();

const mongoose = require('mongoose')
const File = require('./models/File');

const PORT = 3000; 

//Multer Config for db upload
const storage = multer.memoryStorage();
const upload = multer({storage});

mongoose.connect('mongodb://localhost:27017/myFileStorage', {
    useNewUrlParser : true
})

app.post('/upload', upload.single('myFile'), async (req, res) => {
  try{
    const file = new File({
        filename: req.file.originalname,
        contentType: req.file.mimetype,
        data : req.file.buffer
    });

    await file.save();
    res.status(201).json({message: `File Uploaded successfully = ${file.filename}`})
  }catch(err){
     res.status(400).json({message: `File Upload Failed due to = ${err.message}`})
  }
});


app.get('/download/:filename', async (req, res) => {
  const file = await File.findOne({filename : req.params.filename});

  try{
    if(!file){
    return res.status(200).json ({statusCode : 400, message : 'File Not Exists...'})
  }
  res.set({
    'Content-Type': file.contentType,
    'Content-Disposition' : `attachment; filename = "${file.filename}"`
  });
  res.send(file.data);
}catch(err){
     res.status(400).json({message: `File download Failed due to = ${err.message}`})
}
});
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
