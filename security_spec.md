# Firestore Security Specification (`users/{userId}`)

## 1. Data Invariants
1. Every document in `/users/{userId}` is keyed strictly by the authenticated user's `request.auth.uid` matching `^[a-zA-Z0-9_\-]+$` (`<= 128` chars).
2. Unauthenticated or unverified-email requests cannot read, create, update, or delete any document.
3. On initial registration (`create`), `role` MUST equal `'student'`, `createdAt` MUST equal `request.time`, and only the 6 blueprint fields (`role`, `displayName`, `email`, `cohortId`, `language`, `createdAt`) may exist.
4. `createdAt` and `email` are immutable after creation; `role` and `cohortId` may only be modified by an admin (`isAdmin()`).
5. Cross-user PII (`email`, `displayName`) is never readable via collection `list` or by non-owner non-admin users.

## 2. Adversarial ("Dirty Dozen") Payloads Rejected (`PERMISSION_DENIED`)
1. Unauthenticated `get` on `/users/uid123`.
2. Authenticated non-owner `get` on `/users/otherUid` (PII isolation).
3. Any `list` query on `/users` (collection enumeration blocked).
4. Unverified email (`email_verified: false`) attempting `create` on `/users/{uid}`, even matching admin email.
5. Self-assigned privilege escalation on `create`: `{ role: 'admin', displayName: 'A', email: 'a@b.com', cohortId: null, language: 'af', createdAt: request.time }`.
6. Shadow/ghost field on `create`: `{ ..., isVerified: true }`.
7. Client-forged `createdAt` timestamp not equal to `request.time`.
8. Oversized `displayName` (`> 120` chars) or oversized `userId` (`> 128` chars).
9. Invalid `language` value (e.g. `'zu'`) or invalid `cohortId` characters (e.g. `'../admin'`).
10. Non-admin owner attempting to update `role` to `'admin'` or `'supervisor'`.
11. Update attempting to mutate immutable `createdAt` or `email`.
12. Any client `delete` on `/users/{uid}`.
