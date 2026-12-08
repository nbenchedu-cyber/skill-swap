import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import {
  DEMO_EMAIL,
  DEMO_USER_ID,
  enterDemoMode,
  exitDemoMode,
  getStoredDemoProfile,
  isDemoMode,
  storeDemoProfile,
} from "../lib/demoData";
import { saveProfile } from "../lib/data";
import type { Profile, ProfileInput, StudyLevel } from "../lib/types";

interface SessionUser {
  id: string;
  email: string | null;
}

interface SignUpInput extends ProfileInput {
  email: string;
  password: string;
}

interface AuthContextValue {
  user: SessionUser | null;
  profile: Profile | null;
  loading: boolean;
  demo: boolean;
  configured: boolean;
  demoEmail: string;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (input: SignUpInput) => Promise<{ needsConfirmation: boolean }>;
  demoLogin: () => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (input: ProfileInput) => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const emptyProfile = (
  id: string,
  name: string,
  school: string,
  level: StudyLevel
): Profile => ({
  id,
  full_name: name,
  school,
  level,
  bio: "",
  availability: "",
  offered_skills: [],
  needed_skills: [],
  created_at: new Date().toISOString(),
});

async function loadRemoteProfile(
  id: string,
  metadata: Record<string, unknown> | null,
  email?: string | null
): Promise<Profile> {
  if (!supabase) throw new Error("Supabase client is unavailable.");
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (data) return data as Profile;

  const fallbackName =
    (typeof metadata?.full_name === "string" && metadata.full_name) ||
    email?.split("@")[0] ||
    "New student";
  const fallback = emptyProfile(
    id,
    fallbackName,
    (typeof metadata?.school === "string" && metadata.school) || "ESC Koléa",
    (typeof metadata?.level === "string" && (metadata.level as StudyLevel)) || "L1"
  );
  const { data: created, error: createError } = await supabase
    .from("profiles")
    .upsert(fallback)
    .select()
    .single();
  if (createError) throw new Error(createError.message);
  return created as Profile;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [demo, setDemo] = useState(false);

  useEffect(() => {
    if (isDemoMode()) {
      const stored = getStoredDemoProfile();
      if (stored) {
        setProfile(stored);
        setUser({ id: stored.id, email: DEMO_EMAIL });
        setDemo(true);
      }
      setLoading(false);
      return;
    }

    if (!supabase) {
      setLoading(false);
      return;
    }

    let active = true;
    const { data: subscription } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!active) return;
        if (!session?.user) {
          setUser(null);
          setProfile(null);
          setLoading(false);
          return;
        }
        const sessionUser = session.user;
        setUser({ id: sessionUser.id, email: sessionUser.email ?? null });
        loadRemoteProfile(
          sessionUser.id,
          sessionUser.user_metadata as Record<string, unknown>,
          sessionUser.email
        )
          .then((nextProfile) => {
            if (!active) return;
            setProfile(nextProfile);
          })
          .catch((error) => {
            console.error(error);
          })
          .finally(() => {
            if (active) setLoading(false);
          });
      }
    );

    return () => {
      active = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) {
      throw new Error(
        "Live authentication is not configured. Use the demo login, or add your Supabase keys."
      );
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
  }, []);

  const signUp = useCallback(async (input: SignUpInput) => {
    if (!supabase) {
      throw new Error(
        "Live authentication is not configured. Use the demo login, or add your Supabase keys."
      );
    }
    const { data, error } = await supabase.auth.signUp({
      email: input.email,
      password: input.password,
      options: {
        data: {
          full_name: input.full_name,
          school: input.school,
          level: input.level,
          bio: input.bio,
          availability: input.availability,
          offered_skills: input.offered_skills,
          needed_skills: input.needed_skills,
        },
      },
    });
    if (error) throw new Error(error.message);

    if (data.user && data.session) {
      const nextProfile: Profile = {
        id: data.user.id,
        full_name: input.full_name,
        school: input.school,
        level: input.level,
        bio: input.bio,
        availability: input.availability,
        offered_skills: input.offered_skills,
        needed_skills: input.needed_skills,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      const { data: saved, error: profileError } = await supabase
        .from("profiles")
        .upsert(nextProfile)
        .select()
        .single();
      if (profileError) throw new Error(profileError.message);
      setProfile((saved as Profile) ?? nextProfile);
      setUser({ id: data.user.id, email: data.user.email ?? input.email });
    }

    return { needsConfirmation: Boolean(data.user && !data.session) };
  }, []);

  const demoLogin = useCallback(async () => {
    const demoProfile = enterDemoMode();
    setDemo(true);
    setProfile(demoProfile);
    setUser({ id: DEMO_USER_ID, email: DEMO_EMAIL });
    setLoading(false);
  }, []);

  const logout = useCallback(async () => {
    if (isDemoMode()) {
      exitDemoMode();
      setDemo(false);
      setProfile(null);
      setUser(null);
      return;
    }
    if (supabase) {
      await supabase.auth.signOut();
    }
    setProfile(null);
    setUser(null);
  }, []);

  const updateProfile = useCallback(
    async (input: ProfileInput) => {
      if (!profile) throw new Error("No profile is loaded.");
      if (isDemoMode()) {
        const next = { ...profile, ...input, updated_at: new Date().toISOString() };
        storeDemoProfile(next);
        setProfile(next);
        return;
      }
      const next = await saveProfile(profile, input);
      setProfile(next);
    },
    [profile]
  );

  const refreshProfile = useCallback(async () => {
    if (isDemoMode()) {
      const stored = getStoredDemoProfile();
      if (stored) setProfile(stored);
      return;
    }
    if (!supabase) return;
    const id = profile?.id ?? user?.id;
    if (!id) return;
    try {
      const refreshed = await loadRemoteProfile(id, {}, user?.email);
      setProfile(refreshed);
    } catch (error) {
      console.error(error);
    }
  }, [profile?.id, user?.id, user?.email]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      profile,
      loading,
      demo,
      configured: isSupabaseConfigured,
      demoEmail: DEMO_EMAIL,
      signIn,
      signUp,
      demoLogin,
      logout,
      updateProfile,
      refreshProfile,
    }),
    [
      user,
      profile,
      loading,
      demo,
      signIn,
      signUp,
      demoLogin,
      logout,
      updateProfile,
      refreshProfile,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside an AuthProvider.");
  return context;
}
