import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    private readonly users: CreateUserDto[] = [];

    async create(createUserDto: CreateUserDto) {
        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
        const newUser = {...createUserDto, password: hashedPassword, id: this.users.length + 1};
        this.users.push(newUser);
        return {
            message: 'User created successfully',
            user: newUser,
        };
    }

    getAllUsers() {
        return this.users;
    }
}
