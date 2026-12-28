#!/usr/bin/env python3
"""
Generate spoken MP3 narrations and word-level timing JSON sidecars for blog
articles and thoughts using Microsoft's neural TTS voices via edge-tts.

Usage:
  .venv-tts/bin/python scripts/generate_audio.py
  .venv-tts/bin/python scripts/generate_audio.py --only ai-assisted-software-engineering-workflow --force
  .venv-tts/bin/python scripts/generate_audio.py --voice en-US-BrianNeural
"""

from __future__ import annotations

import argparse
import asyncio
import json
import re
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
CONTENT_DIRS = {
    "blog": ROOT / "src" / "content" / "blog",
    "thoughts": ROOT / "src" / "content" / "thoughts",
}
OUTPUT_ROOT = ROOT / "public" / "audio"
DEFAULT_VOICE = "en-US-BrianNeural"
DEFAULT_RATE = "-2%"
CONCURRENCY = 3


def parse_frontmatter(raw: str) -> tuple[dict[str, str], str]:
    match = re.match(r"^---\s*\n(.*?)\n---\s*\n(.*)$", raw, flags=re.DOTALL)
    if not match:
        return {}, raw
    fm_block, body = match.group(1), match.group(2)
    meta: dict[str, str] = {}
    for line in fm_block.splitlines():
        if ":" not in line:
            continue
        key, val = line.split(":", 1)
        meta[key.strip()] = val.strip().strip('"').strip("'")
    return meta, body


def clean_inline_math(expr: str) -> str:
    s = expr.strip()
    replacements = [
        (r"\\mathbb\{R\}\^\{?768\}?", "768-dimensional vector space"),
        (r"\\mathbb\{R\}\^\{?N\s*\\times\s*d\}?", "N by d space"),
        (r"\\mathbb\{R\}\^\{?M\s*\\times\s*d\}?", "M by d space"),
        (r"\\mathbb\{R\}\^d", "d-dimensional space"),
        (r"\\mathcal\{N\}\(v\)", "the neighborhood of v"),
        (r"\\operatorname\{AGG\}", "aggregation"),
        (r"\\langle\s*([^,]+),\s*([^\\]+)\\rangle", r"inner product of \1 and \2"),
        (r"\\in", "in"),
        (r"\\tilde\{([^}]+)\}", r"\1"),
        (r"\\sigma", "sigma"),
        (r"\\top", "transpose"),
        (r"\^\{?\(([^)]+)\)\}?", ""),
        (r"_\{([^}]+)\}", r" \1"),
        (r"_([a-zA-Z0-9])", r" \1"),
        (r"\\", ""),
        (r"[{}]", ""),
    ]
    for pattern, repl in replacements:
        s = re.sub(pattern, repl, s)
    return re.sub(r"\s+", " ", s).strip()


def clean_inline_text(text: str) -> str:
    s = re.sub(r"<sup>.*?</sup>", "", text)
    s = re.sub(r"!\[[^\]]*\]\([^)]+\)", "", s)
    s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)
    s = re.sub(r"\$([^$\n]+)\$", lambda m: clean_inline_math(m.group(1)), s)
    s = re.sub(r"`([^`]+)`", r"\1", s)
    s = re.sub(r"\*\*([^*]+)\*\*", r"\1", s)
    s = re.sub(r"\*([^*]+)\*", r"\1", s)

    spoken_fixes = [
        (r"\bRecall@k\b", "Recall at k"),
        (r"\bNDCG@k\b", "NDCG at k"),
        (r"\bNDCG@10\b", "NDCG at 10"),
        (r"\bMRR@10\b", "MRR at 10"),
        (r"\b(\d+)x\b", r"\1 times"),
        (r"\bCOBOL\b", "Cobol"),
        (r"\bASTs?\b", "abstract syntax trees"),
    ]
    for pattern, repl in spoken_fixes:
        s = re.sub(pattern, repl, s)

    return re.sub(r"\s+", " ", s).strip()


def _is_block_boundary(line: str) -> bool:
    return (
        not line
        or line.startswith(("#", "```", "$$", ">", "|", "<figure", "<aside"))
        or bool(re.match(r"^(?:[-*]|\d+\.)\s+", line))
    )


