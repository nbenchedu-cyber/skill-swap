import { supabase } from "./supabase";
import {
  createDemoSwap,
  getDemoProfiles,
  getDemoSwapsWithProfiles,
  isDemoMode,
  storeDemoProfile,
  updateDemoSwapStatus,
} from "./demoData";
import type {
  NewSwapInput,
  Profile,
  ProfileInput,
  SwapStatus,
  SwapWithProfiles,
} from "./types";

function requireClient() {
  if (!supabase) {
    throw new Error(
      "Supabase is not configured. Add SUPABASE_URL and SUPABASE_ANON_KEY to use live accounts."
    );
  }
  return supabase;
}

export async function fetchProfiles(me: Profile): Promise<Profile[]> {
  if (isDemoMode()) return getDemoProfiles(me);
  const client = requireClient();
  const { data, error } = await client
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(120);
  if (error) throw new Error(error.message);
  return ((data ?? []) as Profile[]).filter((profile) => profile.id !== me.id);
}

export async function fetchSwaps(me: Profile): Promise<SwapWithProfiles[]> {
  if (isDemoMode()) return getDemoSwapsWithProfiles(me);
  const client = requireClient();
  const { data, error } = await client
    .from("swap_requests")
    .select("*")
    .or(`sender_id.eq.${me.id},receiver_id.eq.${me.id}`)
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);

  const swaps = data ?? [];
  if (swaps.length === 0) return [];

  const ids = Array.from(
    new Set(swaps.flatMap((swap) => [swap.sender_id, swap.receiver_id]))
  );
  const { data: people, error: peopleError } = await client
    .from("profiles")
    .select("*")
    .in("id", ids);
  if (peopleError) throw new Error(peopleError.message);

  const byId = new Map(
    ((people ?? []) as Profile[]).map((profile) => [profile.id, profile])
  );
  return swaps.map((swap) => ({
    ...swap,
    sender: byId.get(swap.sender_id) ?? me,
    receiver: byId.get(swap.receiver_id) ?? me,
  })) as SwapWithProfiles[];
}

export async function createSwap(
  me: Profile,
  receiverId: string,
  input: NewSwapInput
): Promise<void> {
  if (isDemoMode()) {
    createDemoSwap(me, receiverId, input);
    return;
  }
  const client = requireClient();
  const { error } = await client.from("swap_requests").insert({
    sender_id: me.id,
    receiver_id: receiverId,
    ...input,
  });
  if (error) throw new Error(error.message);
}

export async function setSwapStatus(
  id: string,
  status: SwapStatus
): Promise<void> {
  if (isDemoMode()) {
    updateDemoSwapStatus(id, status);
    return;
  }
  const client = requireClient();
  const { error } = await client
    .from("swap_requests")
    .update({ status })
    .eq("id", id);
  if (error) throw new Error(error.message);
}

export async function saveProfile(
  me: Profile,
  input: ProfileInput
): Promise<Profile> {
  if (isDemoMode()) {
    const next = { ...me, ...input, updated_at: new Date().toISOString() };
    storeDemoProfile(next);
    return next;
  }
  const client = requireClient();
  const { data, error } = await client
    .from("profiles")
    .update({ ...input, updated_at: new Date().toISOString() })
    .eq("id", me.id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  await client.auth.updateUser({ data: { full_name: input.full_name } });
  return data as Profile;
}
