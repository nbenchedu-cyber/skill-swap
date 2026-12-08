import type { Profile, SwapRequest, SwapStatus, SwapWithProfiles } from "./types";

export const DEMO_USER_ID = "demo-yasmine";
export const DEMO_EMAIL = "demo@skillswap.dz";
export const DEMO_PASSWORD = "skillswap";

const DEMO_FLAG = "skillswap:demo-mode";
const DEMO_PROFILE_KEY = "skillswap:demo-profile";
const DEMO_SWAPS_KEY = "skillswap:demo-swaps";

const now = new Date();
const tomorrowAt = (hour: number, minute: number) => {
  const date = new Date(now);
  date.setDate(date.getDate() + 1);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
};
const inDaysAt = (days: number, hour: number, minute: number) => {
  const date = new Date(now);
  date.setDate(date.getDate() + days);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
};

export const demoUser: Profile = {
  id: DEMO_USER_ID,
  full_name: "Yasmine Amrani",
  school: "ESC Koléa",
  level: "L3",
  bio: "Business student who thinks the best study group is a fair trade. I explain accounting like a story and I am currently learning to make Excel do the heavy lifting.",
  availability: "Weekdays after 17:00 · Saturday mornings",
  offered_skills: ["Financial Accounting", "English & French"],
  needed_skills: ["Excel & Data Analysis", "B2B & Digital Marketing"],
  created_at: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 40).toISOString(),
  updated_at: new Date().toISOString(),
};

export const demoProfiles: Profile[] = [
  {
    id: "demo-amine",
    full_name: "Amine Khelifi",
    school: "ESC Koléa",
    level: "M1",
    bio: "Data-minded M1 student. I build clean dashboards, automate repetitive reports and can teach Excel without the jargon. Accounting is my current weak spot.",
    availability: "Tue & Thu after 18:00",
    offered_skills: ["Excel & Data Analysis", "Information Systems"],
    needed_skills: ["Financial Accounting", "Public Speaking"],
    created_at: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 30).toISOString(),
  },
  {
    id: "demo-sofia",
    full_name: "Sofia Mansouri",
    school: "ESC Koléa",
    level: "L3",
    bio: "Design lead for the campus entrepreneurship club. I can turn a messy brief into a sharp visual system. Looking to strengthen my macroeconomics and French presentation skills.",
    availability: "Mon, Wed & Fri · 16:00–19:00",
    offered_skills: ["Graphic Design", "B2B & Digital Marketing"],
    needed_skills: ["Macroeconomics", "English & French"],
    created_at: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 25).toISOString(),
  },
  {
    id: "demo-nadia",
    full_name: "Nadia Cherif",
    school: "ESC Koléa",
    level: "L3",
    bio: "Marketing track, debate society regular. I can help you structure a pitch that lands and a B2B case study that actually makes sense.",
    availability: "Weekends · 10:00–16:00",
    offered_skills: ["B2B & Digital Marketing", "Public Speaking"],
    needed_skills: ["Excel & Data Analysis", "English & French"],
    created_at: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 22).toISOString(),
  },
  {
    id: "demo-ilyes",
    full_name: "Ilyes Saadi",
    school: "ESC Koléa",
    level: "M2",
    bio: "Finance and analytics double-track. I teach spreadsheets through real company cases. Want to trade for a clearer marketing framework and better decks.",
    availability: "Weekdays · 19:00 onwards",
    offered_skills: ["Excel & Data Analysis", "Inferential Statistics"],
    needed_skills: ["B2B & Digital Marketing", "Financial Accounting"],
    created_at: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 18).toISOString(),
  },
  {
    id: "demo-meriem",
    full_name: "Meriem Haddad",
    school: "ESC Koléa",
    level: "L2",
    bio: "Languages and public speaking are my home turf. I am preparing for a stats-heavy semester and would love a patient study partner.",
    availability: "Tue & Sat afternoons",
    offered_skills: ["Public Speaking", "English & French"],
    needed_skills: ["Inferential Statistics", "Financial Accounting"],
    created_at: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 15).toISOString(),
  },
  {
    id: "demo-walid",
    full_name: "Walid Rahmani",
    school: "ESC Koléa",
    level: "M1",
    bio: "Brand strategy and design. I have run two campus campaigns end-to-end. Looking for help making sense of regressions and speaking comfortably on stage.",
    availability: "Thursday evenings · Sunday",
    offered_skills: ["Graphic Design", "B2B & Digital Marketing"],
    needed_skills: ["Inferential Statistics", "Public Speaking"],
    created_at: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 12).toISOString(),
  },
  {
    id: "demo-ryan",
    full_name: "Rayan Bouzid",
    school: "ESC Koléa",
    level: "M2",
    bio: "Quantitative methods tutor and macroeconomics enthusiast. I explain models with intuition first, notation second.",
    availability: "Mon & Thu · after 17:30",
    offered_skills: ["Inferential Statistics", "Macroeconomics"],
    needed_skills: ["Information Systems", "Excel & Data Analysis"],
    created_at: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 9).toISOString(),
  },
  {
    id: "demo-lina",
    full_name: "Lina Bensalem",
    school: "ESC Koléa",
    level: "L1",
    bio: "First-year student, bilingual and very comfortable presenting. I am building a stronger base in accounting and macro.",
    availability: "Wednesday & Friday · 14:00–18:00",
    offered_skills: ["English & French", "Public Speaking"],
    needed_skills: ["Financial Accounting", "Macroeconomics"],
    created_at: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 6).toISOString(),
  },
  {
    id: "demo-karim",
    full_name: "Karim Belkacem",
    school: "ESC Koléa",
    level: "M1",
    bio: "Accounting TA in the making. I like distilling double-entry into a repeatable method. Looking for design help on a student venture.",
    availability: "Friday after 16:00",
    offered_skills: ["Financial Accounting", "Information Systems"],
    needed_skills: ["Graphic Design", "Public Speaking"],
    created_at: new Date(now.getTime() - 1000 * 60 * 60 * 24 * 4).toISOString(),
  },
];

