import mongoose, {Schema, models, Model} from "mongoose";

export interface User{
    username: string;
    email: string;
    password: string;
    role: 'admin' | 'user';
}

const UserSchema = new Schema<User>({
    username: {type: String, required: true, trim: true, unique: true},
    email: {type: String, required: true, trim: true, unique: true, lowercase: true},
    password: {type: String, required: true},
    role: {type: String, enum: ['admin', 'user'], default: 'user'},
},
{ timestamps: true });

const UserModel: Model<User> = models.User || mongoose.model<User>("User", UserSchema);

export default UserModel;