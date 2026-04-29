import { Body, Controller, Get, Param, ParseIntPipe, Post, UsePipes } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreatUserDto } from './dto/CreateUser.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}


  @Post()

  @UsePipes()

  createUser(@Body()  createUserDto : CreatUserDto) {

    return this.usersService.createUser(createUserDto );
     
  }

  @Get()

  findUsers () {

     return this.usersService.getUsers();


    
  }

  @Get(':id')
  findUserBYId( @Param('id' , ParseIntPipe )  id : number ){
    return this.usersService.getUserById(id )
  }




}
