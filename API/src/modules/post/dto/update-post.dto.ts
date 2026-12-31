import { createZodDto, requireAnyField } from "@/shared/zod";
import { createPostSchema } from "./create-post.dto";

const updatePostSchema = requireAnyField(createPostSchema.partial());

export class UpdatePostDto extends createZodDto(updatePostSchema) {}
