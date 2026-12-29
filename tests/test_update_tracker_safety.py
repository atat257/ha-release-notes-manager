"""Fremde Namen und Versionen: Länge begrenzt, in der Benachrichtigung nur Text."""
import asyncio
from unittest.mock import AsyncMock, MagicMock


def flush(load_module, monkeypatch, title, details, releases):
    module = load_module("update_tracker")
    data = {"releases": releases, "categories": [], "settings": {}}

    async def update(mutate):
        mutate(data)

    storage = MagicMock()
    storage.async_update = update
    tracker = module.UpdateTracker(MagicMock(), storage)
    tracker._cache_store.async_save = AsyncMock()
    tracker._confirm = lambda item: True
    tracker._notify = MagicMock()
    monkeypatch.setattr(tracker, "_resolve_target_release", lambda *a: (releases[0], False))
    item = {"entity_id": "update.x", "title": title, "details": details, "target": "update", "kind": "uninstall"}
    asyncio.run(tracker._flush([item]))
    return data, tracker._notify.call_args.args


def test_texts_are_cut_to_the_lengths_the_admin_page_can_save(load_module, monkeypatch):
    data, _ = flush(load_module, monkeypatch, "t" * 600, "d" * 30_000, [{"id": 1, "version": "1.0.0", "changes": []}])
    entry = data["releases"][0]["changes"][0]
    assert len(entry["title"]) == 500
    assert len(entry["details"]) == 20_000
    load_module("schema").ITEM_SCHEMA(entry)


def test_notification_shows_names_as_plain_text(load_module, monkeypatch):
    _, (_, lines) = flush(
        load_module, monkeypatch, "![x](http://evil/p)\n<b>", "1.0", [{"id": 1, "version": "1.0.0", "changes": []}]
    )
    assert lines == [r"- \!\[x\]\(http\:\/\/evil\/p\) \<b\>: 1\.0"]


def test_notification_does_not_auto_link_bare_addresses(load_module):
    plain = load_module("update_tracker")._plain_markdown
    assert plain("https://evil.example") == r"https\:\/\/evil\.example"
    assert plain("www.evil.example") == r"www\.evil\.example"
    assert plain("a@evil.example") == r"a\@evil\.example"


def test_release_without_a_version(load_module, monkeypatch):
    data, (version, _) = flush(load_module, monkeypatch, "A", "1.0", [{"id": 1, "changes": []}])
    assert version == ""
    assert data["releases"][0]["changes"][0]["title"] == "A"
