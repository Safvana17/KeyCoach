import { UserMapper } from "../../Application/Mappers/user.mapper";
import { UserEntity } from "../../Domain/entities/user.entity";
import IUserRepository from "../../Domain/repositories/iUser.repository";
import { IUser, UserModel } from "../models/user";
import { BaseRepository } from "./Base.repository";

export class UserRepository extends BaseRepository<UserEntity, IUser> implements IUserRepository{
    constructor(){
        super(UserModel)
    }

    async findByEmail(email: string): Promise<UserEntity | null> {
        const user = await UserModel.findOne({email})
        if(!user) return null
        return this.mapToentity(user)
    }

    async updatePassword(id: string, hashedPassword: string): Promise<void> {
        await UserModel.findByIdAndUpdate(
            id,
            { $set: { password: hashedPassword } }
        )
    }

    async updateToken(id: string, token: string): Promise<void> {
        await UserModel.findByIdAndUpdate(
            id,
            { $push: { refreshTokens: token } }
        )
    }
    
    async revokeRefreshToken( hashedToken: string): Promise<void> {
        await UserModel.findOneAndUpdate(
            {refreshTokens: hashedToken},
            {$pull: {refreshTokens: hashedToken}}
        )
    }

    protected mapToentity(doc: IUser): UserEntity {
        return UserMapper.toEntity(doc)
    }

    protected mapToDocument(entity: UserEntity): Partial<IUser> {
        return UserMapper.toDocument(entity)
    }
}