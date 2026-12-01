import { createContext, useContext } from "react";

export const TimeContext = createContext({ time: "morning", setTime: () => {} });
export const useTime = () => useContext(TimeContext);

export const TIME_KEYS = ["morning", "noon", "dusk"];

/** Each time of day owns a few topics, so the sky also filters what you read. */
export const TIMES = {
  morning: { label: "Morning", range: "6 am – 11 am", blurb: "Wake up, move, eat well.", title: "Good morning reads", cats: ["Fitness", "Wellness"] },
  noon: { label: "Midday", range: "11 am – 5 pm", blurb: "Focus, fuel, beat the slump.", title: "Midday fuel", cats: ["Nutrition", "Medical"] },
  dusk: { label: "Evening", range: "5 pm – late", blurb: "Unwind, sleep, recover.", title: "Evening wind-down", cats: ["Mental Health", "Wellness"] },
};

export const CATEGORIES = ["Mental Health", "Nutrition", "Fitness", "Wellness", "Medical"];

export const timeFromHour = (h) => (h >= 5 && h < 11 ? "morning" : h >= 11 && h < 17 ? "noon" : "dusk");

const norm = (s) => String(s || "").trim().toLowerCase();
export const sameCat = (a, b) => norm(a) === norm(b);
export const inSlot = (post, key) => TIMES[key]?.cats.some((c) => sameCat(c, post.category));
