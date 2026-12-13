import z from "zod";

export function reviewSchema() {
  return z.object({
    rating: z.number().min(1).max(5),
    comment: z.string().min(0).max(1000),
    reply: z.string().min(0),
  })
}