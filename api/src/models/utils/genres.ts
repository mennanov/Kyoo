import { t } from "elysia";

/*
<block
	name="genres"
	same-as="
		front/src/models/utils/genre.ts:genres,
		scanner/scanner/models/genre.py#/Genre
	"
	same-as-pattern='"(?P<value>[^"]+)"'
>
*/
export const Genre = t.UnionEnum([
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
export type Genre = typeof Genre.static;
