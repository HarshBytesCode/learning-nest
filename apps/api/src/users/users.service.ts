import { authResponse, getPatientsResponse, LoginDto } from '@myorg/types';
import { HttpException, Injectable, InternalServerErrorException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { eq, sql } from 'drizzle-orm';
import { DbService } from 'src/db/db.service';
import { doctors } from 'src/db/schema/doctor.schema';
import { users } from 'src/db/schema/user.schema';

type getUsersPros = {
    page: number,
    limit: number,
    userId: string
}

@Injectable()
export class UsersService {

    constructor(private readonly dbService: DbService, 
        private jwtService: JwtService
    ) {}

    async validateUser(body: LoginDto): Promise<authResponse> {
        try {
            
            const result =  await this.dbService.db.select().from(doctors).where(eq(doctors.email, body.email));
     
            const user = result[0];
     
            if(!user) {
                throw new NotFoundException("User not found.");
            }
     
            if(user.password !== body.password) {
             throw new UnauthorizedException("Invalid Password");
            }
     
            const accessToken = await this.jwtService.signAsync({
             userId: user.id,
             role: user.role
            })
     
            return {
             accessToken
            }
            
        } catch (error) {
            if(error instanceof HttpException) throw error;
            throw new InternalServerErrorException();
        }
    }
    async getPatients(body: getUsersPros): Promise<getPatientsResponse> {
        try {
            
            const offset = (body.page -1) * body.limit;

            const [ countResult, usersResult ] = await Promise.all([
                this.dbService.db
                .select({
                    count: sql`count(*)`
                })
                .from(users)
                .where(eq(users.doctorId, body.userId)),

                this.dbService.db
                .select({
                    id: users.id,
                    email: users.email
                })
                .from(users)
                .where(eq(users.doctorId, body.userId))
                .limit(body.limit)
                .offset(offset)

            ]);
            
            const total = Number(countResult[0].count)

            const totalPages = Math.ceil(total/body.limit);
            
            return {
                users: usersResult,
                pagination: {
                    total,
                    page: body.page,
                    limit: body.limit,
                    totalPages,
                    hasNextPage: body.page < totalPages,
                    hasPrevPage: body.page > 1  
                }
            }
        
        } catch (error) {
            if(error instanceof HttpException) throw error;
            throw new InternalServerErrorException()
        }
    }
}
