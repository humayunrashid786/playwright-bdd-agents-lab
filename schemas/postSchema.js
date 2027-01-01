
const { z } = require('zod');

const postSchema = z.object({
  userId: z.number(),
  id: z.number(),
  title: z.string(),
  body: z.string()
});

module.exports = { postSchema };
