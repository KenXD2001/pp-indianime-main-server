import {
  PrismaClient,
  UserRole,
  ProcessingStatus,
  AnimeFormat,
  AnimeSource,
  CountryOfOrigin,
  SeasonPeriod,
  RelationType,
} from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';
import 'dotenv/config';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

interface SeasonSeed {
  title: string | null;
  order: number;
  seasonPeriod: SeasonPeriod;
  seasonYear: number;
  episodeCount: number;
}

interface AnimeSeed {
  title: string;
  synopsis: string;
  type: string;
  format: AnimeFormat;
  status: string;
  releaseDate?: string;
  seasonYear: number;
  totalEpisodes: number;
  averageRating: number | null;
  source: AnimeSource;
  countryOfOrigin: CountryOfOrigin;
  isPublished: boolean;
  studioId: string;
  genreIds: string[];
  tagIds: string[];
  seasons: SeasonSeed[];
  /** Duration in seconds per episode (movies use a feature-length value). */
  episodeDuration?: number;
  /** Only meaningful for MOVIE entries: the franchise this movie belongs to. */
  franchiseOf?: { fromTitle: string; order: number };
}

async function main() {
  console.log('Seeding database...');

  // Clean existing data (order matters due to foreign keys)
  await prisma.userSession.deleteMany();
  await prisma.refreshToken.deleteMany();
  await prisma.continueWatching.deleteMany();
  await prisma.watchHistory.deleteMany();
  await prisma.animeRelation.deleteMany();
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

  // Create admin user
  const adminPassword = await hashPassword('admin123456');
  const admin = await prisma.user.create({
    data: {
      email: 'admin@ppindianime.com',
      username: 'admin',
      password: adminPassword,
      displayName: 'Admin',
      role: UserRole.ADMIN,
    },
  });
  console.log('Created admin user:', admin.email);

  // Create regular users
  const userPassword = await hashPassword('user123456');
  const users = await Promise.all([
    prisma.user.create({
      data: {
        email: 'user1@example.com',
        username: 'user1',
        password: userPassword,
        displayName: 'User One',
        role: UserRole.USER,
      },
    }),
    prisma.user.create({
      data: {
        email: 'user2@example.com',
        username: 'user2',
        password: userPassword,
        displayName: 'User Two',
        role: UserRole.USER,
      },
    }),
  ]);
  console.log('Created', users.length, 'regular users');

  // Create genres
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
  const genres = await Promise.all(
    genreData.map((g) => prisma.genre.create({ data: g })),
  );
  console.log('Created', genres.length, 'genres');

  // Create studios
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
    { name: 'CoMix Wave Films', website: 'https://www.cwfilms.jp' },
  ];
  const studios = await Promise.all(
    studioData.map((s) => prisma.studio.create({ data: s })),
  );
  console.log('Created', studios.length, 'studios');

  // Create tags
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
  const tags = await Promise.all(
    tagData.map((t) => prisma.tag.create({ data: t })),
  );
  console.log('Created', tags.length, 'tags');

  // Helper to create episodes for a season
  async function createEpisodes(
    seasonId: string,
    count: number,
    status: ProcessingStatus,
    published: boolean,
    duration: number,
    titleOverride?: string,
  ) {
    for (let i = 1; i <= count; i++) {
      await prisma.episode.create({
        data: {
          episodeNumber: i,
          title: titleOverride ?? `Episode ${i}`,
          synopsis:
            titleOverride ??
            `Episode ${i} of this exciting series.`,
          duration,
          thumbnailUrl: null,
          processingStatus: status,
          isPublished: published,
          seasonId,
        },
      });
    }
  }

  const [
    action,
    adventure,
    comedy,
    drama,
    fantasy,
    horror,
    mystery,
    romance,
    scifi,
    sliceOfLife,
    supernatural,
    thriller,
  ] = genres;
  const isekai = tags[0];
  const shonen = tags[1];
  const seinen = tags[2];
  const school = tags[7];
  const military = tags[8];
  const [
    pierrot,
    toei,
    madhouse,
    bones,
    a1,
    ufotable,
    mappa,
    wit,
    ,
    ,
    comixWave,
  ] = studios;

  const animeSeeds: AnimeSeed[] = [
    // ─── Multi-season TV + two franchise movies ───────────────────────────
    {
      title: 'Demon Slayer: Kimetsu no Yaiba',
      synopsis:
        'After his family is slaughtered and his sister turned into a demon, Tanjiro Kamado joins the Demon Slayer Corps to avenge them and find a cure.',
      type: 'TV',
      format: AnimeFormat.TV,
      status: 'ongoing',
      releaseDate: '2019-04-06T00:00:00.000Z',
      seasonYear: 2019,
      totalEpisodes: 56,
      averageRating: 8.7,
      source: AnimeSource.MANGA,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: ufotable.id,
      genreIds: [action.id, adventure.id, supernatural.id],
      tagIds: [shonen.id],
      seasons: [
        { title: null, order: 1, seasonPeriod: SeasonPeriod.SPRING, seasonYear: 2019, episodeCount: 26 },
        { title: 'Entertainment District Arc', order: 2, seasonPeriod: SeasonPeriod.FALL, seasonYear: 2021, episodeCount: 11 },
        { title: 'Swordsmith Village Arc', order: 3, seasonPeriod: SeasonPeriod.WINTER, seasonYear: 2023, episodeCount: 11 },
        { title: 'Hashira Training Arc', order: 4, seasonPeriod: SeasonPeriod.SPRING, seasonYear: 2024, episodeCount: 8 },
      ],
    },
    {
      title: 'Demon Slayer: Kimetsu no Yaiba The Movie – Mugen Train',
      synopsis:
        'Tanjiro and his allies board the Infinity Train to confront the Lower Rank One demon, Akaza.',
      type: 'MOVIE',
      format: AnimeFormat.MOVIE,
      status: 'completed',
      releaseDate: '2020-10-16T00:00:00.000Z',
      seasonYear: 2020,
      totalEpisodes: 1,
      averageRating: 8.7,
      source: AnimeSource.MANGA,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: ufotable.id,
      genreIds: [action.id, supernatural.id, adventure.id],
      tagIds: [shonen.id],
      seasons: [
        { title: 'The Movie', order: 1, seasonPeriod: SeasonPeriod.FALL, seasonYear: 2020, episodeCount: 1 },
      ],
      episodeDuration: 7200,
      franchiseOf: { fromTitle: 'Demon Slayer: Kimetsu no Yaiba', order: 1 },
    },
    {
      title: 'Demon Slayer: Kimetsu no Yaiba Infinity Castle (Movie)',
      synopsis:
        'The Demon Slayer Corps launches an all-out assault on the Infinity Castle, Muzan Kibutsuji\'s stronghold, in a battle for the fate of the world.',
      type: 'MOVIE',
      format: AnimeFormat.MOVIE,
      status: 'completed',
      releaseDate: '2025-07-18T00:00:00.000Z',
      seasonYear: 2025,
      totalEpisodes: 1,
      averageRating: 8.8,
      source: AnimeSource.MANGA,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: ufotable.id,
      genreIds: [action.id, supernatural.id, adventure.id],
      tagIds: [shonen.id],
      seasons: [
        { title: 'The Movie', order: 1, seasonPeriod: SeasonPeriod.SUMMER, seasonYear: 2025, episodeCount: 1 },
      ],
      episodeDuration: 7800,
      franchiseOf: { fromTitle: 'Demon Slayer: Kimetsu no Yaiba', order: 2 },
    },

    // ─── Multi-season TV with a movie in the middle ─────────────────────
    {
      title: 'Jujutsu Kaisen',
      synopsis:
        'A high school boy swallows a cursed talisman and becomes the vessel of a powerful curse, forcing him into a secret society of Jujutsu sorcerers.',
      type: 'TV',
      format: AnimeFormat.TV,
      status: 'ongoing',
      releaseDate: '2020-10-03T00:00:00.000Z',
      seasonYear: 2020,
      totalEpisodes: 47,
      averageRating: 8.7,
      source: AnimeSource.MANGA,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: mappa.id,
      genreIds: [action.id, supernatural.id, drama.id],
      tagIds: [shonen.id],
      seasons: [
        { title: null, order: 1, seasonPeriod: SeasonPeriod.FALL, seasonYear: 2020, episodeCount: 24 },
        { title: 'Second Season', order: 2, seasonPeriod: SeasonPeriod.SUMMER, seasonYear: 2023, episodeCount: 23 },
      ],
    },
    {
      title: 'Jujutsu Kaisen 0 (Movie)',
      synopsis:
        'Yuta Okkotsu is haunted by the vengeful spirit of his childhood friend and enrolls at Tokyo Metropolitan Curse Technical College to learn sorcery.',
      type: 'MOVIE',
      format: AnimeFormat.MOVIE,
      status: 'completed',
      releaseDate: '2021-12-24T00:00:00.000Z',
      seasonYear: 2021,
      totalEpisodes: 1,
      averageRating: 8.9,
      source: AnimeSource.MANGA,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: mappa.id,
      genreIds: [action.id, supernatural.id, drama.id],
      tagIds: [shonen.id],
      seasons: [
        { title: 'The Movie', order: 1, seasonPeriod: SeasonPeriod.WINTER, seasonYear: 2021, episodeCount: 1 },
      ],
      episodeDuration: 8400,
      franchiseOf: { fromTitle: 'Jujutsu Kaisen', order: 1 },
    },

    // ─── Single-season TV with a movie ──────────────────────────────────
    {
      title: 'Chainsaw Man',
      synopsis:
        'A down-on-his-luck young man fuses with the Chainsaw Devil and joins the Public Safety Bureau as a devil hunter.',
      type: 'TV',
      format: AnimeFormat.TV,
      status: 'ongoing',
      releaseDate: '2022-10-11T00:00:00.000Z',
      seasonYear: 2022,
      totalEpisodes: 12,
      averageRating: 8.4,
      source: AnimeSource.MANGA,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: mappa.id,
      genreIds: [action.id, supernatural.id, horror.id],
      tagIds: [shonen.id],
      seasons: [
        { title: null, order: 1, seasonPeriod: SeasonPeriod.FALL, seasonYear: 2022, episodeCount: 12 },
      ],
    },
    {
      title: 'Chainsaw Man – The Reze Arc (Movie)',
      synopsis:
        'Denji falls for the mysterious Reze and the two share a brief, strange romance — until she reveals she is a bomb and a killer.',
      type: 'MOVIE',
      format: AnimeFormat.MOVIE,
      status: 'completed',
      releaseDate: '2025-10-24T00:00:00.000Z',
      seasonYear: 2025,
      totalEpisodes: 1,
      averageRating: 8.6,
      source: AnimeSource.MANGA,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: mappa.id,
      genreIds: [action.id, supernatural.id, horror.id],
      tagIds: [shonen.id],
      seasons: [
        { title: 'The Movie', order: 1, seasonPeriod: SeasonPeriod.FALL, seasonYear: 2025, episodeCount: 1 },
      ],
      episodeDuration: 6600,
      franchiseOf: { fromTitle: 'Chainsaw Man', order: 1 },
    },

    // ─── Big four-season epic ───────────────────────────────────────────
    {
      title: 'Attack on Titan',
      synopsis:
        'After his hometown is destroyed, young Eren Yeager vows to wipe out the giant humanoid Titans that brought humanity to the brink of extinction.',
      type: 'TV',
      format: AnimeFormat.TV,
      status: 'completed',
      releaseDate: '2013-04-08T00:00:00.000Z',
      seasonYear: 2013,
      totalEpisodes: 89,
      averageRating: 9.0,
      source: AnimeSource.MANGA,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: wit.id,
      genreIds: [action.id, adventure.id, drama.id],
      tagIds: [shonen.id, military.id],
      seasons: [
        { title: null, order: 1, seasonPeriod: SeasonPeriod.SPRING, seasonYear: 2013, episodeCount: 25 },
        { title: 'Season 2', order: 2, seasonPeriod: SeasonPeriod.SPRING, seasonYear: 2017, episodeCount: 12 },
        { title: 'Season 3', order: 3, seasonPeriod: SeasonPeriod.SUMMER, seasonYear: 2018, episodeCount: 22 },
        { title: 'Final Season', order: 4, seasonPeriod: SeasonPeriod.FALL, seasonYear: 2020, episodeCount: 30 },
      ],
    },

    // ─── Two-part family comedy ─────────────────────────────────────────
    {
      title: 'Spy x Family',
      synopsis:
        'A spy, an assassin and a telepath form a fake family to complete their missions — without anyone knowing each other\'s secret.',
      type: 'TV',
      format: AnimeFormat.TV,
      status: 'ongoing',
      releaseDate: '2022-04-09T00:00:00.000Z',
      seasonYear: 2022,
      totalEpisodes: 24,
      averageRating: 8.5,
      source: AnimeSource.MANGA,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: wit.id,
      genreIds: [action.id, comedy.id, sliceOfLife.id],
      tagIds: [school.id, shonen.id],
      seasons: [
        { title: null, order: 1, seasonPeriod: SeasonPeriod.SPRING, seasonYear: 2022, episodeCount: 12 },
        { title: 'Season 2', order: 2, seasonPeriod: SeasonPeriod.SPRING, seasonYear: 2023, episodeCount: 12 },
      ],
    },

    // ─── Single-season hidden gem ───────────────────────────────────────
    {
      title: 'Frieren: Beyond Journey\'s End',
      synopsis:
        'An elf mage begins to understand the meaning of life after the death of her companions, as she embarks on a new journey to the land of souls.',
      type: 'TV',
      format: AnimeFormat.TV,
      status: 'ongoing',
      releaseDate: '2023-09-29T00:00:00.000Z',
      seasonYear: 2023,
      totalEpisodes: 40, // 28 aired + season 2 announced
      averageRating: 9.0,
      source: AnimeSource.MANGA,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: madhouse.id,
      genreIds: [adventure.id, fantasy.id, supernatural.id],
      tagIds: [seinen.id],
      seasons: [
        { title: null, order: 1, seasonPeriod: SeasonPeriod.FALL, seasonYear: 2023, episodeCount: 28 },
        { title: 'Beyond the Journey\'s End', order: 2, seasonPeriod: SeasonPeriod.FALL, seasonYear: 2026, episodeCount: 0 },
      ],
    },

    // ─── Two-season idol drama ──────────────────────────────────────────
    {
      title: 'Oshi no Ko',
      synopsis:
        'A boy who idolizes an idol is reincarnated as her son, entangled in the glittering and brutal world of show business.',
      type: 'TV',
      format: AnimeFormat.TV,
      status: 'ongoing',
      releaseDate: '2023-04-12T00:00:00.000Z',
      seasonYear: 2023,
      totalEpisodes: 22,
      averageRating: 8.7,
      source: AnimeSource.MANGA,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: a1.id,
      genreIds: [drama.id, thriller.id],
      tagIds: [seinen.id],
      seasons: [
        { title: null, order: 1, seasonPeriod: SeasonPeriod.SPRING, seasonYear: 2023, episodeCount: 11 },
        { title: 'Second Season', order: 2, seasonPeriod: SeasonPeriod.SUMMER, seasonYear: 2024, episodeCount: 11 },
      ],
    },

    // ─── Rise of the weakest hunter ─────────────────────────────────────
    {
      title: 'Solo Leveling',
      synopsis:
        'In a world where hunters battle monsters from portals, the weakest hunter wakes a mysterious power that lets him level up without limits.',
      type: 'TV',
      format: AnimeFormat.TV,
      status: 'ongoing',
      releaseDate: '2024-01-07T00:00:00.000Z',
      seasonYear: 2024,
      totalEpisodes: 25,
      averageRating: 8.3,
      source: AnimeSource.WEB_NOVEL,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: a1.id,
      genreIds: [action.id, adventure.id, fantasy.id],
      tagIds: [isekai.id, shonen.id],
      seasons: [
        { title: null, order: 1, seasonPeriod: SeasonPeriod.WINTER, seasonYear: 2024, episodeCount: 12 },
        { title: 'Arise from the Shadow', order: 2, seasonPeriod: SeasonPeriod.WINTER, seasonYear: 2025, episodeCount: 13 },
      ],
    },

    // ─── Psychic comedy, two seasons ────────────────────────────────────
    {
      title: 'Mob Psycho 100',
      synopsis:
        'A psychic boy tries to live a normal life and keep his overwhelming power under control — until it starts bursting out.',
      type: 'TV',
      format: AnimeFormat.TV,
      status: 'completed',
      releaseDate: '2016-08-09T00:00:00.000Z',
      seasonYear: 2016,
      totalEpisodes: 25,
      averageRating: 8.8,
      source: AnimeSource.WEB_NOVEL,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: bones.id,
      genreIds: [action.id, comedy.id, supernatural.id],
      tagIds: [shonen.id],
      seasons: [
        { title: null, order: 1, seasonPeriod: SeasonPeriod.SUMMER, seasonYear: 2016, episodeCount: 12 },
        { title: 'II', order: 2, seasonPeriod: SeasonPeriod.SPRING, seasonYear: 2019, episodeCount: 13 },
      ],
    },

    // ─── Classic single-season thrillers ────────────────────────────────
    {
      title: 'Death Note',
      synopsis:
        'A student discovers a supernatural notebook that kills anyone whose name and face he writes in it — and the world\'s greatest detective takes the case.',
      type: 'TV',
      format: AnimeFormat.TV,
      status: 'completed',
      releaseDate: '2006-10-04T00:00:00.000Z',
      seasonYear: 2006,
      totalEpisodes: 37,
      averageRating: 8.9,
      source: AnimeSource.MANGA,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: madhouse.id,
      genreIds: [drama.id, mystery.id, thriller.id],
      tagIds: [seinen.id],
      seasons: [
        { title: null, order: 1, seasonPeriod: SeasonPeriod.FALL, seasonYear: 2006, episodeCount: 37 },
      ],
    },
    {
      title: "Steins;Gate",
      synopsis:
        'A self-proclaimed mad scientist and his friends send messages into the past — and accidentally alter the course of history in ways they cannot undo.',
      type: 'TV',
      format: AnimeFormat.TV,
      status: 'completed',
      releaseDate: '2011-04-26T00:00:00.000Z',
      seasonYear: 2011,
      totalEpisodes: 24,
      averageRating: 9.1,
      source: AnimeSource.VISUAL_NOVEL,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: madhouse.id,
      genreIds: [scifi.id, mystery.id, drama.id],
      tagIds: [seinen.id],
      seasons: [
        { title: null, order: 1, seasonPeriod: SeasonPeriod.SPRING, seasonYear: 2011, episodeCount: 24 },
      ],
    },

    // ─── Standalone movie ───────────────────────────────────────────────
    {
      title: 'Suzume',
      synopsis:
        'A girl meets a boy closing supernatural doors across Japan — until one day she finds the door locked, and more than wind starts coming through.',
      type: 'MOVIE',
      format: AnimeFormat.MOVIE,
      status: 'completed',
      releaseDate: '2022-11-11T00:00:00.000Z',
      seasonYear: 2022,
      totalEpisodes: 1,
      averageRating: 7.8,
      source: AnimeSource.ORIGINAL,
      countryOfOrigin: CountryOfOrigin.JAPAN,
      isPublished: true,
      studioId: comixWave.id,
      genreIds: [drama.id, adventure.id],
      tagIds: [seinen.id],
      seasons: [
        { title: 'The Movie', order: 1, seasonPeriod: SeasonPeriod.FALL, seasonYear: 2022, episodeCount: 1 },
      ],
      episodeDuration: 6600,
    },
  ];

  const created: Record<string, string> = {};

  for (const data of animeSeeds) {
    const { genreIds, tagIds, seasons, studioId, franchiseOf, episodeDuration, ...animeFields } =
      data;

    const anime = await prisma.anime.create({
      data: {
        ...animeFields,
        releaseDate: animeFields.releaseDate ? new Date(animeFields.releaseDate) : null,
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
    created[anime.title] = anime.id;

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
        ? ProcessingStatus.COMPLETED
        : ProcessingStatus.PENDING;

      await createEpisodes(
        season.id,
        seasonData.episodeCount,
        epStatus,
        data.isPublished,
        episodeDuration ?? 1440,
        seasonData.episodeCount === 1 ? data.title : undefined,
      );
    }

    console.log(
      `Created anime: ${anime.title} (${anime.format}, ${anime.source}, ${anime.seasonYear})`,
    );
  }

  // Wire franchise relations: series --MOVIE--> movie
  for (const data of animeSeeds) {
    if (!data.franchiseOf) continue;
    const fromId = created[data.franchiseOf.fromTitle];
    const toId = created[data.title];
    if (!fromId || !toId) {
      console.warn(`Skipping relation: franchise entry not created (${data.title})`);
      continue;
    }
    await prisma.animeRelation.create({
      data: {
        animeId: fromId,
        relatedAnimeId: toId,
        relation: RelationType.MOVIE,
        order: data.franchiseOf.order,
      },
    });
    console.log(
      `Related: ${data.franchiseOf.fromTitle} --MOVIE ${data.franchiseOf.order}--> ${data.title}`,
    );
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
