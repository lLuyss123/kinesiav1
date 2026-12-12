// Verification test specification for KINESIA Firestore Security Rules
// Designed for @firebase/rules-unit-testing against the Dirty Dozen payloads in security_spec.md

export const dirtyDozenCases = [
  { name: '1. Unauthenticated create on /users/alice', path: 'users/alice', op: 'create', auth: null, expectDenied: true },
  { name: '2. Unverified email write on /users/alice', path: 'users/alice', op: 'create', auth: { uid: 'alice', email_verified: false }, expectDenied: true },
  { name: '3. Cross-user read (IDOR) /users/bob as alice', path: 'users/bob', op: 'get', auth: { uid: 'alice', email_verified: true }, expectDenied: true },
  { name: '4. Cross-user list on /users as alice', path: 'users', op: 'list', auth: { uid: 'alice', email_verified: true }, expectDenied: true },
  { name: '5. Identity spoofing uid != auth.uid', path: 'users/alice', op: 'create', auth: { uid: 'alice', email_verified: true }, payload: { uid: 'bob' }, expectDenied: true },
  { name: '6. Shadow field isAdmin: true', path: 'users/alice', op: 'create', auth: { uid: 'alice', email_verified: true }, payload: { uid: 'alice', isAdmin: true }, expectDenied: true },
  { name: '7. Client-forged createdAt timestamp', path: 'users/alice', op: 'create', auth: { uid: 'alice', email_verified: true }, payload: { createdAt: '2020-01-01T00:00:00Z' }, expectDenied: true },
  { name: '8. Immutable uid/createdAt mutation on update', path: 'users/alice', op: 'update', auth: { uid: 'alice', email_verified: true }, payload: { uid: 'bob' }, expectDenied: true },
  { name: '9. Oversized displayName (>80 chars)', path: 'users/alice', op: 'update', auth: { uid: 'alice', email_verified: true }, payload: { displayName: 'A'.repeat(200) }, expectDenied: true },
  { name: '10. Array overflow (>20 completedLessonIds)', path: 'users/alice', op: 'update', auth: { uid: 'alice', email_verified: true }, payload: { completedLessonIds: Array.from({ length: 25 }, (_, i) => `l${i}`) }, expectDenied: true },
  { name: '11. Orphaned gameSession without parent /users/alice', path: 'users/alice/gameSessions/s1', op: 'create', auth: { uid: 'alice', email_verified: true }, expectDenied: true },
  { name: '12. Retroactive update on immutable gameSession', path: 'users/alice/gameSessions/s1', op: 'update', auth: { uid: 'alice', email_verified: true }, payload: { xpEarned: 99999 }, expectDenied: true },
];
