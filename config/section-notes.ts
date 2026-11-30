import type { SectionId, SectionNoteConfig } from "@/config/types";

export const sectionNotes: Partial<Record<SectionId, SectionNoteConfig>> = {
  experience: {
    text: "Currently shipping\nAI at Skribe",
    side: "right",
  },
  skills: {
    text: "What I reach for\nday to day",
    side: "left",
  },
};
