# Security Specification — ছোটদের খেলা (Firestore Rules TDD)

## 1. Data Invariants
1. **No PII in Public Collections**: Neither `leaderboard` nor `presence` stores email, phone, address, or profile photo URLs.
2. **Owner-Only Mutations**: A signed-in verified Google user (`request.auth.uid`) can ONLY create, update, or delete their own document (`userId == request.auth.uid`) in `leaderboard/{userId}` and `presence/{userId}`.
3. **Immutable Identity & Creation Timestamp**: `ownerUid` and `createdAt` can never change on update.
4. **Server Timestamps Only**: `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
5. **Strict Numeric & String Bounds**: `displayName` must be 1–40 chars; `totalStars` 0–1,000,000; `bestSession` 0–100,000; `unlockedCount` 0–100. No extra shadow fields allowed (`hasOnly`).

## 2. The "Dirty Dozen" Attack Payloads (All Must Be Denied)
1. **Identity Spoof (Create Leaderboard)**: Authenticated as `alice`, create `/leaderboard/bob` with `ownerUid: 'bob'`.
2. **Shadow Field Injection (Create Leaderboard)**: Add extra `isAdmin: true` field on create.
3. **Unverified Email Write**: Attempt write with `token.email_verified == false`.
4. **Negative Stars Poisoning**: Update `totalStars: -50`.
5. **Huge String Poisoning**: Set `displayName` to a 500-char string.
6. **Client Timestamp Spoof**: Provide a custom client `updatedAt` instead of `request.time`.
7. **Mutate Another User's Score**: As `alice`, update `/leaderboard/bob`.
8. **Mutate Immutable `createdAt`**: Update `createdAt` alongside `totalStars`.
9. **ID Poisoning**: Create `/leaderboard/bad$id!!` with invalid characters.
10. **Presence Spoof**: As `alice`, write `/presence/bob`.
11. **Unscoped Presence List**: Query `/presence` without `where('active', '==', true)`.
12. **Unauthenticated Write**: Create leaderboard entry with `request.auth == null`.
