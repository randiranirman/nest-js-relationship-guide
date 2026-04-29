import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "generated/prisma/client";




@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit , OnModuleDestroy  {


    
    constructor() {
        super({
             datasources: {
                db : {
                    url : process.env.DATABASE_URL
                }
            }
        })
    }

    
    onModuleDestroy() {
        this.$disconnect()
        
        

        
    }

 onModuleInit() {
    this.$connect().then( () => console.log('connected to DB '))
        .catch((ex) => console.log('Faile to connect to DB ' + ex.message));
     
 }



    
}