const mongoose = require("mongoose");
let sampleListings = require("./data.js");
const Listing = require("../models/listing.js");

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://jainakshat252003:gWtbYgtlhDx8Plrp@cluster0.yeuqbtz.mongodb.net/';
main()
    .then(() => {
        console.log("Connection successful");
    })
    .catch(err => console.log(err));

async function main() {
    // Replace with your MongoDB Atlas connection string
    await mongoose.connect(MONGODB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    });
}

const initDB= async ()=>{
    await Listing.deleteMany({})
    sampleListings=sampleListings.map((obj)=>({...obj,owner:"68ba99dcdf9abe838603bb54"}))
    await Listing.insertMany(sampleListings)
    console.log("data added")
};

initDB();