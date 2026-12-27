# Security Policy

## Supported Versions

Security fixes are released for the latest stable `1.x` version only. Fixes are not backported to older or pre-release versions (`-rc`, `-next`), so please upgrade to the latest release.

| Version               | Supported |
| --------------------- | --------- |
| Latest `1.x` release  | Yes       |
| Older `1.x` releases  | No        |
| Pre-release versions  | No        |

## Reporting a Vulnerability

Please **do not** report security vulnerabilities in public issues, pull requests, or discussions.

Report them privately through GitHub: [open a private vulnerability report](https://github.com/LGerMa/nestjs-doorkeeper/security/advisories/new).

If possible, include:

- The affected version(s) of `@lgerma/nestjs-doorkeeper`
- The impact, and what an attacker needs in order to exploit it
- Steps to reproduce, or a minimal proof of concept
- Your Node.js and NestJS versions
- A suggested fix, if you have one
- The name or handle you would like to be credited with

## What to Expect

This project is maintained by one person, so these are targets rather than guarantees:

- **Within 7 days:** acknowledgement of your report
- **Within 14 days:** an initial assessment of whether the issue is confirmed, and its severity
- **After confirmation:** a fix developed privately and published to npm as soon as practical

Once a fix is available, a GitHub Security Advisory will be published, with a CVE requested where appropriate. Reporters are credited unless they prefer to remain anonymous.

Please keep the details private until the fix has been released.

## Scope

This policy covers the code in this repository and the published `@lgerma/nestjs-doorkeeper` package.

Vulnerabilities in dependencies such as NestJS, TypeORM, or bcrypt should be reported to those projects, unless the problem is caused by how this library uses them.
