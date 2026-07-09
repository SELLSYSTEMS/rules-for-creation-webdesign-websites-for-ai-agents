# Public Repository Safety

Public repositories require strict hygiene. Assume every committed byte can be read, indexed, copied, and archived.

## Never commit

- `.env` files.
- API keys, tokens, secrets, credentials, cookies, SSH keys, certificates, or private keys.
- Database dumps.
- Production logs.
- Private customer data.
- Internal screenshots.
- Browser traces or HAR files with headers or cookies.
- Private domains or URLs unless intentionally public.
- Raw server configs copied from production.
- Temporary generated files.

## Safe initialization flow

For a new public rules repository:

1. Create a clean directory dedicated to the repo.
2. Add only intentional documentation and templates.
3. Add `.gitignore` before any generated work.
4. Avoid copying files from active client or production projects.
5. Scan for secret-like strings before first commit.
6. Commit once with a clear initial message.
7. Push only after public-safety review.

## Secret prevention

Use:

- `.gitignore` for local and generated files.
- Environment variables for local secrets.
- Secret managers for deployments.
- Pre-commit scanners such as gitleaks or equivalent when available.
- Manual review of staged files.

## If something sensitive appears

If a secret or private detail appears in a public repo:

- Revoke or rotate the secret first.
- Remove the current file content.
- Consider history cleanup using GitHub's guidance.
- Review forks, clones, caches, and CI logs as possible exposure surfaces.
- Add a prevention rule.

## Public examples rule

When writing examples:

- Use placeholder domains such as `example.com`.
- Use fake keys such as `REPLACE_WITH_SECRET`, never realistic key formats.
- Use synthetic users and companies.
- Do not include real customer names unless licensed and intended.
