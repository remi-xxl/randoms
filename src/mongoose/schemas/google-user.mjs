import mongoose from "mongoose"

const GoogleSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,

    },
    google_id: {
        type: String,
        unique: true,
        index: true,
        required: true,
    },
    full_name: {
        type: String,
        trim: true,
    },
    last_login: {
        type: Date,
    },

},
    {
        timestamps: true
    },);


export const GoogleUser = mongoose.model('GoogleUser', GoogleSchema)
