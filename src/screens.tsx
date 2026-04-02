import React, { useEffect, useState } from "react";
import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
} from "react-native";
import { productCatalog } from "./data/catalog";
import { BrandHeader } from "./components/BrandHeader";
import { createImageCard } from "./lib/emailCards";
import { getMilestones } from "./lib/age";
import { theme } from "./theme";
import { AppScreen, Product, ProductType, Profile, SharePermission, ShareSectionKey } from "./types";
import { useTrove } from "./store/TroveStore";

export type { AppScreen };

function Shell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.screenContent}>
      <View style={styles.headerFrame}>
        <View style={styles.headerHaloOne} />
        <View style={styles.headerHaloTwo} />
        <Text style={styles.eyebrow}>{eyebrow}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      {children}
    </ScrollView>
  );
}

function Panel({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.panel, style]}>{children}</View>;
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  multiline,
  secureTextEntry,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
  secureTextEntry?: boolean;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.inputLarge]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        multiline={multiline}
        secureTextEntry={secureTextEntry}
        placeholderTextColor={theme.colors.muted}
      />
    </View>
  );
}

function PrimaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable style={styles.primaryButton} onPress={onPress}>
      <Text style={styles.primaryButtonLabel}>{label}</Text>
    </Pressable>
  );
}

function SecondaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable style={styles.secondaryButton} onPress={onPress}>
      <Text style={styles.secondaryButtonLabel}>{label}</Text>
    </Pressable>
  );
}

function HomeScreen() {
  const { goToScreen } = useTrove();
  return (
    <Shell
      eyebrow="Overview"
      title="A shared profile home for the people and pets your family runs on."
      subtitle="Trove keeps milestones, care rules, medical details, favorite places, and selective sharing aligned across iPhone and web in the same visual system."
    >
      <View style={styles.heroGrid}>
        <Panel style={styles.heroArt}>
          <Text style={styles.logoCaption}>Brand system</Text>
          <BrandHeader />
          <Text style={styles.heroNote}>
            The app palette and typography now follow the uploaded logo card: dark sage framing, soft cream canvas, peach accents, and a storybook wordmark treatment.
          </Text>
        </Panel>
        <Panel style={styles.flowCard}>
          <Text style={styles.sectionTitle}>App flow</Text>
          <Text style={styles.listLine}>Overview → Profiles → New → Editor → Share → Shop</Text>
          <Text style={styles.listLine}>Dedicated screens instead of one long marketing page</Text>
          <Text style={styles.listLine}>Generous white space and matching layouts on web and iPhone</Text>
          <View style={styles.flowRibbon}>
            <Text style={styles.flowRibbonText}>Caregiver-ready, memory-first, and visually matched across platforms.</Text>
          </View>
          <View style={styles.buttonRow}>
            <PrimaryButton label="Open Profiles" onPress={() => goToScreen("profiles")} />
            <SecondaryButton label="Sign In" onPress={() => goToScreen("auth")} />
          </View>
        </Panel>
      </View>
    </Shell>
  );
}

function AuthScreen() {
  const { signIn } = useTrove();
  const [email, setEmail] = useState("joan@example.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");

  return (
    <Shell eyebrow="Authentication" title="Secure household access" subtitle="Sign in once to manage every child and pet profile with shared permissions and synced content.">
      <Panel>
        <Field label="Email" value={email} onChangeText={setEmail} />
        <Field label="Password" value={password} onChangeText={setPassword} placeholder="password123" secureTextEntry />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        <PrimaryButton
          label="Sign In"
          onPress={() => {
            const ok = signIn(email, password);
            setError(ok ? "" : "Use the seeded demo account: joan@example.com / password123");
          }}
        />
      </Panel>
    </Shell>
  );
}

