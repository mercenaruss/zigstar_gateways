---
title: ZigStar Olizig PoE (retired)
description: Zigbee POE Coordinator based on CC2652P2
tags:
  - zigbee gateway poe
  - zigbee poe coordinator
  - zigbee ethernet gateway
  - zigbee poe bridge
  - ethernet zigbee
  - zigbee ethernet
hide:
  - tags
  - toc
---

# ZigStar Olizig PoE (retired)

<div class="swiper stick">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../assets/images/zigbee-olizig/Olimex POE - 4.webp" alt="Olizig PoE board layout with labelled USB-C, power switch, temperature sensor and RP-SMA antenna connector" width="966" height="697" loading="lazy">
        </div>
    <div class="swiper-slide">
          <img src="../../assets/images/zigbee-olizig/Olimex POE - 1.webp" alt="Olizig PoE board stack, side view" width="900" height="600" loading="lazy">
        </div>
		<div class="swiper-slide">
          <img src="../../assets/images/zigbee-olizig/Olimex POE - 2.webp" alt="Olizig PoE board with Ethernet port, angled view" width="943" height="664" loading="lazy">
        </div>
    <div class="swiper-slide">
          <img src="../../assets/images/zigbee-olizig/Olimex POE - 3.webp" alt="Olizig PoE board with Zigbee module, top view" width="966" height="697" loading="lazy">
        </div>
      </div>
	  <div class="swiper-pagination"></div>
      <div class="swiper-button-next"></div>
      <div class="swiper-button-prev"></div>
    </div>

!!! note

    **Olizig is retired** not anymore on sale. NEW replacement is [UZG-01](https://uzg.zig-star.com)

## Features

- <b>802.3af PoE</b> or USB-C 
- CC2652P TI chip, the most powerful (+20 dBm)
- **Two working modes:** LAN/PoE coordinator or USB coordinator/router
- 2 status LEDs ([Koenkk firmware](https://github.com/Koenkk/Z-Stack-firmware/releases))
- Communicates via USB or LAN network with [Z2M](https://www.zigbee2mqtt.io/) and [ZHA](https://www.home-assistant.io/integrations/zha/)
- DS18B20 temperature sensor for extra safety
- Power switch between PoE and USB power
- SMA port for an external antenna
- Easy programming with [ZigStar Multi Tool](../radio-docs/zigstar-multi-tool.md#zigstar-multi-tool). No external programmer needed!<br>

## Flashing

* [ZigStar ESP firmware](https://github.com/xyzroe/ZigStarGW-FW/releases)[^1]<br> 
* Zigbee module flashing guide - [ZigStar Multi Tool](../radio-docs/zigstar-multi-tool.md#zigstar-multi-tool)<br>

## Downloads

- [Gerbers](https://github.com/mercenaruss/zigstar_gateways/tree/main/files/Gerbers)
- [Schematics](https://github.com/mercenaruss/zigstar_gateways/tree/main/files/Schematics)
- [LCSC BOM File](https://github.com/mercenaruss/zigstar_gateways/tree/main/files/BOM)

[^1]: **All development effort now goes into this firmware; ESPHome debugging and development are deprecated.**