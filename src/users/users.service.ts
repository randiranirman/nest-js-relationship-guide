import { Injectable } from '@nestjs/common';
import { Prisma } from 'generated/prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {


    constructor( private  prismaService : PrismaService) {

    }



    createUser( data : Prisma.UserCreateInput){

         this.prismaService.user.create( {data})



    }


    getUsers() {


        return this.prismaService.user.findMany();
    }

    getUserById(id : number) {

        return this.prismaService.user.findUnique({where:{id}})

    }






}
