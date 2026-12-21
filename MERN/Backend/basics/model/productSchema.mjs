import mongoose from 'mongoose';
const { Schema } = mongoose;

const productSchema = new Schema({
    title: {type: String, required: [true, "Title is required"]}, // String is shorthand for {type: String}
    description: {type: String},
    price: {type: Number, required: [true, "Price is required"]},
    discountedPercentage: {
        type: Number,
        min: [0, "Discounted percentage cannot be less than 0"],
        required: [true, "Discounted percentage is required"],
        max: [50, "Max discounted percentage is 50"]
    },
    rating: {
        type: Number,
        min: [0, "Rating cannot be less than 0"],
        max: [5, "Max rating is 5"],
        default: 0
    },
    stock:{
        type: Number,
        min: [0, "Stock cannot be less than 0"],
    },
    brand: {type: String, required: [true, "Brand is required"]},
    category: {type: String, required: [true, "Category is required"]},
    thumbnail: {type: String, required: [true, "Thumbnail is required"]},
    images: [{type: String, required: [true, "Images are required"]}],
    date: { type: Date, default: Date.now },
});

const Product = mongoose.model('Product', productSchema);
// ready to go!

export default Product;