function AccountScreen() {
  const { user, profiles, signOut } = useTrove();
  return (
    <Shell eyebrow="Account" title={user?.name ?? "Guest account"} subtitle="One account can manage multiple kid and pet profiles, each with their own sharing permissions.">
      <View style={styles.twoColumn}>
        <Panel style={styles.flexPanel}>
          <Text style={styles.sectionTitle}>Account details</Text>
          <Text style={styles.listLine}>Email: {user?.email}</Text>
          <Text style={styles.listLine}>Profiles managed: {profiles.length}</Text>
          <Text style={styles.listLine}>Persistence: local app storage with optional JSON backend</Text>
          <View style={styles.buttonRow}>
            <PrimaryButton label="Sign Out" onPress={signOut} />
          </View>
        </Panel>
        <Panel style={styles.flexPanel}>
          <Text style={styles.sectionTitle}>Sharing promise</Text>
          <Text style={styles.listLine}>Per-profile caregiver permissions</Text>
          <Text style={styles.listLine}>Personal memories always private</Text>
          <Text style={styles.listLine}>Email shares render text as image cards instead of plain text</Text>
        </Panel>
      </View>
    </Shell>
  );
}

function ProfilesScreen() {
  const { profiles, selectProfile, selectedProfileId, goToScreen } = useTrove();
  return (
    <Shell eyebrow="Profiles" title="Toggle between every child and pet" subtitle="Profile cards act as the main handoff between overview, editing, permissions, and sharing.">
      <View style={styles.cardGrid}>
        {profiles.map((profile) => (
          <Panel key={profile.id} style={styles.profileCard}>
            <Image source={{ uri: profile.avatarUrl }} style={styles.avatar} />
            <Text style={styles.cardTitle}>{profile.name}</Text>
            <Text style={styles.cardMeta}>{profile.kind}</Text>
            <Text style={styles.cardMeta}>{profile.tagline}</Text>
            <Text style={styles.cardMeta}>Birthdate: {profile.birthdate}</Text>
            <View style={styles.buttonRow}>
              <PrimaryButton label={selectedProfileId === profile.id ? "Selected" : "Open"} onPress={() => selectProfile(profile.id)} />
              <SecondaryButton label="Share" onPress={() => { selectProfile(profile.id); goToScreen("share"); }} />
            </View>
          </Panel>
        ))}
      </View>
    </Shell>
  );
}

function CreateProfileScreen() {
  const { createProfile } = useTrove();
  const [name, setName] = useState("");
  const [kind, setKind] = useState<Profile["kind"]>("Kid");
  const [birthdate, setBirthdate] = useState("2024-01-01");
  const [avatarUrl, setAvatarUrl] = useState("https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80");
  const [tagline, setTagline] = useState("");

  return (
    <Shell eyebrow="New Profile" title="Create a profile once, then grow it by age" subtitle="Birthdate drives the age partitions so the editor only shows milestones that already exist.">
      <Panel>
        <View style={styles.segmentRow}>
          {(["Kid", "Pet"] as Profile["kind"][]).map((option) => (
            <Pressable key={option} style={[styles.segment, kind === option && styles.segmentActive]} onPress={() => setKind(option)}>
              <Text style={[styles.segmentLabel, kind === option && styles.segmentLabelActive]}>{option}</Text>
            </Pressable>
          ))}
        </View>
        <Field label="Name" value={name} onChangeText={setName} placeholder="Luna" />
        <Field label="Birthdate (YYYY-MM-DD)" value={birthdate} onChangeText={setBirthdate} />
        <Field label="Avatar URL" value={avatarUrl} onChangeText={setAvatarUrl} />
        <Field label="Tagline" value={tagline} onChangeText={setTagline} placeholder="Story-loving sparkle collector" />
        <PrimaryButton
          label="Create Profile"
          onPress={() => createProfile({ name, kind, birthdate, avatarUrl, tagline })}
        />
      </Panel>
    </Shell>
  );
}

