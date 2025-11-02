import { Controller, Get, Query, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/roles.decorator';
import { UsersService } from './users.service';
import { getPatientsResponse } from '@myorg/types';

@Controller('users')
export class UsersController {
    constructor(private userService: UsersService) {}

    @UseGuards(AuthGuard, RolesGuard)
    @Get('patients')
    @Roles('doctor')
    async getPatients(@Query('page') page = 1, @Query('limit') limit = 10, @Request() request: {user: { userId: string, role: string}}): Promise<getPatientsResponse> {
        return await this.userService.getPatients({
            page,
            limit,
            userId: request.user.userId
        })
    }
}
