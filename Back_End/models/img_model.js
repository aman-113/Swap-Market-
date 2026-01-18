import mongoose from 'mongoose';
const { Schema, Types } = mongoose;

const itemImgSchema = new Schema({
  item_id: { type: String }, 
  img_buffer: [{ type: Buffer, required: true }] 
});

const ImgModel = mongoose.model('ImgModel', itemImgSchema);

export default ImgModel;