export interface Contacts {
    id: string,
    email:string,
    name:string,
}

interface UserCreate {
    email: string;
    name: string;
}

export interface UserRepository {
    create(data: UserCreate): Promise<User>;
    //findByEmail(email: string): Promise<User | null>
    //findById(id: string): Promise<User | null>
}   