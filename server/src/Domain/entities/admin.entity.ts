import { UserRole } from "../enums/user.role";

export default class AdminEntity {
    id: string;
    name: string;
    email: string;
    password: string;
    role: UserRole;
    refreshTokens?: string[]

    constructor (id: string, name: string, email: string, password: string, role: UserRole, refreshTokens: string[] = []){
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
        this.refreshTokens = refreshTokens
    }
}