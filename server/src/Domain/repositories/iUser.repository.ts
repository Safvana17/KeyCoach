import { UserEntity } from "../entities/user.entity";
import { IBaseRepository } from "./iBase.repository";

export default interface IUserRepository extends IBaseRepository<UserEntity> {
     findByEmail(email: string): Promise<UserEntity | null >
     updatePassword(id: string, hashedPassword: string): Promise<void>
     updateToken(id: string, token: string): Promise<void>
     revokeRefreshToken(hashedToken: string): Promise<void>
}