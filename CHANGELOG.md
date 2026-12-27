# Changelog

All notable changes to `@lgerma/nestjs-doorkeeper` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.3] - 2026-12-27

### Security
- Fixed a regular expression denial of service (ReDoS) in `deviceFrom`. A crafted `User-Agent` header could block the Node.js process for many seconds, without authentication, through the built-in `register`, `login` and `refresh` routes. All users should upgrade. Reported by F1Security Team HLML (@HLMLSAMDO)

### Added
- `SECURITY.md` with instructions for reporting vulnerabilities privately
- `npm test` script with regression tests for device parsing

---

## [1.0.2] - 2026-04-07

### Added
- Exported `SessionService` from the root package entry point
- Exported `deviceFrom` helper and `DeviceInfo` type from the root package — useful when building custom auth flows with `AuthService` directly
- `mountController` option on `AuthModule.forRoot` / `forRootAsync` — set to `false` to disable the built-in `AuthController` and handle routes yourself via `AuthService`

### Changed
- `deviceFrom` extracted from a private controller method into a standalone utility in `device-parser.util.ts`, replacing the internal private method
- Controller request parameters typed with explicit interfaces instead of `any`

---

## [1.0.1] - 2026-03-16

### Added
- Exported `Public`, `CurrentUser`, `JwtAuthGuard`, `RefreshGuard`, `UserEntity`, `SessionEntity` from the root package entry point

---

## [1.0.0] - 2026-03-16

First stable release.

### Added
- Full authentication flow: `register`, `login`, `logout`, `logoutAll`
- JWT access tokens + opaque refresh tokens with session rotation
- `AuthModule.forRoot()` and `forRootAsync()` with configurable `tablePrefix`, `routePrefix`, `currentUser` mode, and JWT options
- `TypeOrmAdapter` with `UserRepository` and `SessionRepository`
- `JwtAuthGuard`, `RefreshGuard`, `@Public()`, `@CurrentUser()` decorators
- Device and browser detection (iOS, Android, Windows, macOS, Linux)
- `npx @lgerma/nestjs-doorkeeper init` CLI — detects ORM, generates TypeORM migration
- Migration uses `gen_random_uuid()` (PostgreSQL 13+, no extension required)
- Supports NestJS 10 and 11, TypeORM adapter only

---

## [1.0.0-rc.6] - 2026-03-16

### Fixed
- Added explicit `@Inject()` decorators to all constructor parameters across `AuthController`, `JwtAuthGuard`, `AuthService`, `SessionService`, and `TokenService` — ensures reliable dependency injection when the library is used as a compiled package

---

## [1.0.0-rc.5] - 2026-03-16

### Fixed
- Removed `TypeOrmModule.forFeature()` from `AuthModule` — it caused NestJS to hang during bootstrap due to a conflict with `applyTablePrefix` metadata mutation. The `TypeOrmAdapter` uses `dataSource.getRepository()` directly so it was never needed.

---

## [1.0.0-rc.4] - 2026-03-16

### Fixed
- Removed `TypeOrmModule.forFeature()` from `AuthModule` — it caused NestJS to hang during bootstrap due to a conflict with `applyTablePrefix` metadata mutation. The `TypeOrmAdapter` uses `dataSource.getRepository()` directly so it was never needed.

---

## [1.0.0-rc.3] - 2026-03-16

### Fixed
- Added `@nestjs/typeorm` to `peerDependencies` (required by `AuthModule`)

---

## [1.0.0-rc.2] - 2026-03-16

### Fixed
- Migration generator now uses `gen_random_uuid()` instead of `uuid_generate_v4()` (no `uuid-ossp` extension required)
- TypeORM entity columns now have explicit `type` definitions to avoid `ColumnTypeUndefinedError` in consuming projects

---

## [1.0.0-rc.1] - 2026-03-16

First release candidate. Core authentication features are complete and working.

### Added
- `AuthModule.forRoot()` and `forRootAsync()` with configurable `tablePrefix`, `routePrefix`, `currentUser` mode, and JWT options
- JWT access token generation and verification via `@nestjs/jwt`
- Opaque refresh token generation with session rotation (delete old, create new)
- `SessionService` — create, rotate, revoke, list sessions
- `AuthService` — `register`, `login`, `logout`, `logoutAll`
- `TokenService` — sign/verify access tokens, generate refresh tokens
- `TypeOrmAdapter` with `UserRepository` and `SessionRepository`
- `applyTablePrefix()` — runtime TypeORM table name override via `getMetadataArgsStorage()`
- `JwtAuthGuard` with `@Public()` bypass and three `CurrentUserMode` options (`subset`, `payload`, `entity`)
- `RefreshGuard` — extracts and validates refresh token from request body
- `@CurrentUser()` param decorator
- `AuthController` with `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `POST /auth/refresh`
- Runtime route prefix override via `Reflect.defineMetadata`
- Device and browser detection utility (`parseDevice`) — supports iOS, Android, Windows, macOS, Linux
- `parseTtlMs` / `parseTtlDate` TTL utilities
- `npx @lgerma/nestjs-doorkeeper init` CLI command — detects ORM, prompts for config, generates TypeORM migration
- TypeORM migration generator using `gen_random_uuid()` (PostgreSQL 13+, no extension required)
- CLI auto-detects `migrations/` subfolder location relative to `data-source.ts`

### Notes
- Requires PostgreSQL 13+ for `gen_random_uuid()`
- Supports NestJS 10 and 11
- TypeORM is the only supported adapter in this release
