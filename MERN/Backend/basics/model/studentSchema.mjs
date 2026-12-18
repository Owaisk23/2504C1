import mongoose from 'mongoose';
const { Schema } = mongoose;

const studentSchema = new Schema({
    stdName: String,
    stdImages: String,
    stdAge: Number,
    stdCountry: String

//   title: String, // String is shorthand for {type: String}
//   author: String,
//   body: String,
//   comments: [{ body: String, date: Date }],
//   date: { type: Date, default: Date.now },
//   hidden: Boolean,
//   meta: {
//     votes: Number,
//     favs: Number
//   }
});

const Student = mongoose.model('Student', studentSchema);
// ready to go!

export default Student;