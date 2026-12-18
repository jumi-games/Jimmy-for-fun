#!/usr/bin/env python3
"""Static-reference sweep for deploy_check.sh --quick (pre-push).

Checks src=/href= references in every .html file against what will
actually serve them:

  * a static file/dir on disk, or
  * a Cloudflare Pages Function route under functions/ — exact files
    (api/stats -> functions/api/stats.js), index routes, and dynamic
    segments (factory/author/<code> -> functions/factory/author/[code].js,
    api/can/<id>/act -> functions/api/can/[id]/act.js).

A reference that matches neither is BROKEN, including plausible-looking
API paths with no function behind them (/api/nope, /api/stats/extra):
blanket-skipping /api/* would hide exactly those.

JS string concatenation (href="/factory/author/'+code+'/") is captured
as a prefix, not a complete reference. A prefix is valid only if it can
still be completed into something real: an existing static path prefix
(../../assets/sprites/'+name) or a prefix of a Pages Function route
(/factory/author/'+code). A prefix that leads nowhere
(/factory/nope/'+x) is BROKEN. The same path written as a complete
static href="/factory/author/" (no concatenation) is also BROKEN: the
route needs its [code] segment.

Exit 1 if anything is broken. Importable: ci_check.py reuses
match_function_route() so both checkers agree on what a route is.
"""
import functools
import os
import pathlib
import re
import sys
import urllib.parse

REF_RE = re.compile(r"""(src|href)\s*=\s*["']([^"']*)["'](\s*\+)?""")
SKIP_PREFIXES = ("#", "data:", "http://", "https://", "//",
                 "mailto:", "tel:", "javascript:", "blob:", "about:")


def _is_dynamic(name):
    """Pages Functions dynamic segment: [param] or [[catch-all]]."""
    return name.startswith("[") and name.endswith("]")


@functools.lru_cache(maxsize=None)
def _route_files(functions_dir):
    """All function route files as segment tuples, e.g.
    functions/api/can/[id]/act.js -> ('api', 'can', '[id]', 'act').
    index.js collapses to its directory route. Cached per process:
    checkers are one-shot and the route table does not change mid-run."""
    routes = []
    if not functions_dir.is_dir():
        return routes
    for f in sorted(functions_dir.rglob("*.js")):
        rel = f.relative_to(functions_dir)
        if rel.parts and rel.parts[0].startswith("_"):
            continue  # _lib/, _middleware helpers are not routes
        parts = list(rel.parts)
        parts[-1] = parts[-1][:-len(".js")]
        if parts[-1] == "index":
            parts.pop()
        routes.append((tuple(parts), f))
    return routes


def _segments_match(route_seg, path_seg):
    if route_seg.startswith("[[") and route_seg.endswith("]]"):
        return True  # catch-all: handled by caller for the tail
    return _is_dynamic(route_seg) or route_seg == path_seg


def match_function_route(root, rel):
    """Return the functions/*.js file serving site path `rel`
    (posix, no leading slash), or None if no route matches fully."""
    segs = tuple(s for s in rel.split("/") if s not in ("", "."))
    for route, f in _route_files(pathlib.Path(root) / "functions"):
        if route and route[-1].startswith("[["):
            head = route[:-1]
            if len(segs) >= len(head) and all(
                    _segments_match(r, s) for r, s in zip(head, segs)):
                return f
        elif len(route) == len(segs) and all(
                _segments_match(r, s) for r, s in zip(route, segs)):
            return f
    return None


def _is_route_prefix(root, rel):
    """True if `rel` is a strict prefix of some function route, i.e. a
    concatenation like /factory/author/'+code can complete it."""
    segs = tuple(s for s in rel.split("/") if s not in ("", "."))
    for route, _f in _route_files(pathlib.Path(root) / "functions"):
        if len(route) > len(segs) and all(
                _segments_match(r, s) for r, s in zip(route, segs)):
            return True
    return False


def _normalize(root, page, path):
    """Site-relative posix path for a reference, or None if it escapes
    the repo root (then it can never resolve locally)."""
    if path.startswith("/"):
        target = pathlib.PurePosixPath(path.lstrip("/"))
    else:
        base = page.parent.relative_to(root).as_posix()
        target = pathlib.PurePosixPath(
            os.path.normpath(os.path.join(base, path)))
    if target.parts and target.parts[0] == "..":
        return None
    return target.as_posix() if str(target) != "." else ""


def sweep(root):
    """Return (checked, dynamic_skipped, broken[list of 'page: url'])."""
    root = pathlib.Path(root)
    broken, checked, dynamic = [], 0, 0
    for p in sorted(root.rglob("*.html")):
        if ".git" in p.parts or "node_modules" in p.parts:
            continue
        text = p.read_text(errors="ignore")
        for attr, u, concat in REF_RE.findall(text):
            u = u.strip()
            if (not u or u.startswith(SKIP_PREFIXES)
                    or "${" in u or "{{" in u):
                continue
            path = urllib.parse.unquote(u.split("#")[0].split("?")[0])
            if not path:
                continue
            rel = _normalize(root, p, path)
            if concat:
                # String-concatenation prefix: valid only if it can be
                # completed into a real static path or function route.
                dynamic += 1
                if rel is None:
                    broken.append(f"{p.relative_to(root)}: {u}")
                    continue
                # A prefix not ending in '/' ends mid-segment
                # (assets/sprites/jumi-'+mood+'.webp): only its parent
                # directory can be verified statically.
                probe = rel if path.endswith("/") else \
                    rel.rpartition("/")[0]
                if probe == "" or (root / probe).exists():
                    pass  # static prefix on disk (sprites/'+name)
                elif _is_route_prefix(root, probe) or \
                        match_function_route(root, probe):
                    pass  # /factory/author/'+code, /api/can/'+id
                else:
                    broken.append(f"{p.relative_to(root)}: {u}")
                continue
            checked += 1
            if rel is None:
                broken.append(f"{p.relative_to(root)}: {u}")
                continue
            t = root / rel if rel else root
            if t.is_dir():
                t = t / "index.html"
            if t.exists() or (root / rel / "index.html").exists():
                continue
            if match_function_route(root, rel):
                continue  # API / dynamic Pages Function route
            broken.append(f"{p.relative_to(root)}: {u}")
    return checked, dynamic, broken


def main(argv=None):
    root = pathlib.Path(argv[1] if argv and len(argv) > 1 else ".")
    checked, dynamic, broken = sweep(root)
    print(f"static refs checked={checked} "
          f"dynamic-prefix skipped={dynamic} broken={len(broken)}")
    for b in broken[:30]:
        print("BROKEN", b)
    return 1 if broken else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
