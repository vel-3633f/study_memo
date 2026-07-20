// 問題は problems.md を参照

import { z } from "zod";
import testData from "./test-data.json";

// const userSchema = z.object({
//   name: z.string(),
//   age: z.number(),
// });

// const result = userSchema.parse({ name: "太郎", age: 25 });
// console.log(result);

// try {
//   userSchema.parse({ name: "悠仁", age: "25" });
// } catch (e) {
//   console.log(e);
// }

const reviewSchema = z.object({
  productName: z.string().trim().min(1),
  rating: z.number().int().min(1).max(5),
  comment: z.string().optional(),
  email: z.string().email(),
  tags: z.string().array().default([]),
});

// console.log(reviewSchema.safeParse(testData.valid));
// console.log(reviewSchema.safeParse(testData.invalidRatingOutOfRange));
// console.log(reviewSchema.safeParse(testData.invalidRatingNotInteger));
console.log(reviewSchema.safeParse(testData.invalidEmail));
