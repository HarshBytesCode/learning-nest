import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from './guards/auth.guard';
import { LoginDto } from './dto/login.dto';
import { authResponse } from '@myorg/types';

@Controller('auth')
export class AuthController {

    constructor(private authService: AuthService) {}

    @Post('login')
    async login(@Body() body: LoginDto): Promise<authResponse> {
        return await this.authService.login(body);
    }

    @UseGuards(AuthGuard)
    @Get('me')
    getUserInfo(@Request() request: {user: { userId: string}}) {
        return request.user;
    }
}