function baseDemoSwaps(): SwapRequest[] {
  return [
    {
      id: "swap-demo-1",
      sender_id: "demo-amine",
      receiver_id: DEMO_USER_ID,
      topic: "Pivot tables for accounting reports",
      skill: "Excel & Data Analysis",
      proposed_time: tomorrowAt(17, 30),
      duration_minutes: 60,
      message: "Bring one of your accounting exercises. We will rebuild the report in Excel from scratch.",
      status: "pending",
      created_at: new Date(now.getTime() - 1000 * 60 * 60 * 16).toISOString(),
    },
    {
      id: "swap-demo-2",
      sender_id: "demo-sofia",
      receiver_id: DEMO_USER_ID,
      topic: "B2B case study: structure and storytelling",
      skill: "B2B & Digital Marketing",
      proposed_time: inDaysAt(3, 16, 0),
      duration_minutes: 90,
      message: "I will bring the marketing framework. You bring the accounting case we discussed.",
      status: "accepted",
      created_at: new Date(now.getTime() - 1000 * 60 * 60 * 52).toISOString(),
    },
    {
      id: "swap-demo-3",
      sender_id: DEMO_USER_ID,
      receiver_id: "demo-ilyes",
      topic: "Excel basics for finance students",
      skill: "Excel & Data Analysis",
      proposed_time: inDaysAt(2, 19, 0),
      duration_minutes: 60,
      message: "Could we start with lookups and pivot tables? I can trade a full accounting debrief in return.",
      status: "pending",
      created_at: new Date(now.getTime() - 1000 * 60 * 60 * 5).toISOString(),
    },
  ];
}

export function enterDemoMode(): Profile {
  localStorage.setItem(DEMO_FLAG, "1");
  const profile = getStoredDemoProfile() ?? demoUser;
  if (!localStorage.getItem(DEMO_PROFILE_KEY)) {
    localStorage.setItem(DEMO_PROFILE_KEY, JSON.stringify(demoUser));
  }
  if (!localStorage.getItem(DEMO_SWAPS_KEY)) {
    localStorage.setItem(DEMO_SWAPS_KEY, JSON.stringify(baseDemoSwaps()));
  }
  return profile;
}

export function isDemoMode(): boolean {
  return localStorage.getItem(DEMO_FLAG) === "1";
}

export function exitDemoMode(): void {
  localStorage.removeItem(DEMO_FLAG);
}

export function getStoredDemoProfile(): Profile | null {
  try {
    const raw = localStorage.getItem(DEMO_PROFILE_KEY);
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch {
    return null;
  }
}

export function storeDemoProfile(profile: Profile): void {
  localStorage.setItem(DEMO_PROFILE_KEY, JSON.stringify(profile));
}

export function getDemoProfiles(currentProfile: Profile): Profile[] {
  return [currentProfile, ...demoProfiles.filter((p) => p.id !== currentProfile.id)];
}

export function getStoredDemoSwaps(): SwapRequest[] {
  try {
    const raw = localStorage.getItem(DEMO_SWAPS_KEY);
    if (!raw) {
      const seeded = baseDemoSwaps();
      localStorage.setItem(DEMO_SWAPS_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return JSON.parse(raw) as SwapRequest[];
  } catch {
    return baseDemoSwaps();
  }
}

export function storeDemoSwaps(swaps: SwapRequest[]): void {
  localStorage.setItem(DEMO_SWAPS_KEY, JSON.stringify(swaps));
}

export function getDemoSwapsWithProfiles(
  currentProfile: Profile
): SwapWithProfiles[] {
  const people = new Map(
    getDemoProfiles(currentProfile).map((profile) => [profile.id, profile])
  );
  return getStoredDemoSwaps()
    .filter(
      (swap) =>
        swap.sender_id === currentProfile.id || swap.receiver_id === currentProfile.id
    )
    .map((swap) => ({
      ...swap,
      sender: people.get(swap.sender_id) ?? currentProfile,
      receiver: people.get(swap.receiver_id) ?? currentProfile,
    }))
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
}

export function createDemoSwap(
  sender: Profile,
  receiverId: string,
  input: Omit<SwapRequest, "id" | "sender_id" | "receiver_id" | "status" | "created_at">
): SwapRequest {
  const swap: SwapRequest = {
    ...input,
    id: `swap-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    sender_id: sender.id,
    receiver_id: receiverId,
    status: "pending",
    created_at: new Date().toISOString(),
  };
  storeDemoSwaps([swap, ...getStoredDemoSwaps()]);
  return swap;
}

export function updateDemoSwapStatus(id: string, status: SwapStatus): void {
  const swaps = getStoredDemoSwaps().map((swap) =>
    swap.id === id ? { ...swap, status, updated_at: new Date().toISOString() } : swap
  );
  storeDemoSwaps(swaps);
}

export function resetDemoData(): void {
  localStorage.setItem(DEMO_PROFILE_KEY, JSON.stringify(demoUser));
  localStorage.setItem(DEMO_SWAPS_KEY, JSON.stringify(baseDemoSwaps()));
}
