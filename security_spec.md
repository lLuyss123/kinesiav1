# Security Specification — KINESIA Firestore Rules

## 1. Data Invariants
1. **Owner-Only Profile Isolation**: A `/users/{userId}` document may only be read, created, updated, or deleted when `request.auth != null`, `request.auth.token.email_verified == true`, and `request.auth.uid == userId`. No PII (`email`, `phone`, `address`) is stored in `/users/{userId}`.
2. **Strict Schema & Bounds**: Every string (`uid`, `displayName`, `initials`) and array (`completedLessonIds`, `practicedSignIds`, `badges`) is strictly bounded in length and type-checked. No extra/shadow fields are allowed (`keys().hasOnly(...)`).
3. **Immutable Ownership & Creation Time**: `uid` and `createdAt` must equal `request.auth.uid` and `request.time` at creation and must remain immutable on every update. `updatedAt` must equal `request.time`.
4. **Master Gate on Subcollection (`gameSessions`)**: A `/users/{userId}/gameSessions/{sessionId}` document cannot exist unless its parent `/users/{userId}` document exists (`exists(...)`), and only the verified owner (`request.auth.uid == userId`) can create, read, or delete sessions. Game sessions are immutable once recorded (`allow update: if false`).
5. **Path Hardening**: All path parameters (`userId`, `sessionId`) must pass `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Create**: Unauthenticated user attempts to create `/users/user123`.
2. **Unverified Email Write**: Authenticated user with `email_verified: false` attempts to write `/users/user123`.
3. **Cross-User Read (IDOR)**: Authenticated user `alice` attempts `get` on `/users/bob`.
4. **Cross-User List Scraping**: Authenticated user `alice` attempts `list` on `/users` collection.
5. **Identity Spoofing on Create**: User `alice` creates `/users/alice` with `uid: "bob"`.
6. **Shadow / Ghost Field Injection**: User `alice` creates `/users/alice` with extra field `isAdmin: true` or `role: "superadmin"`.
7. **Timestamp Forgery**: User `alice` creates `/users/alice` with client-forged `createdAt` not equal to `request.time`.
8. **Immutable Field Tampering**: User `alice` updates `/users/alice` changing `uid` or `createdAt`.
9. **Resource Exhaustion (1MB DisplayName)**: User `alice` updates `displayName` to a 500-char string (`> 80`).
10. **Array Overflow**: User `alice` updates `completedLessonIds` with 25 items (`> 20`) or non-string first element.
11. **Orphaned Subcollection Write**: User `alice` creates `/users/alice/gameSessions/sess1` before `/users/alice` exists.
12. **GameSession Mutation**: User `alice` attempts `update` on `/users/alice/gameSessions/sess1` to inflate `xpEarned` retroactively.
