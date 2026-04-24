import { supabase } from "./supabase";

const generateNumbers = () => {
  const numbers = [];

  while (numbers.length < 5) {
    const num = Math.floor(Math.random() * 45) + 1;

    if (!numbers.includes(num)) {
      numbers.push(num);
    }
  }

  return numbers;
};

const checkMatches = (userScores, winningNumbers) => {
  return userScores.filter((num) =>
    winningNumbers.includes(num)
  ).length;
};

export const runMonthlyDraw = async () => {
  const today = new Date();

  const drawMonth = today.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const winningNumbers = generateNumbers();

  const { data: drawData, error } = await supabase
    .from("draws")
    .insert([
      {
        draw_month: drawMonth,
        winning_numbers: winningNumbers.join(", "),
        status: "published",
      },
    ])
    .select()
    .single();

  if (error) return { error };

  const drawId = drawData.id;

  const { data: users } = await supabase
    .from("profiles")
    .select("id");

  for (const user of users) {
    const { data: scores } = await supabase
      .from("scores")
      .select("score")
      .eq("user_id", user.id)
      .order("played_on", { ascending: false })
      .limit(5);

    if (!scores || scores.length < 5) continue;

    const userNumbers = scores.map((item) => item.score);

    const matches = checkMatches(
      userNumbers,
      winningNumbers
    );

    if (matches >= 3) {
      await supabase.from("winners").insert([
        {
          draw_id: drawId,
          user_id: user.id,
          match_type: `${matches}-match`,
          prize_amount:
            matches === 5 ? 10000 :
            matches === 4 ? 5000 : 1000,
          payment_status: "pending",
        },
      ]);
    }
  }

  return { data: drawData };
};

export const getLatestDraw = async () => {
  const { data, error } = await supabase
    .from("draws")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  return { data, error };
};

export const simulateDraw = async () => {
  const winningNumbers = generateNumbers();

  const { data: users } = await supabase
    .from("profiles")
    .select("id");

  let match3 = 0;
  let match4 = 0;
  let match5 = 0;

  for (const user of users) {
    const { data: scores } = await supabase
      .from("scores")
      .select("score")
      .eq("user_id", user.id)
      .limit(5);

    if (!scores || scores.length < 5) continue;

    const userNumbers = scores.map((item) => item.score);

    const matches = checkMatches(
      userNumbers,
      winningNumbers
    );

    if (matches === 3) match3++;
    if (matches === 4) match4++;
    if (matches === 5) match5++;
  }

  return {
    winningNumbers: winningNumbers.join(", "),
    match3,
    match4,
    match5,
  };
};