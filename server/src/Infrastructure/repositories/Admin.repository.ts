import { AdminMapper } from "../../Application/Mappers/admin.mapper";
import AdminEntity from "../../Domain/entities/admin.entity";
import IAdminRepository from "../../Domain/repositories/iAdmin.repository";
import { IAdmin, AdminModel } from "../models/admin";
import { BaseRepository } from "./Base.repository";

export class AdminRepository extends BaseRepository<AdminEntity, IAdmin> implements IAdminRepository{
     constructor(){
        super(AdminModel)
     }  

    async findByEmail(email: string): Promise<AdminEntity | null> {
        const admin = await AdminModel.findOne({email: email})
        if(!admin) return null
        return this.mapToentity(admin)
    }

    async updateToken(id: string, token: string): Promise<void> {
        await AdminModel.findByIdAndUpdate(
            id,
            {$push: {refreshTokens: token}}
        )
    }

    async revokeRefreshToken(hashedToken: string): Promise<void> {
        await AdminModel.findOneAndUpdate(
            {refreshTokens: hashedToken},
            {$pull: {refreshTokens: hashedToken}}
        )
    }

     protected mapToentity(doc: IAdmin): AdminEntity {
        return AdminMapper.toEntity(doc)
     }

     protected mapToDocument(entity: AdminEntity): Partial<IAdmin> {
         return AdminMapper.toDocument(entity)
     }
}