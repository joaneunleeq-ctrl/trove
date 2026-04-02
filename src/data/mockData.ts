import { createEmptyAgeEntry, getMilestones } from "../lib/age";
import { Profile, TroveState } from "../types";

function buildStarterTimeline(birthdate: string) {
  return getMilestones(birthdate).reduce<Record<string, ReturnType<typeof createEmptyAgeEntry>>>((acc, milestone) => {
    acc[milestone.key] = createEmptyAgeEntry(milestone.key);
    return acc;
  }, {});
}

const lunaBirthdate = new Date(new Date().setFullYear(new Date().getFullYear() - 3)).toISOString().slice(0, 10);
const atlasBirthdate = new Date(new Date().setMonth(new Date().getMonth() - 8)).toISOString().slice(0, 10);

const lunaTimeline = buildStarterTimeline(lunaBirthdate);
lunaTimeline.y1.likes.favoriteBooks = ["princess stories", "animal adventures"];
lunaTimeline.y2.favoritePlaces = ["Rose Garden Playground", "Grandma's backyard"];
lunaTimeline.y3.rules = ["No dairy after 6pm", "Lights out by 8:00pm"];
lunaTimeline.y3.memories = ["Sang every word to her favorite parade song."];
lunaTimeline.y3.photos = [
  {
    id: "photo-1",
    url: "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?auto=format&fit=crop&w=900&q=80",
    caption: "Birthday crown at age 3",
    milestoneKey: "y3",
  },
];

const atlasTimeline = buildStarterTimeline(atlasBirthdate);
atlasTimeline.m6.likes.favoriteFoods = ["salmon treats"];
atlasTimeline.m8.likes.favoriteToys = ["dinosaur plush", "crinkle leaf"];
atlasTimeline.m8.medical.doctors = ["Downtown Vet Clinic"];
atlasTimeline.m8.medical.notes = "Monthly flea prevention.";

const starterProfiles: Profile[] = [
  {
    id: "profile-luna",
    name: "Luna",
    kind: "Kid",
    birthdate: lunaBirthdate,
    avatarUrl: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=600&q=80",
    tagline: "Story-loving sparkle collector",
    timeline: lunaTimeline,
    permissions: [
      {
        id: "perm-1",
        name: "Aunt Maya",
        email: "maya@example.com",
        relation: "Family",
        allowedSections: ["photos", "medical", "rules", "likes", "places"],
        canSharePhotos: true,
      },
    ],
  },
  {
    id: "profile-atlas",
    name: "Atlas",
    kind: "Pet",
    birthdate: atlasBirthdate,
    avatarUrl: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=600&q=80",
    tagline: "Puppy energy, diplomat manners",
    timeline: atlasTimeline,
    permissions: [
      {
        id: "perm-2",
        name: "Jordan Sitter",
        email: "jordan@example.com",
        relation: "Sitter",
        allowedSections: ["photos", "medical", "rules"],
        canSharePhotos: true,
      },
    ],
  },
];

export const initialState: TroveState = {
  user: {
    id: "user-1",
    name: "Joan Lee",
    email: "joan@example.com",
    password: "password123",
  },
  profiles: starterProfiles,
  selectedProfileId: starterProfiles[0].id,
  currentScreen: "home",
};
