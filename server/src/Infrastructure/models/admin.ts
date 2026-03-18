import mongoose, { Document, Schema, Types, Model } from "mongoose";
import { UserRole } from "../../Domain/enums/user.role";


export interface IAdmin extends Document{
    _id: Types.ObjectId
    name: string;
    email: string;
    password: string;
    role: UserRole;
    refreshTokens: string[]
    createdAt: Date;
    updatedAt: Date
}

const AdminSchema: Schema<IAdmin> = new Schema({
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
        default: UserRole.ADMIN,
        enum: Object.values(UserRole)
    },
    refreshTokens: {
        type: [String],
        default: []
    }
}, {
    timestamps: true
})

export const AdminModel: Model<IAdmin> = mongoose.model('Admin', AdminSchema)