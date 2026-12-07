---
title: ZigStar LilyZig PoE (retired)
description: ZigStar Zigbee POE Coordinator based on CC2652P.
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

# ZigStar LilyZig PoE (retired)

<div class="swiper stick">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../assets/images/zigbee-lilyzig/Photo 1.webp" alt="LilyZig PoE gateway board with Ethernet port and Zigbee module" width="1200" height="800" loading="lazy">
        </div>
        <div class="swiper-slide">
          <img src="../../assets/images/zigbee-lilyzig/Photo 2.webp" alt="LilyZig PoE board next to its open 3D-printed case" width="1200" height="800" loading="lazy">
        </div>
		<div class="swiper-slide">
          <img src="../../assets/images/zigbee-lilyzig/Photo 3.webp" alt="LilyZig PoE in a dark 3D-printed case with a sliding cover" width="1200" height="800" loading="lazy">
        </div>
		<div class="swiper-slide">
          <img src="../../assets/images/zigbee-lilyzig/Photo 4.webp" alt="LilyZig PoE in a dark case with the ZigStar logo and an antenna" width="1200" height="800" loading="lazy">
        </div>
      </div>
	  <div class="swiper-pagination"></div>
      <div class="swiper-button-next"></div>
      <div class="swiper-button-prev"></div>
    </div>

!!! note

    **LiliZig is retired** not anymore on sale. NEW replacement is [UZG-01](https://uzg.zig-star.com)

## Features

- <b>802.3af PoE</b> or USB-C [^1]
- CC2652P TI chip, the most powerful (+20 dBm)
- **Two working modes:** LAN/PoE coordinator or USB coordinator/router
- 2 status LEDs ([Koenkk firmware](https://github.com/Koenkk/Z-Stack-firmware/releases))
- Communicates via USB or LAN network with [Z2M](https://www.zigbee2mqtt.io/) and [ZHA](https://www.home-assistant.io/integrations/zha/)
- SMA port for an external antenna
- Easy programming with [ZigStar Multi Tool](../radio-docs/zigstar-multi-tool.md#zigstar-multi-tool). No external programmer needed!<br>

!!! danger "Important notice"
    **Do not use USB and PoE at the same time!**<br>
    LilyZig has **no galvanic isolation** from the Ethernet power supply. When you program the board via the USB-C connector, disconnect the Ethernet cable.

## Revisions

There are two tested versions of the LilyZig PoE Gateway:<br>
- [RF-STAR RF-BM-2652P2 - 20 dBm](https://github.com/mercenaruss/zigstar_gateways/raw/main/files/Gerbers/LilyZig/Gerber_TTGO_RF-BM-2652P2.zip)<br>
- [Ebyte E72-2G4M20S1E  - 20 dBm](https://github.com/mercenaruss/zigstar_gateways/raw/main/files/Gerbers/LilyZig/Gerber_TTGO_E72-2G4M20S1E.zip)<br> 


!!! INFO
    - RF-STAR RF-BM-2652P2 recommended
	  - PCB thickness 1.2mm is recommended
	

## Bill of Materials

EasyEDA-generated BOM; you can order directly on [LCSC](https://lcsc.com) - [BOM](https://github.com/mercenaruss/zigstar_gateways/blob/main/files/BOM/BOM_TTGO_RF-BM-2652P2.csv)

These items are not available on LCSC; you can get them on AliExpress:

| Name  | Shop 1 | Shop 2 |
| :------------|:---------------|:-----|
| LILYGO® TTGO T-Internet-POE| [CLICK](https://www.aliexpress.com/item/4001122992446.html)| [CLICK](https://www.aliexpress.com/item/1005002110854496.html)|
| RF-STAR RF-BM-2652P1/P2|[CLICK](https://www.aliexpress.com/item/1005002460600394.html) | [CLICK](https://aliexpress.ru/item/1005001585991549.html) |
| Ebyte E72-2G4M20S1E | [CLICK](https://www.aliexpress.com/item/1005001862475194.html)| [CLICK](https://www.aliexpress.com/item/1005001825198001.html) |
| RP-SMA Antenna PCB Connector 1.2mm | [CLICK](https://aliexpress.ru/item/32812717211.html)| N/A |
| RP-SMA Antenna Female - Inner hole |[CLICK](https://www.aliexpress.com/item/1005001368629647.html)| [CLICK](https://www.aliexpress.com/item/4001105458127.html) |

## Firmware

See the [Quick Start](../radio-docs/quick-start.md#2-download-firmware) for help choosing the correct firmware.

## Flashing

* [ZigStar ESP firmware](https://github.com/xyzroe/ZigStarGW-FW/releases)[^2]<br> 
* Zigbee module flashing guide - [ZigStar Multi Tool](../radio-docs/zigstar-multi-tool.md#zigstar-multi-tool)<br>

## Downloads
 - [Gerbers](https://github.com/mercenaruss/zigstar_gateways/tree/main/files/Gerbers)
 - [STL Case](https://github.com/mercenaruss/zigstar_gateways/tree/main/files/STL)
 - [Schematics (pdf)](https://github.com/mercenaruss/zigstar_gateways/tree/main/files/Schematics)
 - [LCSC BOM File](https://github.com/mercenaruss/zigstar_gateways/tree/main/files/BOM)

## Video

*English subtitles available

<div class="video-embed" data-youtube="0xBRh4BmTmA" data-title="LilyZig PoE gateway video"><a href="https://www.youtube.com/watch?v=0xBRh4BmTmA" target="_blank" rel="noopener">Watch on YouTube</a></div>

[^1]: **Do not use USB and PoE at the same time.**
[^2]: **All development effort now goes into this firmware; ESPHome debugging and development are deprecated.**