function ProfileEditorScreen() {
  const { selectedProfile, updateProfileMilestone } = useTrove();
  const milestones = selectedProfile ? getMilestones(selectedProfile.birthdate) : [];
  const [activeMilestone, setActiveMilestone] = useState(milestones[0]?.key ?? "m0");
  const [form, setForm] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!selectedProfile) {
      return;
    }
    const nextMilestone = milestones[milestones.length - 1]?.key ?? "m0";
    setActiveMilestone(nextMilestone);
    const entry = selectedProfile.timeline[nextMilestone];
    if (entry) {
      setForm({
        doctors: entry.medical.doctors.join(", "),
        conditions: entry.medical.conditions.join(", "),
        medications: entry.medical.medications.join(", "),
        medicalNotes: entry.medical.notes,
        rules: entry.rules.join("\n"),
        foods: entry.likes.favoriteFoods.join(", "),
        books: entry.likes.favoriteBooks.join(", "),
        games: entry.likes.favoriteGames.join(", "),
        toys: entry.likes.favoriteToys.join(", "),
        obsessions: entry.likes.favoriteObsessions.join(", "),
        music: entry.likes.favoriteMusic.join(", "),
        shows: entry.likes.favoriteShows.join(", "),
        places: entry.favoritePlaces.join("\n"),
        memories: entry.memories.join("\n"),
        photos: entry.photos.map((photo) => photo.url).join("\n"),
      });
    }
  }, [selectedProfile?.id]);

  if (!selectedProfile) {
    return <Shell eyebrow="Profile Editor" title="Select a profile first" subtitle="Use the Profiles screen to choose the kid or pet you want to edit."><Panel><Text style={styles.listLine}>No profile selected.</Text></Panel></Shell>;
  }

  const activeEntry = selectedProfile.timeline[activeMilestone];

  const saveMilestone = () => {
    updateProfileMilestone(selectedProfile.id, activeMilestone, (profile) => {
      const entry = profile.timeline[activeMilestone];
      return {
        ...profile,
        timeline: {
          ...profile.timeline,
          [activeMilestone]: {
            ...entry,
            medical: {
              doctors: splitComma(form.doctors),
              conditions: splitComma(form.conditions),
              medications: splitComma(form.medications),
              notes: form.medicalNotes ?? "",
            },
            rules: splitLine(form.rules),
            likes: {
              favoriteFoods: splitComma(form.foods),
              favoriteBooks: splitComma(form.books),
              favoriteGames: splitComma(form.games),
              favoriteToys: splitComma(form.toys),
              favoriteObsessions: splitComma(form.obsessions),
              favoriteMusic: splitComma(form.music),
              favoriteShows: splitComma(form.shows),
            },
            favoritePlaces: splitLine(form.places),
            memories: splitLine(form.memories),
            photos: splitLine(form.photos).map((url, index) => ({
              id: `${activeMilestone}-photo-${index}`,
              url,
              caption: `${selectedProfile.name} at ${activeMilestone}`,
              milestoneKey: activeMilestone,
            })),
          },
        },
      };
    });
  };

  return (
    <Shell
      eyebrow="Profile Editor"
      title={`${selectedProfile.name}'s profile timeline`}
      subtitle="Photos, medical details, rules, favorites, places, and private memories all live inside the current age milestone."
    >
      <Panel>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.navRow}>
          {milestones.map((milestone) => (
            <Pressable key={milestone.key} style={[styles.segment, activeMilestone === milestone.key && styles.segmentActive]} onPress={() => {
              setActiveMilestone(milestone.key);
              const entry = selectedProfile.timeline[milestone.key];
              setForm({
                doctors: entry.medical.doctors.join(", "),
                conditions: entry.medical.conditions.join(", "),
                medications: entry.medical.medications.join(", "),
                medicalNotes: entry.medical.notes,
                rules: entry.rules.join("\n"),
                foods: entry.likes.favoriteFoods.join(", "),
                books: entry.likes.favoriteBooks.join(", "),
                games: entry.likes.favoriteGames.join(", "),
                toys: entry.likes.favoriteToys.join(", "),
                obsessions: entry.likes.favoriteObsessions.join(", "),
                music: entry.likes.favoriteMusic.join(", "),
                shows: entry.likes.favoriteShows.join(", "),
                places: entry.favoritePlaces.join("\n"),
                memories: entry.memories.join("\n"),
                photos: entry.photos.map((photo) => photo.url).join("\n"),
              });
            }}>
              <Text style={[styles.segmentLabel, activeMilestone === milestone.key && styles.segmentLabelActive]}>{milestone.label}</Text>
            </Pressable>
          ))}
        </ScrollView>
        <Text style={styles.sectionTitle}>Editing {activeEntry?.milestoneKey}</Text>
        <View style={styles.twoColumn}>
          <Panel style={styles.flexPanel}>
            <Field label="Doctors" value={form.doctors ?? ""} onChangeText={(value) => setForm((current) => ({ ...current, doctors: value }))} />
            <Field label="Conditions" value={form.conditions ?? ""} onChangeText={(value) => setForm((current) => ({ ...current, conditions: value }))} />
            <Field label="Medications" value={form.medications ?? ""} onChangeText={(value) => setForm((current) => ({ ...current, medications: value }))} />
            <Field label="Medical notes" value={form.medicalNotes ?? ""} onChangeText={(value) => setForm((current) => ({ ...current, medicalNotes: value }))} multiline />
            <Field label="Caregiver rules" value={form.rules ?? ""} onChangeText={(value) => setForm((current) => ({ ...current, rules: value }))} multiline />
            <Field label="Favorite places" value={form.places ?? ""} onChangeText={(value) => setForm((current) => ({ ...current, places: value }))} multiline />
          </Panel>
          <Panel style={styles.flexPanel}>
            <Field label="Favorite foods" value={form.foods ?? ""} onChangeText={(value) => setForm((current) => ({ ...current, foods: value }))} />
            <Field label="Favorite books" value={form.books ?? ""} onChangeText={(value) => setForm((current) => ({ ...current, books: value }))} />
            <Field label="Favorite games" value={form.games ?? ""} onChangeText={(value) => setForm((current) => ({ ...current, games: value }))} />
            <Field label="Favorite toys" value={form.toys ?? ""} onChangeText={(value) => setForm((current) => ({ ...current, toys: value }))} />
            <Field label="Favorite obsessions" value={form.obsessions ?? ""} onChangeText={(value) => setForm((current) => ({ ...current, obsessions: value }))} />
            <Field label="Favorite music" value={form.music ?? ""} onChangeText={(value) => setForm((current) => ({ ...current, music: value }))} />
            <Field label="Favorite shows" value={form.shows ?? ""} onChangeText={(value) => setForm((current) => ({ ...current, shows: value }))} />
            <Field label="Photo URLs (one per line)" value={form.photos ?? ""} onChangeText={(value) => setForm((current) => ({ ...current, photos: value }))} multiline />
            <Field label="Personal memories (private)" value={form.memories ?? ""} onChangeText={(value) => setForm((current) => ({ ...current, memories: value }))} multiline />
          </Panel>
        </View>
        <PrimaryButton label="Save Milestone" onPress={saveMilestone} />
      </Panel>
    </Shell>
  );
}

