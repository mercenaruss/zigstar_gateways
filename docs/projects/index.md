---
title: Zigbee Projects
description: List of all projects
tags:
  - projects
  - ethernet zigbee
  - zigbee ethernet
  - lan coordinator
hide:
  - tags
  - toc
---
<style>
  .md-content__button {
    display: none;
  }
</style>
# :material-developer-board: ZigStar Projects

Open-source Zigbee coordinators and gateways that work with Zigbee2MQTT and ZHA. Pick a device below, or compare them in the table.

<figure markdown>
  ![UZG-01 - NEW Universal Zigbee Gateway](../assets/images/thumbs/uzg-01.webp){ width="400" }
  <figcaption>
    <a href="https://uzg.zig-star.com">UZG-01 - the new Universal Zigbee Gateway, replacing Olizig and LilyZig</a>
  </figcaption>
</figure>

## Current devices

::cards:: cols=2

- title: ZigStar LAN Gateway
  content: LAN or USB mode
  image: ../assets/images/thumbs/lan-gateway.webp
  url: zigbee-gw-lan.md

- title: ZigStar Stick v4 Pro
  content: Zigbee USB stick
  image: ../assets/images/thumbs/stick-v4-pro.webp
  url: zigbee-stick-v4.md

- title: ZigiHAT PoE
  content: Raspberry Pi HAT with Zigbee, PoE, RTC and I2C
  image: ../assets/images/thumbs/zigihat.webp
  url: zigbee-zigihat.md

- title: ZigStar RPI Shield
  content: Raspberry Pi shield for internal installation
  image: ../assets/images/thumbs/rpi-shield.webp
  url: zigbee-shield.md

::/cards::

## Compare

| Device | Form factor and antenna | Highlights |
|---|---|---|
| [LAN Gateway](zigbee-gw-lan.md) | LAN or USB, SMA antenna | Two working modes, pre-flashed, modules up to 20 dBm |
| [Stick v4 Pro](zigbee-stick-v4.md) | USB stick, SMA antenna | Pre-flashed, enclosure and antenna included, CC2652P |
| [ZigiHAT PoE](zigbee-zigihat.md) | Raspberry Pi HAT, SMA antenna | PoE (802.3af or passive 48 V), RTC with battery backup, I2C header |
| [RPI Shield](zigbee-shield.md) | Raspberry Pi shield, IPX antenna port | CC2652P, self-programming through the BSL button |

Not sure which firmware or software to use? Start with the [Quick Start](../radio-docs/quick-start.md).

## Retired devices

These devices are no longer on sale and have been replaced by [UZG-01](https://uzg.zig-star.com). Documentation stays available.

::cards:: cols=2

- title: ZigStar Olizig PoE (retired)
  content: LAN/USB/PoE mode
  image: ../assets/images/thumbs/olizig-poe.webp
  url: zigstar-olizig.md

- title: ZigStar LilyZig PoE (retired)
  content: LAN/USB/PoE mode
  image: ../assets/images/thumbs/lilyzig-poe.webp
  url: zigstar-lilyzig.md

::/cards::
