---
title: Which firmware do I need?
description: Find the right Zigbee firmware file for your ZigStar stick, gateway or HAT - by device and by module label
hide:
  - tags
tags:
  - firmware
  - flashing
  - coordinator
  - router
---

# Which firmware do I need?

A ZigStar device has two kinds of firmware:

1. **Zigbee radio firmware** - runs on the Zigbee module (CC2652P). This is the file you flash with the [ZigStar Multi Tool](zigstar-multi-tool.md) and it decides if the device works as a **coordinator** or a **router**.
2. **Gateway firmware (ESP32 devices only)** - runs on the ESP32 of LAN/PoE gateways and provides the network connection and web interface.

!!! danger "Choose carefully"
    Using the wrong Zigbee radio firmware disables the bootloader (BSL), and you will then need an external debugger/programmer to flash the device again. If you are unsure, check the label on your Zigbee module (see [below](#by-module-label)) or [ask for help](../support.md).

## Zigbee radio firmware

Download the file from the [Z-Stack firmware releases](https://github.com/Koenkk/Z-Stack-firmware/releases). Open the newest **Z-Stack_3.x.0_coordinator_YYYYMMDD** release (or the *router* release if you want a router) and pick the file from its *Assets* list. File names end with the release date, written here as `YYYYMMDD`.

### By device

| Device | Zigbee module | Coordinator file |
|---|---|---|
| [LAN Gateway](../projects/zigbee-gw-lan.md) | RF-STAR RF-BM-2652P2 (recommended) | `CC1352P2_CC2652P_launchpad_coordinator_YYYYMMDD.zip` |
| [LAN Gateway](../projects/zigbee-gw-lan.md) | Ebyte E72-2G4M20S1E | `CC1352P2_CC2652P_other_coordinator_YYYYMMDD.zip` |
| [Stick v4 Pro](../projects/zigbee-stick-v4.md) | RF-STAR RF-BM-2652P1 / P2 | `CC1352P2_CC2652P_launchpad_coordinator_YYYYMMDD.zip` |
| [ZigiHAT PoE](../projects/zigbee-zigihat.md) | RF-STAR RF-BM-2652P2 | `CC1352P2_CC2652P_launchpad_coordinator_YYYYMMDD.zip` |
| [RPI Shield](../projects/zigbee-shield.md) | RF-STAR RF-BM-2652P1 / P2 | `CC1352P2_CC2652P_launchpad_coordinator_YYYYMMDD.zip` |
| [LilyZig PoE](../projects/zigstar-lilyzig.md) (retired) | RF-STAR RF-BM-2652P2 | `CC1352P2_CC2652P_launchpad_coordinator_YYYYMMDD.zip` |
| [LilyZig PoE](../projects/zigstar-lilyzig.md) (retired) | Ebyte E72-2G4M20S1E | `CC1352P2_CC2652P_other_coordinator_YYYYMMDD.zip` |
| [Olizig PoE](../projects/zigstar-olizig.md) (retired) | check the label on your module | see [by module label](#by-module-label) |

!!! note
    The LAN Gateway page also lists an Ebyte **E72-2G4M05S1F** (5 dBm) version, which is *not recommended for new assembly*. Check the Z-Stack firmware releases page for the matching file.

### By module label

Read the label printed on the Zigbee module of your board:

| Module label | File name starts with |
|---|---|
| RF-STAR RF-BM-2652P1 / P2 | `CC1352P2_CC2652P_launchpad_` |
| Ebyte E72-2G4M20S1E | `CC1352P2_CC2652P_other_` |

### Coordinator or router?

| I want to... | Use |
|---|---|
| Use the device with Zigbee2MQTT or ZHA | the **coordinator** file (`..._coordinator_YYYYMMDD.zip`) |
| Extend my network's range with a second device | the **router** file (`..._router_YYYYMMDD.zip`), then power it from a USB charger or other power source somewhere central |

For example, a stick flashed as a router with a `launchpad` module uses `CC1352P2_CC2652P_launchpad_router_YYYYMMDD.zip`.

## Gateway firmware (ESP32 devices)

| Device | Firmware | Guide |
|---|---|---|
| LAN Gateway | ZigStar firmware (recommended; ESPHome is still available) | [Flash ZigStar firmware](flash-zigstargw.md) / [ESPHome](esp-home.md) |
| LilyZig PoE, Olizig PoE (retired) | ZigStar ESP firmware | [Flash ZigStar firmware](flash-zigstargw.md) |

You can also flash ESP32 firmware directly from your browser with the [Web Installer](../install.md).

## Next step

Flash the file with the [ZigStar Multi Tool](zigstar-multi-tool.md) (beginner-friendly), or use [cc2538-bsl](flash-cc-bsl.md) or the [TI SmartRF Flash Programmer](flash-ti-flash-prog.md). Then [connect to Zigbee2MQTT or ZHA](z2m-zha.md).
