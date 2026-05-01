import type { ImageSourcePropType } from "react-native";

const mockLook = require("../../../assets/mock-look.png");

export type MockLook = {
  id: string;
  rank: number;
  name: string;
  match: number;
  verdict: string;
  askFor: string;
  upkeep: string;
  note: string;
  image: ImageSourcePropType;
};

export const mockLooks: MockLook[] = [
  {
    id: "soft-crop",
    rank: 1,
    name: "Soft textured crop",
    match: 92,
    verdict: "Best match",
    askFor: "textured mid crop",
    upkeep: "3 weeks",
    note: "Clean enough for real life. Still looks like you.",
    image: mockLook
  },
  {
    id: "side-part",
    rank: 2,
    name: "Side part taper",
    match: 86,
    verdict: "Sharper",
    askFor: "low taper side part",
    upkeep: "4 weeks",
    note: "More polished, slightly more maintenance.",
    image: mockLook
  },
  {
    id: "natural-wave",
    rank: 3,
    name: "Natural wave",
    match: 81,
    verdict: "Low effort",
    askFor: "soft scissor shape",
    upkeep: "5 weeks",
    note: "The casual option. Not lazy, just believable.",
    image: mockLook
  },
  {
    id: "short-crop",
    rank: 4,
    name: "Short crop",
    match: 76,
    verdict: "Clean reset",
    askFor: "short crop taper",
    upkeep: "3 weeks",
    note: "Simple and hard to mess up.",
    image: mockLook
  }
];

export function getMockLook(lookId: string) {
  return mockLooks.find((look) => look.id === lookId) ?? mockLooks[0];
}
