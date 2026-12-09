import z from "zod/v4";

/*
<block
	name="genres"
	same-as="api/src/models/utils/genres.ts:genres"
	same-as-pattern='"(?P<value>[^"]+)"'
>
*/
export const Genre = z.enum([
	"action",
	"adventure",
	"animation",
	"comedy",
	"crime",
	"documentary",
	"drama",
	"family",
	"fantasy",
	"history",
	"horror",
	"music",
	"mystery",
	"romance",
	"science-fiction",
	"thriller",
	"war",
	"western",
	"kids",
	"reality",
	"politics",
	"soap",
	"talk",
]);
// </block>
export type Genre = z.infer<typeof Genre>;
