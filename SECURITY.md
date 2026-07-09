# Security Policy

## Public repository rule

This repository must remain safe for public use. Do not commit secrets, credentials, customer data, private project logs, raw production configuration, private screenshots, or private URLs.

## If a secret is committed

1. Revoke or rotate the secret immediately.
2. Remove it from the current tree.
3. Treat git history as potentially exposed.
4. Follow GitHub's documented sensitive-data removal process if history cleanup is required.
5. Add a prevention rule, checklist item, or `.gitignore` update so the same leak does not repeat.

## Reporting

Open a private security advisory or contact the repository owner if you find exposed credentials, private data, unsafe automation, or rules that could cause production damage.
