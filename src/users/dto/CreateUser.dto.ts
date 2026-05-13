import { IsBoolean, IsNotEmpty, IsOptional, IsString, ValidateNested } from "class-validator";
import { Type } from 'class-transformer';

export class CreateUserSettingsDto {
 @IsOptional()
 @IsBoolean()
 receiveNotification?: boolean;

 @IsOptional()
 @IsBoolean()
 receiveEmails?: boolean;

 @IsOptional()
 @IsBoolean()
 receiveSMS?: boolean;
}

export class CreateUserDto {
 @IsNotEmpty()
 @IsString()
 username: string = '';

 @IsString()
 @IsOptional()
 displayNaame?: string;

 @IsOptional()
 @ValidateNested()
 @Type(() => CreateUserSettingsDto)
 settings?: CreateUserSettingsDto;
}