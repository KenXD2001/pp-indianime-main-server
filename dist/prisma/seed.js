"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const bcrypt = __importStar(require("bcrypt"));
require("dotenv/config");
const adapter = new adapter_pg_1.PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new client_1.PrismaClient({ adapter });
async function hashPassword(password) {
    return bcrypt.hash(password, 10);
}
async function main() {
    console.log('Seeding database...');
    await prisma.userSession.deleteMany();
    await prisma.refreshToken.deleteMany();
    await prisma.continueWatching.deleteMany();
    await prisma.watchHistory.deleteMany();
    await prisma.subtitle.deleteMany();
    await prisma.episodeAsset.deleteMany();
    await prisma.episode.deleteMany();
    await prisma.season.deleteMany();
    await prisma.animeGenre.deleteMany();
    await prisma.anime.deleteMany();
    await prisma.genre.deleteMany();
    await prisma.studio.deleteMany();
    await prisma.user.deleteMany();
    console.log('Cleaned existing data');
    const adminPassword = await hashPassword('admin123456');
    const admin = await prisma.user.create({
        data: {
            email: 'admin@ppindianime.com',
            username: 'admin',
            password: adminPassword,
            displayName: 'Admin',
            role: client_1.UserRole.ADMIN,
        },
    });
    console.log('Created admin user:', admin.email);
    const userPassword = await hashPassword('user123456');
    const users = await Promise.all([
        prisma.user.create({
            data: {
                email: 'user1@example.com',
                username: 'user1',
                password: userPassword,
                displayName: 'User One',
                role: client_1.UserRole.USER,
            },
        }),
        prisma.user.create({
            data: {
                email: 'user2@example.com',
                username: 'user2',
                password: userPassword,
                displayName: 'User Two',
                role: client_1.UserRole.USER,
            },
        }),
    ]);
    console.log('Created', users.length, 'regular users');
    const genres = await Promise.all([
        { name: 'Action', slug: 'action' },
        { name: 'Adventure', slug: 'adventure' },
        { name: 'Comedy', slug: 'comedy' },
        { name: 'Drama', slug: 'drama' },
        { name: 'Fantasy', slug: 'fantasy' },
        { name: 'Horror', slug: 'horror' },
        { name: 'Mystery', slug: 'mystery' },
        { name: 'Romance', slug: 'romance' },
        { name: 'Sci-Fi', slug: 'sci-fi' },
        { name: 'Slice of Life', slug: 'slice-of-life' },
        { name: 'Supernatural', slug: 'supernatural' },
        { name: 'Thriller', slug: 'thriller' },
        { name: 'Sports', slug: 'sports' },
        { name: 'Mecha', slug: 'mecha' },
        { name: 'Music', slug: 'music' },
    ].map((genre) => prisma.genre.create({ data: genre })));
    console.log('Created', genres.length, 'genres');
    const studios = await Promise.all([
        { name: 'Studio Pierrot' },
        { name: 'Toei Animation' },
        { name: 'Madhouse' },
        { name: 'Bones' },
        { name: 'A-1 Pictures' },
        { name: 'ufotable' },
        { name: 'MAPPA' },
        { name: 'Wit Studio' },
        { name: 'Kyoto Animation' },
        { name: 'Production I.G' },
    ].map((studio) => prisma.studio.create({ data: studio })));
    console.log('Created', studios.length, 'studios');
    const animeData = [
        {
            title: 'Naruto',
            synopsis: 'A young ninja who seeks recognition from his peers and dreams of becoming the Hokage, the leader of his village.',
            type: 'TV',
            status: 'completed',
            totalEpisodes: 220,
            isPublished: true,
            studioId: studios[0].id,
            genreIds: [genres[0].id, genres[1].id, genres[2].id],
            seasons: [
                {
                    title: 'Season 1',
                    order: 1,
                    episodes: Array.from({ length: 5 }, (_, i) => ({
                        episodeNumber: i + 1,
                        title: `Episode ${i + 1}`,
                        duration: 1440,
                        processingStatus: client_1.ProcessingStatus.COMPLETED,
                        isPublished: true,
                    })),
                },
            ],
        },
        {
            title: 'One Piece',
            synopsis: 'Monkey D. Luffy sets off on an adventure with his pirate crew in hopes of finding the greatest treasure ever, known as "One Piece".',
            type: 'TV',
            status: 'ongoing',
            totalEpisodes: 1100,
            isPublished: true,
            studioId: studios[1].id,
            genreIds: [genres[0].id, genres[1].id, genres[2].id],
            seasons: [
                {
                    title: 'East Blue Saga',
                    order: 1,
                    episodes: Array.from({ length: 5 }, (_, i) => ({
                        episodeNumber: i + 1,
                        title: `Episode ${i + 1}`,
                        duration: 1440,
                        processingStatus: client_1.ProcessingStatus.COMPLETED,
                        isPublished: true,
                    })),
                },
            ],
        },
        {
            title: 'Attack on Titan',
            synopsis: 'After his hometown is destroyed and his mother is killed, young Eren Jaeger vows to cleanse the earth of the giant humanoid Titans that have brought humanity to the brink of extinction.',
            type: 'TV',
            status: 'completed',
            totalEpisodes: 87,
            isPublished: true,
            studioId: studios[7].id,
            genreIds: [genres[0].id, genres[1].id, genres[3].id],
            seasons: [
                {
                    title: 'Season 1',
                    order: 1,
                    episodes: Array.from({ length: 5 }, (_, i) => ({
                        episodeNumber: i + 1,
                        title: `Episode ${i + 1}`,
                        duration: 1440,
                        processingStatus: client_1.ProcessingStatus.COMPLETED,
                        isPublished: true,
                    })),
                },
            ],
        },
        {
            title: 'Death Note',
            synopsis: 'A high school student discovers a supernatural notebook that grants its user the ability to kill anyone whose name and face they know.',
            type: 'TV',
            status: 'completed',
            totalEpisodes: 37,
            isPublished: true,
            studioId: studios[2].id,
            genreIds: [genres[3].id, genres[6].id, genres[11].id],
            seasons: [
                {
                    title: 'Season 1',
                    order: 1,
                    episodes: Array.from({ length: 5 }, (_, i) => ({
                        episodeNumber: i + 1,
                        title: `Episode ${i + 1}`,
                        duration: 1440,
                        processingStatus: client_1.ProcessingStatus.COMPLETED,
                        isPublished: true,
                    })),
                },
            ],
        },
        {
            title: 'My Hero Academia',
            synopsis: 'A superhero-loving boy without any quirks enrolls in a prestigious hero academy and learns what it means to be a hero.',
            type: 'TV',
            status: 'ongoing',
            totalEpisodes: 138,
            isPublished: true,
            studioId: studios[3].id,
            genreIds: [genres[0].id, genres[1].id, genres[2].id],
            seasons: [
                {
                    title: 'Season 1',
                    order: 1,
                    episodes: Array.from({ length: 5 }, (_, i) => ({
                        episodeNumber: i + 1,
                        title: `Episode ${i + 1}`,
                        duration: 1440,
                        processingStatus: client_1.ProcessingStatus.COMPLETED,
                        isPublished: true,
                    })),
                },
            ],
        },
        {
            title: 'Demon Slayer',
            synopsis: 'A boy raised by his family joins the Demon Slayer Corps to avenge his family and cure his sister.',
            type: 'TV',
            status: 'ongoing',
            totalEpisodes: 55,
            isPublished: true,
            studioId: studios[5].id,
            genreIds: [genres[0].id, genres[1].id, genres[10].id],
            seasons: [
                {
                    title: 'Season 1',
                    order: 1,
                    episodes: Array.from({ length: 5 }, (_, i) => ({
                        episodeNumber: i + 1,
                        title: `Episode ${i + 1}`,
                        duration: 1440,
                        processingStatus: client_1.ProcessingStatus.COMPLETED,
                        isPublished: true,
                    })),
                },
            ],
        },
        {
            title: 'Jujutsu Kaisen',
            synopsis: 'A boy swallows a cursed talisman and becomes the host of a powerful curse.',
            type: 'TV',
            status: 'ongoing',
            totalEpisodes: 47,
            isPublished: true,
            studioId: studios[6].id,
            genreIds: [genres[0].id, genres[10].id, genres[3].id],
            seasons: [
                {
                    title: 'Season 1',
                    order: 1,
                    episodes: Array.from({ length: 5 }, (_, i) => ({
                        episodeNumber: i + 1,
                        title: `Episode ${i + 1}`,
                        duration: 1440,
                        processingStatus: client_1.ProcessingStatus.COMPLETED,
                        isPublished: true,
                    })),
                },
            ],
        },
        {
            title: 'Fullmetal Alchemist: Brotherhood',
            synopsis: 'Two brothers search for a Philosopher\'s Stone after an unsuccessful attempt to revive their deceased mother through alchemy.',
            type: 'TV',
            status: 'completed',
            totalEpisodes: 64,
            isPublished: true,
            studioId: studios[3].id,
            genreIds: [genres[0].id, genres[1].id, genres[3].id, genres[4].id],
            seasons: [
                {
                    title: 'Season 1',
                    order: 1,
                    episodes: Array.from({ length: 5 }, (_, i) => ({
                        episodeNumber: i + 1,
                        title: `Episode ${i + 1}`,
                        duration: 1440,
                        processingStatus: client_1.ProcessingStatus.COMPLETED,
                        isPublished: true,
                    })),
                },
            ],
        },
        {
            title: 'Steins;Gate',
            synopsis: 'A group of friends create a device that can send messages to the past, leading to a series of time travel adventures.',
            type: 'TV',
            status: 'completed',
            totalEpisodes: 24,
            isPublished: true,
            studioId: studios[2].id,
            genreIds: [genres[8].id, genres[6].id, genres[3].id],
            seasons: [
                {
                    title: 'Season 1',
                    order: 1,
                    episodes: Array.from({ length: 5 }, (_, i) => ({
                        episodeNumber: i + 1,
                        title: `Episode ${i + 1}`,
                        duration: 1440,
                        processingStatus: client_1.ProcessingStatus.COMPLETED,
                        isPublished: true,
                    })),
                },
            ],
        },
        {
            title: 'Spy x Family',
            synopsis: 'A spy, an assassin, and a telepath form a fake family to carry out their respective missions.',
            type: 'TV',
            status: 'ongoing',
            totalEpisodes: 37,
            isPublished: true,
            studioId: studios[3].id,
            genreIds: [genres[0].id, genres[2].id, genres[9].id],
            seasons: [
                {
                    title: 'Season 1',
                    order: 1,
                    episodes: Array.from({ length: 5 }, (_, i) => ({
                        episodeNumber: i + 1,
                        title: `Episode ${i + 1}`,
                        duration: 1440,
                        processingStatus: client_1.ProcessingStatus.COMPLETED,
                        isPublished: true,
                    })),
                },
            ],
        },
        {
            title: 'Chainsaw Man',
            synopsis: 'A young man merges with his pet devil and becomes a devil hunter.',
            type: 'TV',
            status: 'ongoing',
            totalEpisodes: 12,
            isPublished: false,
            studioId: studios[6].id,
            genreIds: [genres[0].id, genres[10].id, genres[5].id],
            seasons: [
                {
                    title: 'Season 1',
                    order: 1,
                    episodes: Array.from({ length: 5 }, (_, i) => ({
                        episodeNumber: i + 1,
                        title: `Episode ${i + 1}`,
                        duration: 1440,
                        processingStatus: client_1.ProcessingStatus.PENDING,
                        isPublished: false,
                    })),
                },
            ],
        },
        {
            title: 'Solo Leveling',
            synopsis: 'In a world where hunters must battle deadly monsters to protect the human race from extinction, one of the weakest hunters awakens a mysterious power.',
            type: 'TV',
            status: 'ongoing',
            totalEpisodes: 12,
            isPublished: true,
            studioId: studios[4].id,
            genreIds: [genres[0].id, genres[1].id, genres[4].id],
            seasons: [
                {
                    title: 'Season 1',
                    order: 1,
                    episodes: Array.from({ length: 5 }, (_, i) => ({
                        episodeNumber: i + 1,
                        title: `Episode ${i + 1}`,
                        duration: 1440,
                        processingStatus: client_1.ProcessingStatus.COMPLETED,
                        isPublished: true,
                    })),
                },
            ],
        },
    ];
    for (const data of animeData) {
        const { genreIds, seasons, studioId, ...animeFields } = data;
        const anime = await prisma.anime.create({
            data: {
                ...animeFields,
                studio: { connect: { id: studioId } },
                genres: {
                    create: genreIds.map((genreId) => ({
                        genre: { connect: { id: genreId } },
                    })),
                },
            },
        });
        for (const seasonData of seasons) {
            const { episodes, ...seasonFields } = seasonData;
            const season = await prisma.season.create({
                data: {
                    ...seasonFields,
                    animeId: anime.id,
                },
            });
            for (const episodeData of episodes) {
                await prisma.episode.create({
                    data: {
                        ...episodeData,
                        seasonId: season.id,
                    },
                });
            }
        }
        console.log(`Created anime: ${anime.title}`);
    }
    console.log('Database seeding completed!');
    console.log('');
    console.log('Admin credentials:');
    console.log('  Email: admin@ppindianime.com');
    console.log('  Password: admin123456');
    console.log('');
    console.log('User credentials:');
    console.log('  Email: user1@example.com');
    console.log('  Password: user123456');
}
main()
    .catch((e) => {
    console.error('Seeding failed:', e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map