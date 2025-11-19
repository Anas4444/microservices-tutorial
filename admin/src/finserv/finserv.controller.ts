import { Controller, Get, Post } from '@nestjs/common';
import { Public, Roles } from 'nest-keycloak-connect';

@Controller('finserv')
export class FinservController {
    @Get()
    @Roles({roles:['admin']}) //this endpoint only can access by user who have role admin
    create(): string {
        return 'This action return a admin cat';
    }

    @Get('/public')
    @Public() //this endpoint can access via public without JWT
    findAll(): string {
        return 'This action returns all cats';
    }
}