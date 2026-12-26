"""Einrichtung über die Oberfläche, Übernahme aus YAML, Neuladen."""
from homeassistant.components.frontend import DATA_PANELS
from homeassistant.config_entries import SOURCE_IMPORT, SOURCE_USER
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.setup import async_setup_component

from custom_components.release_notes_manager.const import DOMAIN, PANEL_URL_PATH


async def add_via_ui(hass: HomeAssistant):
    form = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert form["type"] is FlowResultType.FORM
    result = await hass.config_entries.flow.async_configure(form["flow_id"], {})
    await hass.async_block_till_done()
    assert result["type"] is FlowResultType.CREATE_ENTRY
    return result["result"]


async def test_added_via_ui_only_once(hass: HomeAssistant) -> None:
    await add_via_ui(hass)
    assert PANEL_URL_PATH in hass.data[DATA_PANELS]

    second = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    assert second["type"] is FlowResultType.ABORT
    assert second["reason"] == "single_instance_allowed"


async def test_yaml_line_is_imported(hass: HomeAssistant) -> None:
    assert await async_setup_component(hass, DOMAIN, {DOMAIN: {}})
    await hass.async_block_till_done()
    entries = hass.config_entries.async_entries(DOMAIN)
    assert [entry.source for entry in entries] == [SOURCE_IMPORT]


async def test_reload_and_unload(hass: HomeAssistant, hass_ws_client) -> None:
    entry = await add_via_ui(hass)

    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert PANEL_URL_PATH in hass.data[DATA_PANELS]

    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()
    assert PANEL_URL_PATH not in hass.data[DATA_PANELS]

    ws = await hass_ws_client(hass)
    await ws.send_json_auto_id({"type": f"{DOMAIN}/data"})
    response = await ws.receive_json()
    assert response["error"]["code"] == "not_found"
