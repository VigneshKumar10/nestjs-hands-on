import { CreateUserDto } from './dto/create-user.dto';
export declare class UsersService {
    private readonly users;
    create(createUserDto: CreateUserDto): Promise<{
        message: string;
        user: {
            password: string;
            id: number;
            username: string;
            email: string;
        };
    }>;
    getAllUsers(): CreateUserDto[];
}