def extract_spoken_blocks(raw: str) -> list[dict[str, str]]:
    """
    Parse Markdown into ordered spoken blocks matching the rendered HTML DOM 1-to-1:
    title, optional description, then h2, h3, p, li, blockquote (stopping before References).
    """
    meta, body = parse_frontmatter(raw)
    body = re.split(r"^##\s+References\b.*$", body, maxsplit=1, flags=re.MULTILINE)[0]

    blocks: list[dict[str, str]] = []
    if title := meta.get("title"):
        t = clean_inline_text(title)
        if t:
            blocks.append({"kind": "title", "text": t.rstrip(".") + "."})
    if desc := meta.get("description"):
        d = clean_inline_text(desc)
        if d:
            blocks.append({"kind": "description", "text": d.rstrip(".") + "."})

    lines = body.splitlines()
    i = 0
    n = len(lines)

    while i < n:
        stripped = lines[i].strip()

        if not stripped:
            i += 1
            continue

        if stripped.startswith("```"):
            i += 1
            while i < n and not lines[i].strip().startswith("```"):
                i += 1
            i += 1
            continue

        if stripped.startswith("<figure"):
            while i < n and "</figure>" not in lines[i]:
                i += 1
            i += 1
            continue

        if stripped.startswith("<aside"):
            aside_lines = []
            while i < n:
                aside_lines.append(lines[i])
                if "</aside>" in lines[i]:
                    i += 1
                    break
                i += 1
            aside_html = "\n".join(aside_lines)
            for tag, inner in re.findall(r"<(p|li)\b[^>]*>(.*?)</\1>", aside_html, flags=re.DOTALL | re.IGNORECASE):
                plain = re.sub(r"<[^>]+>", "", inner)
                text = clean_inline_text(plain)
                if text:
                    if tag.lower() == "p" and not text.endswith((".", "?", "!")):
                        text += "."
                    blocks.append({"kind": tag.lower(), "text": text})
            continue

        if stripped.startswith("$$"):
            if stripped != "$$" and stripped.endswith("$$"):
                i += 1
                continue
            i += 1
            while i < n and not lines[i].strip().endswith("$$"):
                i += 1
            i += 1
            continue

        if re.match(r"^[-*_]{3,}$", stripped):
            i += 1
            continue

        if stripped.startswith("|") and stripped.endswith("|"):
            while i < n and lines[i].strip().startswith("|"):
                i += 1
            continue

        heading_match = re.match(r"^(#{2,4})\s+(.+)$", stripped)
        if heading_match:
            level = len(heading_match.group(1))
            text = clean_inline_text(heading_match.group(2))
            if text:
                if not text.endswith((".", "?", "!")):
                    text += "."
                blocks.append({"kind": f"h{level}", "text": text})
            i += 1
            continue

        if stripped.startswith(">"):
            quote_lines = []
            while i < n and lines[i].strip().startswith(">"):
                quote_lines.append(re.sub(r"^>\s*", "", lines[i].strip()))
                i += 1
            text = clean_inline_text(" ".join(quote_lines))
            if text:
                blocks.append({"kind": "blockquote", "text": text})
            continue

        list_match = re.match(r"^(?:[-*]|\d+\.)\s+(.+)$", stripped)
        if list_match:
            item_lines = [list_match.group(1)]
            i += 1
            while i < n and not _is_block_boundary(lines[i].strip()):
                item_lines.append(lines[i].strip())
                i += 1
            text = clean_inline_text(" ".join(item_lines))
            if text:
                blocks.append({"kind": "li", "text": text})
            continue

        para_lines = [stripped]
        i += 1
        while i < n and not _is_block_boundary(lines[i].strip()):
            para_lines.append(lines[i].strip())
            i += 1
        text = clean_inline_text(" ".join(para_lines))
        if text:
            blocks.append({"kind": "p", "text": text})

    return blocks


def mp3_duration_seconds(data: bytes) -> float:
    """Compute exact playback duration by summing MPEG Layer III frame durations."""
    i, n = 0, len(data)
    total_sec = 0.0
    sr_table = {
        3: [44100, 48000, 32000],
        2: [22050, 24000, 16000],
        0: [11025, 12000, 8000],
    }
    br_v1_l3 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0]
    br_v2_l3 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0]
    while i + 4 <= n:
        if data[i] == 0xFF and (data[i + 1] & 0xE0) == 0xE0:
            ver = (data[i + 1] >> 3) & 0x03
            layer = (data[i + 1] >> 1) & 0x03
            br_idx = (data[i + 2] >> 4) & 0x0F
            sr_idx = (data[i + 2] >> 2) & 0x03
            pad = (data[i + 2] >> 1) & 0x01
            if ver in sr_table and layer == 1 and 0 < br_idx < 15 and sr_idx < 3:
                sr = sr_table[ver][sr_idx]
                br = (br_v1_l3[br_idx] if ver == 3 else br_v2_l3[br_idx]) * 1000
                samples = 1152 if ver == 3 else 576
                frame_len = int((samples / 8) * br / sr) + pad
                if frame_len > 0 and i + frame_len <= n:
                    total_sec += samples / sr
                    i += frame_len
                    continue
        i += 1
    return total_sec


