# Public Repo Safety Checklist

Pass every item before commit or push.

## Files

- [ ] Only intentional files are included.
- [ ] No `.env` or `.env.*` files are included.
- [ ] No private keys, certificates, tokens, cookies, or credentials are included.
- [ ] No logs, HAR files, traces, screenshots, videos, or browser artifacts are included unless scrubbed and intentional.
- [ ] No private project code was copied into this public repo.
- [ ] No private URLs, internal hostnames, customer names, or personal data are included.
- [ ] `.gitignore` covers dependencies, secrets, logs, test artifacts, browser artifacts, and builds.

## Content

- [ ] Example domains are placeholders or intentionally public.
- [ ] Example secrets are impossible placeholders, not realistic secret formats.
- [ ] Source citations are public.
- [ ] License is intentional.
- [ ] README clearly describes public purpose.

## Git

- [ ] Staged diff was reviewed.
- [ ] Secret-like strings were searched.
- [ ] Initial commit does not include generated junk.
- [ ] If a secret was found, it was revoked or rotated before any history cleanup.
