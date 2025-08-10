import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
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
