import { IsEmail, IsNotEmpty, IsString, MinLength} from 'class-validator';
import { LoginDto as SharedLoginDto } from "@myorg/types";

export class LoginDto implements SharedLoginDto {

    @IsEmail({}, { message: 'Email must be valid.'})
    email: string;

    @IsString({ message: 'Password must be string.'})
    @MinLength(6, { message: "Password must be aleast 6 characters."})
    @IsNotEmpty({ message: 'Password is required.'})
    password: string;
}