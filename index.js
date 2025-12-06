const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
require("dotenv").config();
const CategoryRoute = require("./routes/CategoryRoute");


const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded());

const PORT = process.env.SERVER_PORT || 3000;
const MONGODB_URI = process.env.DB_URI + ":" + process.env.DB_PORT + "/" + process.env.DB_NAME;

try{
    mongoose.connect(MONGODB_URI);

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });

}catch (e){
    console.log(e);
}

app.get('/test-api',(req,res)=>{
   return res.json({'message':"Server is running.."});
})

app.use('/api/v1/categories',CategoryRoute);