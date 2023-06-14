const mongoose = require('mongoose');

 

const ProductSchema = mongoose.Schema({
    title: String,
    description: String,
    price: Number,
    company: String
});

 

module.exports = mongoose.model('products', ProductSchema);

 

/*
The general conventions to name collection in MongoDB:

 

1. Lowercase names: this avoids case sensitivity issues, as MongoDB collection names are case sensitive.
2. Plural: more obvious to label a collection of something as the plural, e.g. "files" rather than "file"
3. No word separators: Avoids issues where different people (incorrectly) separate words 
   (username <-> user_name, first_name <-> firstname).
4. Dot notation for higher detail collections: Gives some indication to how collections are related. 
   For example, you can be reasonably sure you could delete "users.pagevisits" if you deleted "users", 
   provided the people that designed the schema did a good job 

 

Examples:
   users
   pagevisits
   users.pagevisits

 

*/