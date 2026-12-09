import { z } from "zod/v4";
import { KImage } from "./utils/images";
import { zdate } from "./utils/utils";

export const Extra = z.object({
	/*
	<block
		name="extra-kinds"
		same-as="api/src/models/entry/extra.ts:extra-kinds"
		same-as-pattern='"(?P<value>[^"]+)"'
	>
	*/
	kind: z.enum([
		"other",
		"trailer",
		"interview",
		"behind-the-scene",
		"deleted-scene",
		"blooper",
	]),
	// </block>
	id: z.string(),
	slug: z.string(),
	name: z.string(),
	runtime: z.number().nullable(),
	thumbnail: KImage.nullable(),

	createdAt: zdate(),
	updatedAt: zdate(),

	progress: z.object({
		percent: z.int().min(0).max(100),
		time: z.int().min(0),
		playedDate: zdate().nullable(),
	}),
});
export type Extra = z.infer<typeof Extra>;
