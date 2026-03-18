import mongoose, { Document, Schema, Types, Model } from "mongoose";
import { UserRole } from "../../Domain/enums/user.role";
import { UserStatus } from "../../Domain/enums/user.status";


export interface IUser extends Document{
    _id: Types.ObjectId
    name: string;
    email: string;
    password: string;
    role: UserRole;
    refreshTokens: string[],
    isVerified: boolean;
    status: UserStatus;
    createdAt: Date;
    updatedAt: Date
}

const UserSchema: Schema<IUser> = new Schema({
    name: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type:String,
        required: true,
        default: UserRole.USER,
        enum: Object.values(UserRole)
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    status: {
       type: String,
       default: UserStatus.PENDING,
       enum: Object.values(UserStatus)
    },
    refreshTokens: {
        type: [String],
        default: []
    }
}, {
    timestamps: true
})

export const UserModel: Model<IUser> = mongoose.model('User', UserSchema)