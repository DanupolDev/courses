const express = require('express')
const multer = require('multer');
const xlsx = require('xlsx');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const app = express()
const port = 3000

const corsOptions = {
  origin: 'http://localhost:5173/',
  credentials: true,
};
app.use(function(req, res, next) {
    res.setHeader('Access-Control-Allow-Origin', '*'); 
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Allow-Credentials', true);
    next();
});

app.get('/', (req, res) => {
   res.json({text:"test"})
})

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './uploads'); // Uploads directory
    },
    filename: function (req, file, cb) {
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});
// const upload = multer({ dest: 'uploads/' });
const upload = multer({
    storage: storage,
    fileFilter: function (req, file, cb) {
        console.log(path.extname(file.originalname))
        const ext = path.extname(file.originalname);
        // if (ext !== '.xlsx' && ext !== '.xls') {
        //     return cb(new Error('Only Excel files are allowed'));
        // }
        cb(null, true);
    }
});

app.post('/upload', upload.single('file'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).send('Please upload an Excel file');
        }

        // // Process uploaded file
        // const filePath = req.file.path;
        // const workbook = xlsx.readFile(filePath);
        // const sheetName = workbook.SheetNames[0]; // Assuming it's the first sheet

        // // Reading the first sheet
        // const worksheet = workbook.Sheets[sheetName];
        // const data = xlsx.utils.sheet_to_json(worksheet);
        // console.log(data);
        res.send(req.file.filename)

        // Redirect to the main page
       // res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error processing file');
    }
});

app.get('/courses/:filename', (req, res) => {
    try {
         if (req.params.filename ) {
      const filePath = "./uploads/"+req.params.filename;
        const workbook = xlsx.readFile(filePath);
        const sheetName = workbook.SheetNames[0]; // Assuming it's the first sheet

        // Reading the first sheet
        const worksheet = workbook.Sheets[sheetName];
        const data = xlsx.utils.sheet_to_json(worksheet);
        res.send(data)


  }
          console.log(req.file);
        if (!req.file) {
            return res.status(400).send('Please upload an Excel file');
        }

        // Process uploaded file
      
      

        // Redirect to the main page
       // res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error processing file');
    }
});





app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})