function PermissionsScreen() {
  const { selectedProfile, updatePermissions } = useTrove();
  const [drafts, setDrafts] = useState<SharePermission[]>(selectedProfile?.permissions ?? []);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [relation, setRelation] = useState("");

  useEffect(() => {
    setDrafts(selectedProfile?.permissions ?? []);
  }, [selectedProfile?.id]);

  if (!selectedProfile) {
    return <Shell eyebrow="Permissions" title="Select a profile first" subtitle="Permissions are stored per profile."><Panel><Text style={styles.listLine}>No profile selected.</Text></Panel></Shell>;
  }

  const toggleSection = (permissionId: string, section: ShareSectionKey) => {
    setDrafts((current) =>
      current.map((permission) =>
        permission.id === permissionId
          ? {
              ...permission,
              allowedSections: permission.allowedSections.includes(section)
                ? permission.allowedSections.filter((item) => item !== section)
                : [...permission.allowedSections, section],
            }
          : permission,
      ),
    );
  };

  return (
    <Shell eyebrow="Permissions" title={`Who can see ${selectedProfile.name}'s profile`} subtitle="Set caregiver and family access one profile at a time before opening the share composer.">
      <Panel>
        {drafts.map((permission) => (
          <View key={permission.id} style={styles.permissionCard}>
            <Text style={styles.cardTitle}>{permission.name}</Text>
            <Text style={styles.cardMeta}>{permission.email}</Text>
            <Text style={styles.cardMeta}>{permission.relation}</Text>
            <View style={styles.chipRow}>
              {(["photos", "medical", "rules", "likes", "places"] as ShareSectionKey[]).map((section) => (
                <Pressable key={section} style={[styles.chip, permission.allowedSections.includes(section) && styles.chipActive]} onPress={() => toggleSection(permission.id, section)}>
                  <Text style={[styles.chipLabel, permission.allowedSections.includes(section) && styles.chipLabelActive]}>{section}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ))}
        <View style={styles.permissionComposer}>
          <Text style={styles.sectionTitle}>Add trusted contact</Text>
          <Field label="Name" value={contactName} onChangeText={setContactName} placeholder="Aunt Maya" />
          <Field label="Email" value={contactEmail} onChangeText={setContactEmail} placeholder="maya@example.com" />
          <Field label="Relation" value={relation} onChangeText={setRelation} placeholder="Family or sitter" />
          <SecondaryButton
            label="Add Contact"
            onPress={() => {
              if (!contactName || !contactEmail) {
                return;
              }
              setDrafts((current) => [
                ...current,
                {
                  id: `perm-${Date.now()}`,
                  name: contactName,
                  email: contactEmail,
                  relation: relation || "Trusted contact",
                  allowedSections: ["photos", "medical", "rules"],
                  canSharePhotos: true,
                },
              ]);
              setContactName("");
              setContactEmail("");
              setRelation("");
            }}
          />
        </View>
        <PrimaryButton label="Save Permissions" onPress={() => updatePermissions(selectedProfile.id, drafts)} />
      </Panel>
    </Shell>
  );
}

function ShareProfileScreen() {
  const { selectedProfile } = useTrove();
  const [selectedSections, setSelectedSections] = useState<ShareSectionKey[]>(["photos", "medical", "rules"]);
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([]);
  const [recipientId, setRecipientId] = useState<string | null>(selectedProfile?.permissions[0]?.id ?? null);

  useEffect(() => {
    setRecipientId(selectedProfile?.permissions[0]?.id ?? null);
  }, [selectedProfile?.id]);

  if (!selectedProfile) {
    return <Shell eyebrow="Share" title="Select a profile first" subtitle="The share composer depends on one active profile."><Panel><Text style={styles.listLine}>No profile selected.</Text></Panel></Shell>;
  }

  const allEntries = Object.values(selectedProfile.timeline);
  const allPhotos = allEntries.flatMap((entry) => entry.photos);
  const recipient = selectedProfile.permissions.find((item) => item.id === recipientId) ?? null;
  const allowedSections = recipient?.allowedSections ?? [];
  const effectiveSections = selectedSections.filter((section) => allowedSections.includes(section));
  const imageCards = buildShareCards(selectedProfile, effectiveSections);
  const previewHtml = `
    <html><body style="font-family:Verdana,sans-serif;background:#f9f6f1;padding:24px;">
      <h1 style="color:#1f2a2e;">${selectedProfile.name} from Trove</h1>
      ${imageCards.map((card) => `<img src="${card}" alt="Trove share card" style="width:100%;max-width:720px;display:block;margin:0 0 20px 0;border-radius:20px;" />`).join("")}
      ${selectedPhotos.map((photo) => `<img src="${photo}" alt="Selected share photo" style="width:100%;max-width:720px;display:block;margin:0 0 20px 0;border-radius:20px;" />`).join("")}
    </body></html>
  `;

  return (
    <Shell eyebrow="Share Profile" title={`Compose a caregiver email for ${selectedProfile.name}`} subtitle="All text content is rendered into image cards, and photos are chosen manually before sending. Personal memories never appear here.">
      <View style={styles.twoColumn}>
        <Panel style={styles.flexPanel}>
          <Text style={styles.sectionTitle}>Recipient</Text>
          <View style={styles.chipRow}>
            {selectedProfile.permissions.map((permission) => (
              <Pressable key={permission.id} style={[styles.chip, recipientId === permission.id && styles.chipActive]} onPress={() => setRecipientId(permission.id)}>
                <Text style={[styles.chipLabel, recipientId === permission.id && styles.chipLabelActive]}>{permission.name}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.sectionTitle}>Sections</Text>
          <View style={styles.chipRow}>
            {(["photos", "medical", "rules", "likes", "places"] as ShareSectionKey[]).map((section) => {
              const enabled = allowedSections.includes(section);
              return (
                <Pressable
                  key={section}
                  style={[styles.chip, selectedSections.includes(section) && styles.chipActive, !enabled && styles.chipDisabled]}
                  onPress={() => enabled && setSelectedSections((current) => (current.includes(section) ? current.filter((item) => item !== section) : [...current, section]))}
                >
                  <Text style={[styles.chipLabel, selectedSections.includes(section) && styles.chipLabelActive]}>{section}</Text>
                </Pressable>
              );
            })}
          </View>
          <Text style={styles.sectionTitle}>Photos</Text>
          <View style={styles.photoGrid}>
            {allPhotos.map((photo) => {
              const selected = selectedPhotos.includes(photo.url);
              return (
                <Pressable key={photo.id} onPress={() => setSelectedPhotos((current) => (selected ? current.filter((item) => item !== photo.url) : [...current, photo.url]))}>
                  <Image source={{ uri: photo.url }} style={[styles.sharePhoto, selected && styles.sharePhotoSelected]} />
                </Pressable>
              );
            })}
          </View>
        </Panel>
        <Panel style={styles.flexPanel}>
          <Text style={styles.sectionTitle}>Email preview</Text>
          <Text style={styles.cardMeta}>To: {recipient?.email ?? "No recipient selected"}</Text>
          <Text style={styles.cardMeta}>Rendered cards: {imageCards.length}</Text>
          <Text style={styles.cardMeta}>Selected photos: {selectedPhotos.length}</Text>
          <Text style={styles.previewCode}>{previewHtml.slice(0, 900)}...</Text>
        </Panel>
      </View>
    </Shell>
  );
}

function ShopScreen() {
  const { selectedProfile } = useTrove();
  const [sortKey, setSortKey] = useState<"price" | "type">("price");
  const [typeFilter, setTypeFilter] = useState<ProductType | "All">("All");

  const products = selectedProfile ? matchProducts(selectedProfile) : productCatalog;
  const filtered = products
    .filter((product) => (typeFilter === "All" ? true : product.type === typeFilter))
    .sort((left, right) => (sortKey === "price" ? left.price - right.price : left.type.localeCompare(right.type)));

  return (
    <Shell eyebrow="Shop" title="Gift and care suggestions matched to profile favorites" subtitle="Affiliate products are mapped to liked foods, toys, games, books, entertainment, and favorite outings across Amazon, Walmart, and Target.">
      <Panel>
        <Text style={styles.listLine}>Affiliate links: Trove earns a commission from qualifying purchases.</Text>
        <View style={styles.segmentRow}>
          <Pressable style={[styles.segment, sortKey === "price" && styles.segmentActive]} onPress={() => setSortKey("price")}>
            <Text style={[styles.segmentLabel, sortKey === "price" && styles.segmentLabelActive]}>Sort by price</Text>
          </Pressable>
          <Pressable style={[styles.segment, sortKey === "type" && styles.segmentActive]} onPress={() => setSortKey("type")}>
            <Text style={[styles.segmentLabel, sortKey === "type" && styles.segmentLabelActive]}>Sort by type</Text>
          </Pressable>
        </View>
        <View style={styles.chipRow}>
          {(["All", "Food", "Toys", "Games", "Books", "Entertainment", "Experiences"] as const).map((type) => (
            <Pressable key={type} style={[styles.chip, typeFilter === type && styles.chipActive]} onPress={() => setTypeFilter(type)}>
              <Text style={[styles.chipLabel, typeFilter === type && styles.chipLabelActive]}>{type}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.cardGrid}>
          {filtered.map((product) => (
            <Panel key={product.id} style={styles.productCard}>
              <Image source={{ uri: product.imageUrl }} style={styles.productImage} />
              <Text style={styles.cardTitle}>{product.name}</Text>
              <Text style={styles.cardMeta}>{product.retailer}</Text>
              <Text style={styles.cardMeta}>{product.type}</Text>
              <Text style={styles.cardMeta}>${product.price.toFixed(2)}</Text>
              <PrimaryButton label="Open affiliate link" onPress={() => Linking.openURL(product.affiliateUrl)} />
            </Panel>
          ))}
        </View>
        <Text style={styles.disclaimer}>Disclaimer: Trove is not responsible for any adverse effects caused by products linked in the shop.</Text>
      </Panel>
    </Shell>
  );
}

export function ScreenRouter({ screen }: { screen: AppScreen }) {
  switch (screen) {
    case "auth":
      return <AuthScreen />;
    case "account":
      return <AccountScreen />;
    case "profiles":
      return <ProfilesScreen />;
    case "create":
      return <CreateProfileScreen />;
    case "editor":
      return <ProfileEditorScreen />;
    case "share":
      return <ShareProfileScreen />;
    case "permissions":
      return <PermissionsScreen />;
    case "shop":
      return <ShopScreen />;
    case "home":
    default:
      return <HomeScreen />;
  }
}

function splitComma(value?: string) {
  return (value ?? "").split(",").map((item) => item.trim()).filter(Boolean);
}

function splitLine(value?: string) {
  return (value ?? "").split("\n").map((item) => item.trim()).filter(Boolean);
}

function buildShareCards(profile: Profile, sections: ShareSectionKey[]) {
  const entries = Object.values(profile.timeline);
  const latest = entries[entries.length - 1];
  const cards: string[] = [];

  if (sections.includes("medical")) {
    cards.push(createImageCard("Medical information", [
      `Doctors: ${latest.medical.doctors.join(", ") || "None listed"}`,
      `Conditions: ${latest.medical.conditions.join(", ") || "None listed"}`,
      `Medications: ${latest.medical.medications.join(", ") || "None listed"}`,
      latest.medical.notes || "No extra notes",
    ]));
  }

  if (sections.includes("rules")) {
    cards.push(createImageCard("Caregiver rules", latest.rules.length ? latest.rules : ["No rules saved for this age milestone yet."]));
  }

  if (sections.includes("likes")) {
    cards.push(createImageCard("Favorites", [
      `Foods: ${latest.likes.favoriteFoods.join(", ") || "None saved"}`,
      `Books: ${latest.likes.favoriteBooks.join(", ") || "None saved"}`,
      `Games: ${latest.likes.favoriteGames.join(", ") || "None saved"}`,
      `Toys: ${latest.likes.favoriteToys.join(", ") || "None saved"}`,
      `Obsessions: ${latest.likes.favoriteObsessions.join(", ") || "None saved"}`,
      `Music: ${latest.likes.favoriteMusic.join(", ") || "None saved"}`,
      `Shows: ${latest.likes.favoriteShows.join(", ") || "None saved"}`,
    ]));
  }

  if (sections.includes("places")) {
    cards.push(createImageCard("Favorite places", latest.favoritePlaces.length ? latest.favoritePlaces : ["No favorite places saved yet."]));
  }

  return cards;
}

function matchProducts(profile: Profile): Product[] {
  const terms = Object.values(profile.timeline).flatMap((entry) => [
    ...entry.likes.favoriteFoods,
    ...entry.likes.favoriteBooks,
    ...entry.likes.favoriteGames,
    ...entry.likes.favoriteToys,
    ...entry.likes.favoriteObsessions,
    ...entry.likes.favoriteMusic,
    ...entry.likes.favoriteShows,
    ...entry.favoritePlaces,
  ]);

  const normalized = terms.join(" ").toLowerCase();
  const matched = productCatalog.filter((product) => product.tags.some((tag) => normalized.includes(tag.toLowerCase())));
  return matched.length ? matched : productCatalog;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.colors.canvas,
  },
  screenContent: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
    gap: 20,
  },
  headerFrame: {
    overflow: "hidden",
    position: "relative",
    backgroundColor: theme.colors.paper,
    borderRadius: theme.radii.xl,
    borderWidth: 1,
    borderColor: theme.colors.line,
    paddingHorizontal: 22,
    paddingVertical: 24,
    gap: 10,
  },
  headerHaloOne: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: theme.colors.brandSoft,
    top: -50,
    right: -20,
  },
  headerHaloTwo: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.colors.warm,
    bottom: -30,
    left: -15,
  },
  eyebrow: {
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 2.4,
    color: theme.colors.gold,
    fontWeight: "700",
  },
  title: {
    fontSize: 36,
    lineHeight: 42,
    color: theme.colors.ink,
    fontWeight: "800",
    maxWidth: 760,
    letterSpacing: 0.4,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.muted,
    maxWidth: 780,
  },
  panel: {
    backgroundColor: theme.colors.paper,
    borderRadius: theme.radii.xl,
    borderWidth: 1,
    borderColor: theme.colors.line,
    padding: 20,
    gap: 14,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.09,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
  },
  heroGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 18,
  },
  heroArt: {
    flexBasis: 380,
    flexGrow: 1,
    minHeight: 320,
    backgroundColor: theme.colors.paperSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  flowCard: {
    flexBasis: 300,
    flexGrow: 1,
    justifyContent: "center",
  },
  logoCaption: {
    color: theme.colors.gold,
    fontWeight: "700",
    letterSpacing: 1.6,
    textTransform: "uppercase",
    fontSize: 12,
  },
  heroNote: {
    color: theme.colors.ink,
    lineHeight: 22,
    textAlign: "center",
    maxWidth: 520,
  },
  flowRibbon: {
    backgroundColor: theme.colors.brandSoft,
    borderRadius: theme.radii.lg,
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: theme.colors.line,
  },
  flowRibbonText: {
    color: theme.colors.ink,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
  },
  listLine: {
    color: theme.colors.ink,
    fontSize: 15,
    lineHeight: 22,
  },
  sectionTitle: {
    color: theme.colors.ink,
    fontWeight: "800",
    fontSize: 19,
    letterSpacing: 0.3,
  },
  buttonRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  primaryButton: {
    backgroundColor: theme.colors.brand,
    borderRadius: theme.radii.pill,
    paddingHorizontal: 18,
    paddingVertical: 13,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  primaryButtonLabel: {
    color: theme.colors.paper,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  secondaryButton: {
    backgroundColor: theme.colors.brandSoft,
    borderRadius: theme.radii.pill,
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: theme.colors.line,
  },
  secondaryButtonLabel: {
    color: theme.colors.ink,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  errorText: {
    color: "#af3a2c",
    fontWeight: "600",
  },
  twoColumn: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 18,
  },
  flexPanel: {
    flexBasis: 320,
    flexGrow: 1,
  },
  cardGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 18,
  },
  profileCard: {
    width: 280,
    backgroundColor: theme.colors.paperSoft,
  },
  avatar: {
    width: "100%",
    height: 220,
    borderRadius: 28,
    backgroundColor: theme.colors.line,
  },
  cardTitle: {
    fontSize: 22,
    color: theme.colors.ink,
    fontWeight: "800",
    letterSpacing: 0.2,
  },
  cardMeta: {
    color: theme.colors.muted,
    fontSize: 14,
    lineHeight: 21,
  },
  segmentRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  segment: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: theme.radii.pill,
    borderWidth: 1,
    borderColor: theme.colors.line,
    backgroundColor: theme.colors.paperSoft,
  },
  segmentActive: {
    backgroundColor: theme.colors.warm,
    borderColor: theme.colors.brand,
  },
  segmentLabel: {
    color: theme.colors.ink,
    fontWeight: "700",
  },
  segmentLabelActive: {
    color: theme.colors.brand,
  },
  field: {
    gap: 8,
  },
  fieldLabel: {
    color: theme.colors.ink,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.line,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: theme.colors.ink,
    backgroundColor: theme.colors.paperSoft,
  },
  inputLarge: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  permissionCard: {
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.line,
    paddingBottom: 16,
  },
  permissionComposer: {
    gap: 12,
    paddingTop: 8,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.paperSoft,
    borderWidth: 1,
    borderColor: theme.colors.line,
  },
  chipActive: {
    backgroundColor: theme.colors.brand,
    borderColor: theme.colors.brand,
  },
  chipDisabled: {
    opacity: 0.4,
  },
  chipLabel: {
    color: theme.colors.ink,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  chipLabelActive: {
    color: theme.colors.paper,
  },
  photoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  sharePhoto: {
    width: 94,
    height: 94,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "transparent",
  },
  sharePhotoSelected: {
    borderColor: theme.colors.brand,
  },
  previewCode: {
    backgroundColor: theme.colors.paperSoft,
    padding: 12,
    borderRadius: theme.radii.md,
    color: theme.colors.ink,
    fontFamily: "Courier",
    fontSize: 12,
    lineHeight: 18,
  },
  productCard: {
    width: 280,
    backgroundColor: theme.colors.paperSoft,
  },
  productImage: {
    width: "100%",
    height: 160,
    borderRadius: 26,
  },
  disclaimer: {
    color: theme.colors.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  navRow: {
    gap: 10,
  },
});