async def synthesize_segment(
    sem: asyncio.Semaphore, text: str, voice: str, rate: str
) -> tuple[bytes, list[tuple[float, float, str]]]:
    async with sem:
        last_err: Exception | None = None
        for attempt in range(1, 4):
            try:
                buf = bytearray()
                words: list[tuple[float, float, str]] = []
                communicator = edge_tts.Communicate(
                    text=text, voice=voice, rate=rate, boundary="WordBoundary"
                )

                async def collect() -> None:
                    async for msg in communicator.stream():
                        mtype = msg.get("type")
                        if mtype == "audio":
                            buf.extend(msg["data"])
                        elif mtype == "WordBoundary":
                            start_s = msg["offset"] / 1e7
                            dur_s = msg["duration"] / 1e7
                            words.append((start_s, start_s + dur_s, msg["text"]))

                await asyncio.wait_for(collect(), timeout=35)
                if not buf:
                    raise RuntimeError("Empty audio chunk received")
                return bytes(buf), words
            except Exception as exc:  # noqa: BLE001
                last_err = exc
                await asyncio.sleep(attempt * 2)
        raise RuntimeError("Failed segment synthesis after 3 attempts") from last_err


async def synthesize_file(
    md_path: Path,
    out_path: Path,
    voice: str,
    rate: str,
    dry_run: bool = False,
    force: bool = False,
) -> bool:
    raw = md_path.read_text(encoding="utf-8")
    meta, _ = parse_frontmatter(raw)
    if meta.get("draft", "").lower() == "true":
        print(f"Skipping draft: {md_path.name}")
        return False
    if meta.get("url"):
        print(f"Skipping external thought: {md_path.name}")
        return False

    json_path = out_path.with_suffix(".json")
    if (
        not dry_run
        and not force
        and out_path.exists()
        and out_path.stat().st_size > 10_000
        and json_path.exists()
    ):
        size_kb = out_path.stat().st_size / 1024
        print(f"Already exists, skipping {out_path.relative_to(ROOT)} ({size_kb:.1f} KB)")
        return False

    blocks = extract_spoken_blocks(raw)
    if dry_run:
        kinds = [b["kind"] for b in blocks]
        print(f"=== {md_path.name}: {len(blocks)} blocks -> {kinds}")
        return False

    sem = asyncio.Semaphore(CONCURRENCY)
    results = await asyncio.gather(
        *(synthesize_segment(sem, b["text"], voice, rate) for b in blocks)
    )

    out_path.parent.mkdir(parents=True, exist_ok=True)
    tmp_mp3 = out_path.with_suffix(".mp3.tmp")
    tmp_json = json_path.with_suffix(".json.tmp")

    cues: list[dict[str, object]] = []
    cursor = 0.0
    total_words = 0
    with tmp_mp3.open("wb") as fh:
        for block, (chunk, seg_words) in zip(blocks, results):
            dur = mp3_duration_seconds(chunk)
            abs_words = [
                [round(cursor + ws, 3), round(min(cursor + we, cursor + dur), 3), wt]
                for ws, we, wt in seg_words
            ]
            total_words += len(abs_words)
            cues.append(
                {
                    "kind": block["kind"],
                    "start": round(cursor, 3),
                    "end": round(cursor + dur, 3),
                    "words": abs_words,
                }
            )
            cursor += dur
            fh.write(chunk)

    payload = {
        "version": 2,
        "duration": round(cursor, 3),
        "cues": cues,
    }
    tmp_json.write_text(json.dumps(payload, separators=(",", ":")), encoding="utf-8")

    tmp_mp3.replace(out_path)
    tmp_json.replace(json_path)

    size_kb = out_path.stat().st_size / 1024
    json_kb = json_path.stat().st_size / 1024
    print(
        f"Generated {out_path.relative_to(ROOT)} ({size_kb:.1f} KB, "
        f"{len(cues)} blocks, {total_words} words, json {json_kb:.1f} KB)"
    )
    return True


async def main() -> None:
    parser = argparse.ArgumentParser(
        description="Generate neural TTS MP3 audio and word-level timing cues."
    )
    parser.add_argument("--voice", default=DEFAULT_VOICE, help=f"Edge TTS voice (default: {DEFAULT_VOICE})")
    parser.add_argument("--rate", default=DEFAULT_RATE, help=f"Speaking rate (default: {DEFAULT_RATE})")
    parser.add_argument("--only", help="Generate only a single slug (without .md extension)")
    parser.add_argument("--collection", choices=["blog", "thoughts", "all"], default="all")
    parser.add_argument("--force", action="store_true", help="Overwrite existing MP3 and JSON files")
    parser.add_argument("--dry-run", action="store_true", help="Inspect parsed spoken blocks without synthesizing")
    args = parser.parse_args()

    targets = CONTENT_DIRS.keys() if args.collection == "all" else [args.collection]
    for col in targets:
        src_dir = CONTENT_DIRS[col]
        for md_path in sorted(src_dir.glob("*.md")):
            slug = md_path.stem
            if args.only and slug != args.only:
                continue
            out_path = OUTPUT_ROOT / col / f"{slug}.mp3"
            generated = await synthesize_file(
                md_path, out_path, args.voice, args.rate, args.dry_run, args.force
            )
            if generated:
                await asyncio.sleep(1.5)


if __name__ == "__main__":
    asyncio.run(main())
