import { Schema } from 'mongoose';
import passportLocalMongoose from 'passport-local-mongoose';

const UsersSchema = new Schema({
    email: {
        type: String,
        required: [true, "Your email address is required"],
        unique: true
    }
}, { timestamps: true });

// The "passportLocalMongoose" plugin automatically adds 'username', 'hash', and 'salt' fields for secure authentication
UsersSchema.plugin(passportLocalMongoose.default || passportLocalMongoose);

export { UsersSchema };