import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, PropsWithChildren, useContext, useEffect, useState } from "react";
import { initialState } from "../data/mockData";
import { createEmptyAgeEntry, getMilestones } from "../lib/age";
import { AppScreen, Profile, SharePermission, TroveState } from "../types";

const STORAGE_KEY = "trove.app.state";

interface TroveContextValue extends TroveState {
  selectedProfile: Profile | null;
  goToScreen: (screen: AppScreen) => void;
  selectProfile: (profileId: string) => void;
  signIn: (email: string, password: string) => boolean;
  signOut: () => void;
  createProfile: (input: { name: string; kind: Profile["kind"]; birthdate: string; avatarUrl: string; tagline: string }) => void;
  updateProfileMilestone: (profileId: string, milestoneKey: string, updater: (profile: Profile) => Profile) => void;
  updatePermissions: (profileId: string, permissions: SharePermission[]) => void;
}

const TroveContext = createContext<TroveContextValue | null>(null);

function ensureTimeline(profile: Profile) {
  const milestones = getMilestones(profile.birthdate);
  const timeline = { ...profile.timeline };
  for (const milestone of milestones) {
    if (!timeline[milestone.key]) {
      timeline[milestone.key] = createEmptyAgeEntry(milestone.key);
    }
  }
  return { ...profile, timeline };
}

export function TroveProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<TroveState>(initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (stored) {
          setState(JSON.parse(stored));
        }
      })
      .finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (hydrated) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => undefined);
    }
  }, [hydrated, state]);

  const selectedProfile = state.profiles.find((profile) => profile.id === state.selectedProfileId) ?? null;

  const value: TroveContextValue = {
    ...state,
    selectedProfile,
    goToScreen: (screen) => setState((current) => ({ ...current, currentScreen: screen })),
    selectProfile: (profileId) =>
      setState((current) => ({
        ...current,
        selectedProfileId: profileId,
        currentScreen: "editor",
      })),
    signIn: (email, password) => {
      if (!state.user || state.user.email !== email || state.user.password !== password) {
        return false;
      }
      setState((current) => ({ ...current, currentScreen: "profiles" }));
      return true;
    },
    signOut: () =>
      setState((current) => ({
        ...current,
        currentScreen: "auth",
      })),
    createProfile: (input) => {
      const profile: Profile = {
        id: `profile-${Date.now()}`,
        name: input.name,
        kind: input.kind,
        birthdate: input.birthdate,
        avatarUrl: input.avatarUrl,
        tagline: input.tagline,
        timeline: getMilestones(input.birthdate).reduce<Record<string, ReturnType<typeof createEmptyAgeEntry>>>((acc, item) => {
          acc[item.key] = createEmptyAgeEntry(item.key);
          return acc;
        }, {}),
        permissions: [],
      };

      setState((current) => ({
        ...current,
        profiles: [...current.profiles, profile],
        selectedProfileId: profile.id,
        currentScreen: "editor",
      }));
    },
    updateProfileMilestone: (profileId, _milestoneKey, updater) =>
      setState((current) => ({
        ...current,
        profiles: current.profiles.map((profile) => (profile.id === profileId ? ensureTimeline(updater(profile)) : profile)),
      })),
    updatePermissions: (profileId, permissions) =>
      setState((current) => ({
        ...current,
        profiles: current.profiles.map((profile) => (profile.id === profileId ? { ...profile, permissions } : profile)),
      })),
  };

  if (!hydrated) {
    return null;
  }

  return <TroveContext.Provider value={value}>{children}</TroveContext.Provider>;
}

export function useTrove() {
  const value = useContext(TroveContext);
  if (!value) {
    throw new Error("useTrove must be used inside TroveProvider");
  }
  return value;
}
