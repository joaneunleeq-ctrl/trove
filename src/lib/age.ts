import { AgeEntry, LikesDislikes, MedicalInfo } from "../types";

export interface Milestone {
  key: string;
  label: string;
}

function monthsBetween(birthdate: string, now = new Date()) {
  const birth = new Date(birthdate);
  const years = now.getFullYear() - birth.getFullYear();
  const months = now.getMonth() - birth.getMonth();
  let totalMonths = years * 12 + months;
  if (now.getDate() < birth.getDate()) {
    totalMonths -= 1;
  }
  return Math.max(totalMonths, 0);
}

export function getMilestones(birthdate: string, now = new Date()): Milestone[] {
  const totalMonths = Math.min(monthsBetween(birthdate, now), 120 * 12);
  const milestones: Milestone[] = [];

  for (let month = 1; month <= Math.min(totalMonths, 11); month += 1) {
    milestones.push({ key: `m${month}`, label: `${month} month${month === 1 ? "" : "s"}` });
  }

  for (let year = 1; year <= Math.floor(totalMonths / 12); year += 1) {
    milestones.push({ key: `y${year}`, label: `${year} year${year === 1 ? "" : "s"}` });
  }

  if (milestones.length === 0) {
    milestones.push({ key: "m0", label: "Newborn" });
  }

  return milestones;
}

function emptyMedical(): MedicalInfo {
  return {
    doctors: [],
    conditions: [],
    medications: [],
    notes: "",
  };
}

function emptyLikes(): LikesDislikes {
  return {
    favoriteFoods: [],
    favoriteBooks: [],
    favoriteGames: [],
    favoriteToys: [],
    favoriteObsessions: [],
    favoriteMusic: [],
    favoriteShows: [],
  };
}

export function createEmptyAgeEntry(milestoneKey: string): AgeEntry {
  return {
    milestoneKey,
    photos: [],
    medical: emptyMedical(),
    rules: [],
    likes: emptyLikes(),
    favoritePlaces: [],
    memories: [],
  };
}
