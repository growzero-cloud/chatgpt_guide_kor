#!/usr/bin/env python3
"""Pure-stdlib validation for the repository's static guide site."""

from __future__ import annotations

import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"


class DocumentParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: list[str] = []
        self.references: list[tuple[str, str, int]] = []

    def _collect(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        for key, value in attrs:
            if not value:
                continue
            if key == "id":
                self.ids.append(value)
            if key in {"href", "src"}:
                self.references.append((key, value.strip(), self.getpos()[0]))

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self._collect(tag, attrs)

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self._collect(tag, attrs)


def parse_html(path: Path) -> DocumentParser:
    parser = DocumentParser()
    parser.feed(path.read_text(encoding="utf-8"))
    parser.close()
    return parser


def main() -> int:
    errors: list[str] = []

    for required in ("README.md", "index.html"):
        if not (ROOT / required).is_file():
            errors.append(f"필수 파일 없음: {required}")

    if errors:
        for error in errors:
            print(f"ERROR: {error}")
        return 1

    parser = parse_html(INDEX)
    id_counts = Counter(parser.ids)
    for value, count in sorted(id_counts.items()):
        if count > 1:
            errors.append(f"index.html에 중복 id '{value}' {count}개")

    known_ids = set(parser.ids)
    for attr, raw, line in parser.references:
        if not raw:
            continue
        if raw.startswith("#"):
            fragment = unquote(raw[1:])
            if fragment and fragment not in known_ids:
                errors.append(f"index.html:{line} 존재하지 않는 내부 앵커: {raw}")
            continue

        parsed = urlsplit(raw)
        if parsed.scheme or parsed.netloc or raw.startswith("//"):
            continue

        local_path = unquote(parsed.path)
        if not local_path or local_path == "/":
            continue
        if local_path.startswith("/"):
            errors.append(
                f"index.html:{line} 프로젝트 Pages에서 깨질 수 있는 루트 절대경로: {raw}"
            )
            continue

        target = (ROOT / local_path).resolve()
        try:
            target.relative_to(ROOT.resolve())
        except ValueError:
            errors.append(f"index.html:{line} 저장소 밖을 가리키는 {attr}: {raw}")
            continue

        if target.is_dir():
            target = target / "index.html"
        if not target.is_file():
            errors.append(f"index.html:{line} 없는 로컬 파일을 가리킴: {raw}")
            continue

        if parsed.fragment and target == INDEX.resolve():
            fragment = unquote(parsed.fragment)
            if fragment not in known_ids:
                errors.append(
                    f"index.html:{line} 존재하지 않는 index 앵커: #{fragment}"
                )

    if errors:
        for error in errors:
            print(f"ERROR: {error}")
        print(f"정적 검증 실패: {len(errors)}건")
        return 1

    print(
        "정적 검증 통과: "
        f"id {len(parser.ids)}개, href/src {len(parser.references)}개, "
        "중복 id·깨진 내부 앵커·없는 로컬 파일 없음"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
