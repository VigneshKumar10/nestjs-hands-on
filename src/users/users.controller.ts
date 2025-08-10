import { Body, Controller, Get, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UsernameTransformPipe } from './pipes/username-tranform.pipe';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Post()
    @UsePipes(UsernameTransformPipe, ValidationPipe)
    create(@Body() createUserDto: CreateUserDto) {
        return this.usersService.create(createUserDto);
    }

    // If you want to use the pipe in the parameter, you can do it like this:
    /*create(@Body(UsernameTransformPipe) createUserDto: CreateUserDto) {
        return this.usersService.create(createUserDto);
    }*/

    @Get()
    getAllUsers() {
        return this.usersService.getAllUsers();
    }
}