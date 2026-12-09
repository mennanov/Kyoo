from __future__ import annotations
from datetime import datetime
from typing import Any, Literal

from pydantic import Field

from .videos import Guess
from ..utils import Model


class Request(Model, extra="allow"):
	pk: int | None = Field(exclude=True, default=None)
	kind: Literal["episode", "movie"]
	title: str
	year: int | None
	external_id: dict[str, str]
	videos: list[Request.Video]
	# only for refreshes
	show_id: str | None = None

	class Video(Model):
		id: str
		episodes: list[Guess.Episode]


class CreateRequest(Model):
	title: str
	year: int | None
	external_id: dict[str, str]
	videos: list[Request.Video]


class RequestRet(Model):
	id: str
	kind: Literal["episode", "movie"]
	title: str
	year: int | None
	# <block
	#   name="scan-request-status"
	#   same-as="front/src/models/video.ts:scan-request-status"
	#   same-as-pattern='"(?P<value>[^"]+)"'
	# >
	status: Literal[
		"pending",
		"running",
		"failed",
	]
	# </block>
	videos: list[str]
	error: dict[str, Any] | None
	started_at: datetime | None
