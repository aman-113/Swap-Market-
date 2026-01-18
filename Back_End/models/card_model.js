import mongoose from "mongoose";
const { Schema, Types } = mongoose;

const cardSchema = new Schema({
    user_id: { type: String ,require: true}, 
    item_ids: [{ type: String, required: true }] 
  });

  const CardModel = mongoose.model('CardModel', cardSchema);

  export default CardModel