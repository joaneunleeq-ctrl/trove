# Trove

Shared iPhone and web experience for managing pet and kid profiles, organized by age milestones and selective caregiver sharing.

## Stack

- Expo React Native app for iPhone and web from one codebase
- TypeScript shared models
- AsyncStorage local persistence
- Optional Node JSON backend in `server/index.mjs`

## Run

```bash
npm install
npm run web
```

For iPhone in Expo:

```bash
npm run ios
```

Optional backend:

```bash
npm run server
```

## Included product decisions

- Dedicated screens: Home, Authentication, Account, Profiles, Create Profile, Profile Editor, Share Profile, Permissions, Shop
- Age milestone partitioning from 1 month through current age, then yearly up to 120 years max
- Private personal memories excluded from sharing
- Share preview renders text as SVG image cards for email-safe image content
- Shop recommendations mapped from profile favorites with affiliate disclaimers

## Branding note

The user requested Disney-like branding. This implementation uses an original whimsical mascot treatment instead of copying a living studio's signature style.
