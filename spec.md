# Portfolio Pro

## Current State
The admin panel at /admin uses Internet Identity (ICP) for authentication, then checks if the caller is admin via `isCallerAdmin()` on the backend. The admin token is injected by the Caffeine dashboard into the URL. When users open the URL directly (not from the dashboard), they get "Access Denied" because the token is missing.

## Requested Changes (Diff)

### Add
- A simple password-based admin login on the frontend. The admin password is stored as a constant in the frontend config and checked locally (no backend call needed).
- A new admin login form that asks for a password and grants access if it matches.

### Modify
- AdminPanel.tsx: Replace the Internet Identity + token-based flow with a password-based login. Store auth state in sessionStorage so it persists on refresh. The password will be `Cyberz777` (the user's name/brand).
- Remove dependency on `useIsAdmin`, `useInternetIdentity` for access gating — the admin panel just checks a local password match.

### Remove
- The "Access Denied" / token input screen.
- The "Open from Caffeine Dashboard" redirect logic from the admin page.

## Implementation Plan
1. Update AdminPanel.tsx to show a password input form when not authenticated.
2. On correct password, store `adminAuthenticated=true` in sessionStorage and show the admin tabs.
3. Password: `Cyberz777` (hardcoded in the component).
4. Keep the existing admin tab content (PortfolioInfoTab, ProjectsTab, etc.) unchanged.
5. The backend actor still runs with Internet Identity for actual data mutations — the password just gates the UI.
