import { supabase } from "./supabase";

export const getCharities = async () => {
  const { data, error } = await supabase
    .from("charities")
    .select("*")
    .order("name");

  return { data, error };
};

export const getUserCharity = async (userId) => {
  const { data, error } = await supabase
    .from("user_charities")
    .select("*, charities(name)")
    .eq("user_id", userId)
    .limit(1)
    .single();

  return { data, error };
};

export const saveUserCharity = async (
  userId,
  charityId,
  donationPercent
) => {
  const { data: existing } = await supabase
    .from("user_charities")
    .select("id")
    .eq("user_id", userId)
    .maybeSingle();

  if (existing) {
    return await supabase
      .from("user_charities")
      .update({
        charity_id: charityId,
        donation_percent: donationPercent,
      })
      .eq("user_id", userId);
  }

  return await supabase
    .from("user_charities")
    .insert([
      {
        user_id: userId,
        charity_id: charityId,
        donation_percent: donationPercent,
      },
    ]);
};