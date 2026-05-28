const mongoose = require('mongoose');
const fs = require('fs');
require('dotenv').config();

const Data = require('./models/DataModel');

mongoose.connect(process.env.MONGO_URI);

const jsonData = JSON.parse(
    fs.readFileSync('./data/jsondata.json', 'utf-8')
);

const importData = async () => {
    try {
        await Data.deleteMany();
        await Data.insertMany(jsonData);

        console.log('Data Imported');
        process.exit();
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

importData();