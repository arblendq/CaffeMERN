const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  itemName: {
    type: String,
    //required: true
  },
   description: {
    type: String,
    //required: true
  },
  photo: {
    type: String,
    //required: true
  },

  userItem:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"admin"
  }

//   message: {
//     type: String,
//     //required: true
//   }
});



const Item = mongoose.model('Item', itemSchema);

module.exports = Item;