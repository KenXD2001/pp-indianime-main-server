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
    await prisma.animeTag.deleteMany();
    await prisma.animeGenre.deleteMany();
    await prisma.anime.deleteMany();
    await prisma.tag.deleteMany();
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
    const genreData = [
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
    ];
    const genres = await Promise.all(genreData.map((g) => prisma.genre.create({ data: g })));
    console.log('Created', genres.length, 'genres');
    const studioData = [
        { name: 'Studio Pierrot', website: 'https://www.pierrot.jp' },
        { name: 'Toei Animation', website: 'https://www.toeianimation.co.jp' },
        { name: 'Madhouse', website: 'https://www.madhouse.co.jp' },
        { name: 'Bones', website: 'https://www.bones.co.jp' },
        { name: 'A-1 Pictures', website: 'https://a-1pictures.com' },
        { name: 'ufotable', website: 'https://ufotable.com' },
        { name: 'MAPPA', website: 'https://mappa.co.jp' },
        { name: 'Wit Studio', website: 'https://www.witstudio.co.jp' },
        { name: 'Kyoto Animation', website: 'https://www.kyotoanimation.co.jp' },
        { name: 'Production I.G', website: 'https://www.ig-ig.com' },
    ];
    const studios = await Promise.all(studioData.map((s) => prisma.studio.create({ data: s })));
    console.log('Created', studios.length, 'studios');
    const tagData = [
        { name: 'Isekai', slug: 'isekai' },
        { name: 'Shonen', slug: 'shonen' },
        { name: 'Seinen', slug: 'seinen' },
        { name: 'Shojo', slug: 'shojo' },
        { name: 'Josei', slug: 'josei' },
        { name: 'Mecha', slug: 'mecha' },
        { name: 'Magic', slug: 'magic' },
        { name: 'School', slug: 'school' },
        { name: 'Military', slug: 'military' },
    ];
    const tags = await Promise.all(tagData.map((t) => prisma.tag.create({ data: t })));
    console.log('Created', tags.length, 'tags');
    async function createEpisodes(seasonId, count, status, published) {
        for (let i = 1; i <= count; i++) {
            await prisma.episode.create({
                data: {
                    episodeNumber: i,
                    title: `Episode ${i}`,
                    synopsis: `Episode ${i} of this exciting anime series.`,
                    duration: 1440,
                    thumbnailUrl: null,
                    processingStatus: status,
                    isPublished: published,
                    seasonId,
                },
            });
        }
    }
    const animeSeeds = [
        {
            title: 'Naruto',
            synopsis: 'A young ninja who seeks recognition from his peers and dreams of becoming the Hokage, the leader of his village.',
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'completed',
            seasonYear: 2002,
            totalEpisodes: 220,
            averageRating: 8.3,
            source: client_1.AnimeSource.MANGA,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: true,
            studioId: studios[0].id,
            genreIds: [genres[0].id, genres[1].id, genres[2].id],
            tagIds: [tags[1].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.FALL,
                    seasonYear: 2002,
                    episodeCount: 5,
                },
                {
                    title: 'Chunin Exams',
                    order: 2,
                    seasonPeriod: client_1.SeasonPeriod.FALL,
                    seasonYear: 2003,
                    episodeCount: 5,
                },
            ],
        },
        {
            title: 'One Piece',
            synopsis: 'Monkey D. Luffy sets off on an adventure with his pirate crew in hopes of finding the greatest treasure ever, known as "One Piece".',
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'ongoing',
            seasonYear: 1999,
            totalEpisodes: 1100,
            averageRating: 8.7,
            source: client_1.AnimeSource.MANGA,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: true,
            studioId: studios[1].id,
            genreIds: [genres[0].id, genres[1].id, genres[2].id],
            tagIds: [tags[1].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.FALL,
                    seasonYear: 1999,
                    episodeCount: 5,
                },
                {
                    title: 'Alabasta Saga',
                    order: 2,
                    seasonPeriod: client_1.SeasonPeriod.SPRING,
                    seasonYear: 2001,
                    episodeCount: 5,
                },
            ],
        },
        {
            title: 'Attack on Titan',
            synopsis: 'After his hometown is destroyed and his mother is killed, young Eren Jaeger vows to cleanse the earth of the giant humanoid Titans that have brought humanity to the brink of extinction.',
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'completed',
            seasonYear: 2013,
            totalEpisodes: 87,
            averageRating: 9.0,
            source: client_1.AnimeSource.MANGA,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: true,
            studioId: studios[7].id,
            genreIds: [genres[0].id, genres[1].id, genres[3].id],
            tagIds: [tags[1].id, tags[8].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.SPRING,
                    seasonYear: 2013,
                    episodeCount: 5,
                },
                {
                    title: 'Final Season',
                    order: 2,
                    seasonPeriod: client_1.SeasonPeriod.SPRING,
                    seasonYear: 2017,
                    episodeCount: 5,
                },
            ],
        },
        {
            title: 'Death Note',
            synopsis: 'A high school student discovers a supernatural notebook that grants its user the ability to kill anyone whose name and face they know.',
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'completed',
            seasonYear: 2006,
            totalEpisodes: 37,
            averageRating: 8.9,
            source: client_1.AnimeSource.MANGA,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: true,
            studioId: studios[2].id,
            genreIds: [genres[3].id, genres[6].id, genres[11].id],
            tagIds: [tags[2].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.FALL,
                    seasonYear: 2006,
                    episodeCount: 5,
                },
            ],
        },
        {
            title: 'My Hero Academia',
            synopsis: 'A superhero-loving boy without any quirks enrolls in a prestigious hero academy and learns what it means to be a hero.',
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'ongoing',
            seasonYear: 2016,
            totalEpisodes: 138,
            averageRating: 8.0,
            source: client_1.AnimeSource.MANGA,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: true,
            studioId: studios[3].id,
            genreIds: [genres[0].id, genres[1].id, genres[2].id],
            tagIds: [tags[1].id, tags[7].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.SPRING,
                    seasonYear: 2016,
                    episodeCount: 5,
                },
            ],
        },
        {
            title: 'Demon Slayer',
            synopsis: 'A boy raised by his family joins the Demon Slayer Corps to avenge his family and cure his sister.',
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'ongoing',
            seasonYear: 2019,
            totalEpisodes: 55,
            averageRating: 8.5,
            source: client_1.AnimeSource.MANGA,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: true,
            studioId: studios[5].id,
            genreIds: [genres[0].id, genres[1].id, genres[10].id],
            tagIds: [tags[1].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.SPRING,
                    seasonYear: 2019,
                    episodeCount: 5,
                },
                {
                    title: 'Mugen Train Arc',
                    order: 2,
                    seasonPeriod: client_1.SeasonPeriod.FALL,
                    seasonYear: 2021,
                    episodeCount: 5,
                },
            ],
        },
        {
            title: 'Jujutsu Kaisen',
            synopsis: 'A boy swallows a cursed talisman and becomes the host of a powerful curse.',
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'ongoing',
            seasonYear: 2020,
            totalEpisodes: 47,
            averageRating: 8.6,
            source: client_1.AnimeSource.MANGA,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: true,
            studioId: studios[6].id,
            genreIds: [genres[0].id, genres[10].id, genres[3].id],
            tagIds: [tags[1].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.FALL,
                    seasonYear: 2020,
                    episodeCount: 5,
                },
            ],
        },
        {
            title: 'Fullmetal Alchemist: Brotherhood',
            synopsis: "Two brothers search for a Philosopher's Stone after an unsuccessful attempt to revive their deceased mother through alchemy.",
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'completed',
            seasonYear: 2009,
            totalEpisodes: 64,
            averageRating: 9.2,
            source: client_1.AnimeSource.MANGA,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: true,
            studioId: studios[3].id,
            genreIds: [genres[0].id, genres[1].id, genres[3].id, genres[4].id],
            tagIds: [tags[1].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.SPRING,
                    seasonYear: 2009,
                    episodeCount: 5,
                },
            ],
        },
        {
            title: 'Steins;Gate',
            synopsis: 'A group of friends create a device that can send messages to the past, leading to a series of time travel adventures.',
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'completed',
            seasonYear: 2011,
            totalEpisodes: 24,
            averageRating: 9.1,
            source: client_1.AnimeSource.VISUAL_NOVEL,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: true,
            studioId: studios[2].id,
            genreIds: [genres[8].id, genres[6].id, genres[3].id],
            tagIds: [tags[2].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.SPRING,
                    seasonYear: 2011,
                    episodeCount: 5,
                },
            ],
        },
        {
            title: 'Spy x Family',
            synopsis: 'A spy, an assassin, and a telepath form a fake family to carry out their respective missions.',
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'ongoing',
            seasonYear: 2022,
            totalEpisodes: 37,
            averageRating: 8.6,
            source: client_1.AnimeSource.MANGA,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: true,
            studioId: studios[3].id,
            genreIds: [genres[0].id, genres[2].id, genres[9].id],
            tagIds: [tags[1].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.SPRING,
                    seasonYear: 2022,
                    episodeCount: 5,
                },
            ],
        },
        {
            title: 'Chainsaw Man',
            synopsis: 'A young man merges with his pet devil and becomes a devil hunter.',
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'ongoing',
            seasonYear: 2022,
            totalEpisodes: 12,
            averageRating: 8.4,
            source: client_1.AnimeSource.MANGA,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: false,
            studioId: studios[6].id,
            genreIds: [genres[0].id, genres[10].id, genres[5].id],
            tagIds: [tags[1].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.FALL,
                    seasonYear: 2022,
                    episodeCount: 5,
                },
            ],
        },
        {
            title: 'Solo Leveling',
            synopsis: 'In a world where hunters must battle deadly monsters to protect the human race from extinction, one of the weakest hunters awakens a mysterious power.',
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'ongoing',
            seasonYear: 2024,
            totalEpisodes: 12,
            averageRating: 8.3,
            source: client_1.AnimeSource.WEB_NOVEL,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: true,
            studioId: studios[4].id,
            genreIds: [genres[0].id, genres[1].id, genres[4].id],
            tagIds: [tags[1].id, tags[0].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.WINTER,
                    seasonYear: 2024,
                    episodeCount: 5,
                },
            ],
        },
        {
            title: 'Frieren: Beyond Journey\'s End',
            synopsis: 'After the death of her companions, an elf mage begins to understand the meaning of life as she embarks on a new journey.',
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'ongoing',
            seasonYear: 2023,
            totalEpisodes: 28,
            averageRating: 9.0,
            source: client_1.AnimeSource.MANGA,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: true,
            studioId: studios[3].id,
            genreIds: [genres[1].id, genres[4].id, genres[10].id],
            tagIds: [tags[2].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.FALL,
                    seasonYear: 2023,
                    episodeCount: 5,
                },
            ],
        },
        {
            title: 'Oshi no Ko',
            synopsis: 'A pregnant idol secretly gives birth to twins. The eldest son, a fan of his mother, is reincarnated as her child.',
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'ongoing',
            seasonYear: 2023,
            totalEpisodes: 11,
            averageRating: 8.7,
            source: client_1.AnimeSource.MANGA,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: true,
            studioId: studios[4].id,
            genreIds: [genres[3].id, genres[11].id],
            tagIds: [tags[2].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.SPRING,
                    seasonYear: 2023,
                    episodeCount: 5,
                },
            ],
        },
        {
            title: 'Mashle: Magic and Muscles',
            synopsis: 'In a world where magic is everything, a boy born without magic powers enrolls in a magic school using only his physical strength.',
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'ongoing',
            seasonYear: 2023,
            totalEpisodes: 24,
            averageRating: 7.8,
            source: client_1.AnimeSource.MANGA,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: true,
            studioId: studios[0].id,
            genreIds: [genres[0].id, genres[2].id, genres[4].id],
            tagIds: [tags[1].id, tags[7].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.SPRING,
                    seasonYear: 2023,
                    episodeCount: 5,
                },
            ],
        },
        {
            title: 'Mob Psycho 100',
            synopsis: 'A psychic middle school boy tries to live a normal life and keep his growing powers under control.',
            type: 'TV',
            format: client_1.AnimeFormat.TV,
            status: 'completed',
            seasonYear: 2016,
            totalEpisodes: 37,
            averageRating: 8.8,
            source: client_1.AnimeSource.WEB_NOVEL,
            countryOfOrigin: client_1.CountryOfOrigin.JAPAN,
            isPublished: true,
            studioId: studios[3].id,
            genreIds: [genres[0].id, genres[2].id, genres[10].id],
            tagIds: [tags[1].id],
            seasons: [
                {
                    title: null,
                    order: 1,
                    seasonPeriod: client_1.SeasonPeriod.SUMMER,
                    seasonYear: 2016,
                    episodeCount: 5,
                },
            ],
        },
    ];
    for (const data of animeSeeds) {
        const { genreIds, tagIds, seasons, studioId, ...animeFields } = data;
        const anime = await prisma.anime.create({
            data: {
                ...animeFields,
                studio: { connect: { id: studioId } },
                genres: {
                    create: genreIds.map((genreId) => ({
                        genre: { connect: { id: genreId } },
                    })),
                },
                tags: {
                    create: tagIds.map((tagId) => ({
                        tag: { connect: { id: tagId } },
                    })),
                },
            },
        });
        for (const seasonData of seasons) {
            const season = await prisma.season.create({
                data: {
                    title: seasonData.title ?? null,
                    order: seasonData.order,
                    seasonPeriod: seasonData.seasonPeriod,
                    seasonYear: seasonData.seasonYear,
                    animeId: anime.id,
                },
            });
            const epStatus = data.isPublished
                ? client_1.ProcessingStatus.COMPLETED
                : client_1.ProcessingStatus.PENDING;
            await createEpisodes(season.id, seasonData.episodeCount, epStatus, data.isPublished);
        }
        console.log(`Created anime: ${anime.title} (${anime.format}, ${anime.source}, ${anime.countryOfOrigin}, ${anime.seasonYear})`);
    }
    console.log('');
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