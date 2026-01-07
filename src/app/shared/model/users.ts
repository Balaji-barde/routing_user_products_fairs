
export interface Iusers {
    id: string;
    name: string;
    email: string;
    role: "Admin"|"Manager"|"User"
    profileImg: string;
    isActive: boolean;
 
}