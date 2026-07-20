// 問題は problems.md を参照

import { z } from "zod";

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
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
  email: z.string().email(),
  tags: z.string().array(),
});
