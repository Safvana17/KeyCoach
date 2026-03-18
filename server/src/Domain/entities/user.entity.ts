import { UserRole } from "../enums/user.role";
import { UserStatus } from "../enums/user.status";

export class UserEntity {
    id: string;
    name: string;
    email: string;
    password: string;
    isVerified: boolean;
    role: UserRole;
    status: UserStatus;
    refreshTokens: string[]


    constructor(id: string, name: string, email: string, password: string, isVerified: boolean, role: UserRole, status: UserStatus, refreshTokens: string[]){
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.isVerified = isVerified;
        this.role = role;
        this.status = status;
        this.refreshTokens = refreshTokens
    }
}