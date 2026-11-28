import { UsersService } from './users.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { AuthenticatedUser } from '../common';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getProfile(user: AuthenticatedUser): Promise<{
        email: string;
        username: string;
        displayName: string | null;
        id: string;
        role: import(".prisma/client").$Enums.UserRole;
        avatarUrl: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateProfile(user: AuthenticatedUser, updateProfileDto: UpdateProfileDto): Promise<{
        email: string;
        username: string;
        displayName: string | null;
        id: string;
        role: import(".prisma/client").$Enums.UserRole;
        avatarUrl: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updatePassword(user: AuthenticatedUser, updatePasswordDto: UpdatePasswordDto): Promise<{
        message: string;
    }>;
    findAll(page?: string, limit?: string): Promise<{
        users: {
            email: string;
            username: string;
            displayName: string | null;
            id: string;
            role: import(".prisma/client").$Enums.UserRole;
            avatarUrl: string | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    }>;
    getDashboardStats(): Promise<{
        totalUsers: number;
        totalAnime: number;
        totalEpisodes: number;
        publishedAnime: number;
        totalGenres: number;
        totalStudios: number;
        totalSeasons: number;
        totalPublishedEpisodes: number;
    }>;
    findOne(id: string): Promise<{
        email: string;
        username: string;
        displayName: string | null;
        id: string;
        role: import(".prisma/client").$Enums.UserRole;
        avatarUrl: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        email: string;
        username: string;
        password: string;
        displayName: string | null;
        id: string;
        role: import(".prisma/client").$Enums.UserRole;
        avatarUrl: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
