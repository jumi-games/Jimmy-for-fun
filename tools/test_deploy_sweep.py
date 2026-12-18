#!/usr/bin/env python3
"""Regression tests for the deploy_check sweep false positives
(2026-12-18): API / dynamic Pages Function routes were reported BROKEN
(../api/v1/assets, /api/stats, /api/play, /factory/author/'+code),
while genuinely broken links must still be caught — no blanket
skip of /api/* or /factory/*.

Run: python3 tools/test_deploy_sweep.py
"""
import pathlib
import sys
import tempfile
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import ci_check  # noqa: E402
import deploy_sweep  # noqa: E402


def build_fixture(root):
    root = pathlib.Path(root)
    for rel in [
        "functions/api/stats.js",
        "functions/api/play.js",
        "functions/api/v1/assets.js",
        "functions/api/v1/index.js",
        "functions/api/can/[id].js",
        "functions/api/can/[id]/act.js",
        "functions/factory/author/[code].js",
        "assets/sprites/jumi-sit.webp",
        "games/foo/index.html",
        "asset-pack/index.html",
        "submit/index.html",
    ]:
        p = root / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text("<html></html>" if rel.endswith(".html") else "// fn")
    (root / "asset-pack/index.html").write_text(
        '<a href="../api/v1/assets">manifest</a>')
    (root / "submit/index.html").write_text(
        """<script>
        el.innerHTML = '<a href="../factory/author/' + code + '/">me</a>';
        a.href = '/factory/author/' + encodeURIComponent(code) + '/';
        img.src = '../assets/sprites/jumi-' + mood + '.webp';
        </script>""")
    (root / "index.html").write_text("""<html><body>
        <a href="/api/stats?days=7">stats</a>
        <a href="/api/play?days=7">play</a>
        <a href="/api/v1">v1 index route</a>
        <a href="/api/can/42">dynamic api</a>
        <a href="/api/can/42/act">nested dynamic api</a>
        <a href="/factory/author/abc123/">author page</a>
        <a href="games/foo/">static game</a>
        <img src="assets/sprites/jumi-sit.webp">
        <a href="https://example.com/whatever">external, unchecked</a>
        </body></html>""")
    return root


class SweepTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = build_fixture(self.tmp.name)

    def tearDown(self):
        self.tmp.cleanup()

    def test_api_and_dynamic_routes_not_broken(self):
        _checked, _dynamic, broken = deploy_sweep.sweep(self.root)
        self.assertEqual(broken, [])

    def test_true_broken_links_still_caught(self):
        (self.root / "bad.html").write_text("""<html><body>
            <a href="/api/nope">no such function</a>
            <a href="/api/stats/extra">leaf function has no subroute</a>
            <a href="/factory/author/">missing [code] segment</a>
            <a href="/factory/nope/">no such route at all</a>
            <a href="/no-such-page/">missing static page</a>
            <img src="assets/missing.png">
            <script>
            a.href = '/factory/nope/' + code + '/';
            b.href = '/api/nope/' + id;
            c.src = 'assets/no-such-dir/' + name + '.png';
            </script>
            </body></html>""")
        _checked, _dynamic, broken = deploy_sweep.sweep(self.root)
        self.assertEqual(sorted(broken), sorted([
            "bad.html: /api/nope",
            "bad.html: /api/stats/extra",
            "bad.html: /factory/author/",
            "bad.html: /factory/nope/",
            "bad.html: /no-such-page/",
            "bad.html: assets/missing.png",
            "bad.html: /factory/nope/",
            "bad.html: /api/nope/",
            "bad.html: assets/no-such-dir/",
        ]))

    def test_match_function_route(self):
        m = deploy_sweep.match_function_route
        self.assertIsNotNone(m(self.root, "api/stats"))
        self.assertIsNotNone(m(self.root, "api/v1/assets"))
        self.assertIsNotNone(m(self.root, "factory/author/xyz"))
        self.assertIsNone(m(self.root, "api/nope"))
        self.assertIsNone(m(self.root, "factory/author"))
        self.assertIsNone(m(self.root, "api/stats/extra"))

    def test_ci_check_agrees(self):
        page = self.root / "index.html"
        for url in ["/api/stats?days=7", "/api/play", "/factory/author/abc/",
                    "/api/can/42/act"]:
            p = ci_check.resolve_ref(self.root, page, url)
            self.assertTrue(ci_check.ref_exists(p), url)
        sub = self.root / "asset-pack/index.html"
        p = ci_check.resolve_ref(self.root, sub, "../api/v1/assets")
        self.assertTrue(ci_check.ref_exists(p))
        for url in ["/api/nope", "/factory/author/", "/no-such-page/"]:
            p = ci_check.resolve_ref(self.root, page, url)
            self.assertFalse(ci_check.ref_exists(p), url)


if __name__ == "__main__":
    unittest.main(verbosity=2)
