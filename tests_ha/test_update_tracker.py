"""Automatische Update-Dokumentation mit echtem Zustandsautomaten und Timern."""
from datetime import timedelta

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry, async_fire_time_changed

from custom_components.release_notes_manager.const import DOMAIN
from custom_components.release_notes_manager.update_tracker import LIVE_MAX_WAIT, LIVE_QUIET
from custom_components.release_notes_manager.websocket import DATA_STORAGE


async def setup_with_baseline(hass: HomeAssistant) -> None:
    hass.states.async_set("update.alpha", "off", {"installed_version": "1.0", "title": "Alpha"})
    hass.states.async_set("update.beta", "off", {"installed_version": "2.0", "title": "Beta"})
    assert await async_setup_component(hass, DOMAIN, {DOMAIN: {}})
    await hass.async_block_till_done()


def changes(hass: HomeAssistant) -> list[str]:
    releases = hass.data[DATA_STORAGE].data["releases"]
    return [f"{c['title']}: {c['details']}" for r in releases for c in r["changes"]]


async def advance(hass: HomeAssistant, freezer: FrozenDateTimeFactory, seconds: float) -> None:
    freezer.tick(timedelta(seconds=seconds))
    async_fire_time_changed(hass)
    await hass.async_block_till_done()


async def test_baseline_creates_no_entries(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    await setup_with_baseline(hass)
    await advance(hass, freezer, 600)
    assert changes(hass) == []


async def test_updates_close_together_are_written_together_after_the_quiet_period(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    await setup_with_baseline(hass)

    hass.states.async_set("update.alpha", "off", {"installed_version": "1.1", "title": "Alpha"})
    await advance(hass, freezer, LIVE_QUIET - 5)
    assert changes(hass) == []

    hass.states.async_set("update.beta", "off", {"installed_version": "2.1", "title": "Beta"})
    await advance(hass, freezer, LIVE_QUIET - 1)
    assert changes(hass) == []

    await advance(hass, freezer, 2)
    assert sorted(changes(hass)) == ["Alpha: 1.0 → 1.1", "Beta: 2.0 → 2.1"]
    # Beide Einträge landen im selben Release
    assert len(hass.data[DATA_STORAGE].data["releases"]) == 1


async def test_progress_events_do_not_create_entries(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    await setup_with_baseline(hass)
    for percentage in (10, 50, 90):
        hass.states.async_set(
            "update.alpha", "on", {"installed_version": "1.0", "in_progress": True, "update_percentage": percentage}
        )
    await advance(hass, freezer, LIVE_MAX_WAIT + 1)
    assert changes(hass) == []


async def test_reload_of_an_integration_is_not_an_uninstall(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    await setup_with_baseline(hass)
    hass.states.async_remove("update.alpha")
    await advance(hass, freezer, 5)
    hass.states.async_set("update.alpha", "off", {"installed_version": "1.0", "title": "Alpha"})
    await advance(hass, freezer, 600)
    assert changes(hass) == []


async def test_uninstall_is_documented(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    await setup_with_baseline(hass)
    hass.states.async_remove("update.beta")
    # Nicht in der Entity-Registry: wird nach der Ruhezeit geschrieben
    await advance(hass, freezer, LIVE_QUIET + 1)
    assert changes(hass) == ["Beta: Uninstalled 2.0"]


async def test_tracker_entries_survive_a_stale_admin_save(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, hass_ws_client
) -> None:
    await setup_with_baseline(hass)
    ws = await hass_ws_client(hass)
    await ws.send_json_auto_id({"type": f"{DOMAIN}/admin/load"})
    loaded = (await ws.receive_json())["result"]

    hass.states.async_set("update.alpha", "off", {"installed_version": "1.1", "title": "Alpha"})
    await advance(hass, freezer, LIVE_QUIET + 1)
    assert changes(hass) == ["Alpha: 1.0 → 1.1"]

    await ws.send_json_auto_id(
        {"type": f"{DOMAIN}/admin/save", "revision": loaded["revision"], "data": loaded["data"]}
    )
    assert (await ws.receive_json())["error"]["code"] == "conflict"
    assert changes(hass) == ["Alpha: 1.0 → 1.1"]


def add_zigbee_device(hass: HomeAssistant) -> str:
    """Ein update.*-Eintrag an einem echten Gerät, wie ihn Zigbee2MQTT anlegt."""
    entry = MockConfigEntry(domain="mqtt")
    entry.add_to_hass(hass)
    device = dr.async_get(hass).async_get_or_create(
        config_entry_id=entry.entry_id, identifiers={("mqtt", "plug")}, name="Steckdose"
    )
    return er.async_get(hass).async_get_or_create(
        "update", "mqtt", "plug_update", device_id=device.id, suggested_object_id="steckdose"
    ).entity_id


async def add_and_wait(hass, freezer, entity_id: str, version) -> None:
    hass.states.async_set(entity_id, "off", {"installed_version": version})
    await advance(hass, freezer, LIVE_MAX_WAIT + 1)


def entries(hass: HomeAssistant) -> list[tuple[str, str]]:
    releases = hass.data[DATA_STORAGE].data["releases"]
    return [(c["details"], c["category"]) for r in releases for c in r["changes"]]


@pytest.mark.parametrize("unknown", ["-1", -1])
async def test_unknown_firmware_is_ignored_until_the_interview_is_done(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, unknown
) -> None:
    await setup_with_baseline(hass)
    entity_id = add_zigbee_device(hass)

    await add_and_wait(hass, freezer, entity_id, unknown)
    assert entries(hass) == []

    await add_and_wait(hass, freezer, entity_id, "123")
    assert entries(hass) == [("New installation 123", "component")]

    # Erneutes Interview: kein Update von oder auf "-1"
    await add_and_wait(hass, freezer, entity_id, unknown)
    await add_and_wait(hass, freezer, entity_id, "123")
    assert len(entries(hass)) == 1


async def test_cached_unknown_firmware_is_corrected_silently(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, hass_storage
) -> None:
    hass_storage["release_notes_manager_update_cache"] = {
        "version": 1,
        "data": {"baseline_done": True, "entities": {"update.alpha": {"installed_version": "-1", "title": "Alpha"}}},
    }
    await setup_with_baseline(hass)
    await advance(hass, freezer, 600)
    hass.states.async_set("update.alpha", "off", {"installed_version": "1.1", "title": "Alpha"})
    await advance(hass, freezer, LIVE_MAX_WAIT + 1)
    assert sorted(changes(hass)) == ["Alpha: 1.0 → 1.1", "Beta: New installation 2.0"]


@pytest.mark.parametrize(("chosen", "expected"), [("energy", "energy"), ("deleted", "component")])
async def test_configured_category_with_fallback(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, chosen, expected
) -> None:
    await setup_with_baseline(hass)

    def configure(data):
        data["settings"]["categoryMapping"] = {"component": chosen}
        return True

    await hass.data[DATA_STORAGE].async_update(configure)
    await add_and_wait(hass, freezer, add_zigbee_device(hass), "5")
    assert entries(hass) == [("New installation 5", expected)]


async def test_removal_keeps_the_type_after_the_registry_entry_is_gone(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory
) -> None:
    await setup_with_baseline(hass)
    entity_id = add_zigbee_device(hass)
    await add_and_wait(hass, freezer, entity_id, "5")

    er.async_get(hass).async_remove(entity_id)
    hass.states.async_remove(entity_id)
    await advance(hass, freezer, LIVE_MAX_WAIT + 1)
    assert ("Uninstalled 5", "component") in entries(hass)
