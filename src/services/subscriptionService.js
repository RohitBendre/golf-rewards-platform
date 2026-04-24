import { supabase } from "./supabase";

export const getSubscription = async (userId) => {
  const { data, error } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  return { data, error };
};

export const createSubscription = async (userId, plan) => {
  const startDate = new Date();

  const endDate = new Date();

  if (plan === "monthly") {
    endDate.setMonth(endDate.getMonth() + 1);
  } else {
    endDate.setFullYear(endDate.getFullYear() + 1);
  }

  const { data, error } = await supabase
    .from("subscriptions")
    .insert([
      {
        user_id: userId,
        plan,
        status: "active",
        start_date: startDate.toISOString(),
        end_date: endDate.toISOString(),
      },
    ]);

  return { data, error };
};