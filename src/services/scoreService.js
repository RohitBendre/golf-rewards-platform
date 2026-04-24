import { supabase } from "./supabase";

export const addScore = async (userId, score, playedOn) => {
  const { data, error } = await supabase
    .from("scores")
    .insert([
      {
        user_id: userId,
        score: Number(score),
        played_on: playedOn,
      },
    ]);

  return { data, error };
};

export const getScores = async (userId) => {
  const { data, error } = await supabase
    .from("scores")
    .select("*")
    .eq("user_id", userId)
    .order("played_on", { ascending: false });

  return { data, error };
};

export const deleteOldScores = async (userId) => {
  const { data } = await supabase
    .from("scores")
    .select("id")
    .eq("user_id", userId)
    .order("played_on", { ascending: false });

  if (data && data.length > 5) {
    const oldIds = data.slice(5).map((item) => item.id);

    await supabase.from("scores").delete().in("id", oldIds);
  }
};