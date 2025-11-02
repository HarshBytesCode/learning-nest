import { authResponse, LoginDto } from '@myorg/types';
import { Injectable, Request, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';

type AuthResult = { accessToken: string; userId: string;}

@Injectable()
export class AuthService {

    constructor(private userService: UsersService) {}

    async login(data: LoginDto): Promise<authResponse> {
       return await this.userService.validateUser(data)
    }
}
