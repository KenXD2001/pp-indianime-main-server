# PP Indianime — Main Server

Backend API for PP Indianime: catalog (anime, seasons, episodes, genres,
studios, tags), auth (JWT access/refresh), streaming/playback tokens,
watch history, and admin operations.

## Getting started

```bash
npm install
cp .env.example .env        # set DATABASE_URL, Redis, storage, secrets
npm run db:generate         # prisma generate
npx prisma migrate deploy   # apply migrations
npm run start:dev           # watch mode on http://localhost:8081
```

Requires PostgreSQL (local default `pp_indianime_local`) and Redis on
`localhost:6379`. Swagger docs: `http://localhost:8081/api/docs`.

## Scripts

| Command             | Description                              |
| ------------------- | ---------------------------------------- |
| `npm run start`     | Single run (no watch)                    |
| `npm run start:dev` | Watch mode                               |
| `npm run start:prod`| Run the committed build (`dist/main.js`) |
| `npm run build`     | nest build (emits `dist/main.js`)        |
| `npm run lint`      | ESLint with --fix                        |
| `npm run db:seed`   | Seed the database                        |

## Catalog model

Each catalog entry is a self-contained, watchable unit, mirroring how
AniWaves organizes its catalog:

- **Anime** — one entry per *season / part*, not per franchise. Formats:
  `TV`, `MOVIE`, `OVA`, `ONA`, `SPECIAL`, `MUSIC`. A single-season show is
  one entry with one season; a multi-season show is several entries.
- **Season** — belongs to one anime, holds its own episodes (and per-season
  poster/trailer/metadata). Multi-season shows add seasons in watch order.
  Single-part movies use a single season (create one season named e.g.
  "The Movie" and put the parts/segments in as episodes).
- **Episode** — numbered per season. Movies with multiple parts are just
  episodes ("Part 1", "Part 2", ...).
- **AnimeRelation** — links entries within a franchise into a chronological
  chain. Directional (`animeId` -> `relatedAnimeId`) and ordered by `order`.
  The relation type describes what the *related* entry is to this one
  (`SEQUEL`, `PREQUEL`, `MOVIE`, `SIDE_STORY`, `OVA`, `ONA`, `SPECIAL`,
  `SPIN_OFF`, `SUMMARY`, `OTHER`). The anime detail API merges outgoing and
  reverse relations so the UI can render the chain in watch order;
  `PUT /api/v1/anime/:id/relations` (admin) replaces an entry's outgoing set.
- The detail page shows the chain as "Related"; movies are first-class
  entries with their own pages, episodes, posters and metadata.

The stock NestJS README follows below for reference.

---

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
