export type AppScreen =
  | "home"
  | "auth"
  | "account"
  | "profiles"
  | "create"
  | "editor"
  | "share"
  | "permissions"
  | "shop";

export type ProfileKind = "Kid" | "Pet";

export type ShareSectionKey =
  | "photos"
  | "medical"
  | "rules"
  | "likes"
  | "places";

export type ProductType =
  | "Food"
  | "Toys"
  | "Games"
  | "Books"
  | "Entertainment"
  | "Experiences";

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface SharePermission {
  id: string;
  name: string;
  email: string;
  relation: string;
  allowedSections: ShareSectionKey[];
  canSharePhotos: boolean;
}

export interface ProfilePhoto {
  id: string;
  url: string;
  caption: string;
  milestoneKey: string;
}

export interface MedicalInfo {
  doctors: string[];
  conditions: string[];
  medications: string[];
  notes: string;
}

export interface LikesDislikes {
  favoriteFoods: string[];
  favoriteBooks: string[];
  favoriteGames: string[];
  favoriteToys: string[];
  favoriteObsessions: string[];
  favoriteMusic: string[];
  favoriteShows: string[];
}

export interface AgeEntry {
  milestoneKey: string;
  photos: ProfilePhoto[];
  medical: MedicalInfo;
  rules: string[];
  likes: LikesDislikes;
  favoritePlaces: string[];
  memories: string[];
}

export interface Profile {
  id: string;
  name: string;
  kind: ProfileKind;
  birthdate: string;
  avatarUrl: string;
  tagline: string;
  timeline: Record<string, AgeEntry>;
  permissions: SharePermission[];
}

export interface Product {
  id: string;
  name: string;
  retailer: "Amazon" | "Target" | "Walmart";
  type: ProductType;
  price: number;
  tags: string[];
  imageUrl: string;
  affiliateUrl: string;
}

export interface TroveState {
  user: UserAccount | null;
  profiles: Profile[];
  selectedProfileId: string | null;
  currentScreen: AppScreen;
}
