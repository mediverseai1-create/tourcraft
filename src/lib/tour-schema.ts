import { z } from "zod";

export const stepSchema = z.object({
  id: z.string().min(1).max(60),
  title: z.string().trim().max(120),
  body: z.string().trim().max(600),
  imageUrl: z.string().url().max(500).nullable().optional(),
});
export type Step = z.infer<typeof stepSchema>;

export const tourSchema = z.object({
  title: z.string().trim().min(1, "Give the tour a title.").max(120),
  description: z.string().trim().max(1000),
  steps: z.array(stepSchema).max(40, "A tour can have up to 40 steps."),
});
export type TourInput = z.infer<typeof tourSchema>;
