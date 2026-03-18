import { UserEntity } from "../../Domain/entities/user.entity";
import { IUser } from "../../Infrastructure/models/user";

export class UserMapper{
    static toEntity(doc: IUser): UserEntity{
        const user = new UserEntity(
            doc._id.toString(),
            doc.name,
            doc.email,
            doc.password,
            doc.isVerified,
            doc.role,
            doc.status,
            doc.refreshTokens
        )

        return user
    }

    static toDocument(entity: UserEntity){
        return {
            name: entity.name,
            email: entity.email,
            password: entity.password,
            isVerified: entity.isVerified,
            role: entity.role,
            status: entity.status,
            refreshTokens: entity.refreshTokens
        }
    }
}