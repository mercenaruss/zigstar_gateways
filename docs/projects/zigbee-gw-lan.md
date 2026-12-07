---
title: ZigStar LAN Gateway
description: Zigbee LAN Coordinator based on CC2652P2
tags:
  - zigbee gateway lan
  - zigbee ethernet gateway
  - zigbee lan bridge
  - ethernet zigbee
  - zigbee ethernet
  - lan coordinator
hide:
  - tags
  - toc
---

# ZigStar LAN Gateway 

<div class="swiper stick">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../assets/images/zigbee-gw-lan/ZSL - Main.webp" alt="ZigStar LAN Gateway board with USB, LAN, Z2M and ZHA icons and a +20 dBm amplifier" width="653" height="435" loading="lazy">
        </div>
    <div class="swiper-slide">
          <img src="../../assets/images/zigbee-gw-lan/ZSL - 3DCase.webp" alt="ZigStar LAN Gateway in an optional 3D-printed case with an antenna (case not included)" width="1200" height="799" loading="lazy">
        </div>
		<div class="swiper-slide">
          <img src="../../assets/images/zigbee-gw-lan/ZSL - Sample.webp" alt="ZigStar LAN Gateway in its case with USB and Ethernet cables connected" width="1200" height="799" loading="lazy">
        </div>
      </div>
	  <div class="swiper-pagination"></div>
      <div class="swiper-button-next"></div>
      <div class="swiper-button-prev"></div>
    </div>

## Features

- Wide range of Zigbee Modules (CC2652P, CC2652RB, etc)
- **Two working modes:** LAN coordinator or USB coordinator/router
- BOOT, FLASH and RESET buttons
- 2 status LEDs ([custom firmware](https://github.com/jethome-ru/zigbee-firmware/tree/master/ti/coordinator/cc2652))
- Communicates via USB or LAN network with [Z2M](https://www.zigbee2mqtt.io/) and [ZHA](https://www.home-assistant.io/integrations/zha/)
- SMA port for an external antenna
- Easy programming with [ZigStar Multi Tool](../radio-docs/zigstar-multi-tool.md#zigstar-multi-tool). No external programmer needed!<br>
- Plug & Play, comes pre-flashed

## Revisions

There are three tested versions of the ZigStar LAN Gateway:<br>
- [RF-STAR RF-BM-2652P2 - 20 dBm](https://github.com/mercenaruss/zigstar_gateways/raw/main/files/Gerbers/LAN%20Gateway/Gerber_WT32_RF-BM-2652P2.zip)<br>
- [Ebyte E72-2G4M20S1E  - 20 dBm](https://github.com/mercenaruss/zigstar_gateways/raw/main/files/Gerbers/LAN%20Gateway/Gerber_WT32_E72-2G4M20S1E.zip)<br> 
- [Ebyte E72-2G4M05S1F  - 5 dBm](https://github.com/mercenaruss/zigstar_gateways/raw/main/files/Gerbers/LAN%20Gateway/Gerber_WT32_E72-2G4M05S1F.zip)[^1]<br>


!!! INFO
    - RF-STAR RF-BM-2652P2 recommended
	  - PCB thickness 1.2mm is recommended
	

## Bill of Materials

EasyEDA-generated BOM; you can order directly on [LCSC](https://lcsc.com) - [BOM](https://github.com/mercenaruss/zigstar_gateways/blob/main/files/BOM/BOM_WT32_RF-BM-2652P2.csv)

| Designator  | Name  | Footprint | Quantity |
| :------------|:---------------|:-----|:--------:|
| U1|[RF-BM-2652P1/P2](https://www.aliexpress.com/item/1005002460600394.html)| | 1 |
| U2|[WT32-ETH01](https://www.aliexpress.com/item/1005003201245114.html) |N/A| 1 |
| U3 | CH340C|SOP-16 |1|
| U4 | AMS1117-3.3|SOT-223 |1|
| R1 | 10 kohm|SMD 0805 |1|
| R2,R3 | 1 kohm|SMD 0805 |2|
| R4,R5 | 5.1 kohm|SMD 0805 |2|
| R6,R7 | 22 ohm|SMD 0805 |2|
| C1| 10uF|SMD_L3.5-W2.8|1|
| C2,C4| 100nF|SMD 0805|2|
| C3| 22uF|SMD_L3.5-W2.8|1|
| L1,L2| RED/GREEN LED|SMD 0805|2|
| SBL,RST,BOOT|PUSH BUTTON |SMD_L3.9-W3.0-P4.45|3|
| USB| TYPE-C|USB-C_SMD-TYPE-C-31-M-12|1|
| CON| [STACKABLE HEADER 13 PIN](https://www.aliexpress.com/item/4000106121057.html) |2.54x13P|1|
| ANT| [SMA ANTENNA PORT 1.2mm](https://aliexpress.ru/item/32812717211.html)|SMA EDGE|1|

These items are not available on LCSC; you can get them on AliExpress:

| Name  | Shop 1 | Shop 2 |
| :------------|:---------------|:-----|
| WT32-ETH01| [CLICK](https://www.aliexpress.com/item/1005001930750808.html)| [CLICK](https://www.aliexpress.com/item/1005003201245114.html) |
| RF-STAR RF-BM-2652P1/P2|[CLICK](https://aliexpress.ru/item/1005001585991549.html) | [CLICK](https://www.aliexpress.com/item/1005002567215802.html) |
| Ebyte E72-2G4M20S1E | [CLICK](https://www.aliexpress.com/item/1005001862475194.html)| [CLICK](https://www.aliexpress.com/item/1005001825198001.html) |
| Ebyte E72-2G4M05S1F | [CLICK](https://www.aliexpress.com/item/1005002622208790.html)| [CLICK](https://www.aliexpress.com/item/1005002603670450.html) |
| RP-SMA Antenna PCB Connector 1.2mm | [CLICK](https://aliexpress.ru/item/32812717211.html)| N/A |
| RP-SMA Antenna Female - Inner hole |[CLICK](https://www.aliexpress.com/item/1005001368629647.html)| [CLICK](https://www.aliexpress.com/item/4001105458127.html) |
| STACKABLE FEMALE HEADER 13 PIN| [CLICK](https://www.aliexpress.com/item/32985331191.html) | [CLICK](https://www.aliexpress.com/item/4000106121057.html) |

## Options

To use your LAN Gateway in USB mode (without the WT32-ETH01 connected):<br>
Solder the jumpers labeled J1/USB or change the default DIP switch position.

!!! danger "DIP switch positions"
    - <b>ON</b> for USB Mode
	  - <b>OFF</b> for LAN Mode<br>

    Both switches should be in the same position.
  
![Jumper-Zigbee](../assets/images/zigbee-gw-lan/jumper-zig.png){: style="height:20%;width:20%" loading=lazy} ![Jumper-Zigbee](../assets/images/zigbee-gw-lan/dip-zig.png){: style="height:15%;width:15%" loading=lazy} 

## Firmware

See the [Quick Start](../radio-docs/quick-start.md#2-download-firmware) for help choosing the correct firmware.

## Flashing

* [YAML Config](https://github.com/mercenaruss/zigstar_gateways/blob/main/files/ESP-HOME/zigstar-gw-lan.yaml)<br>
* [WT32-ETH01 Firmware ESPHome](https://github.com/mercenaruss/zigstar_gateways/raw/main/files/ESP-HOME/zigstar-gw-lan.bin)<br> 
* [ZigStar Firmware](https://github.com/xyzroe/ZigStarGW-FW/releases)[^2]<br> 
* ESPHome flashing guide - [ESPHome](../radio-docs/esp-home.md)<br>
* ZigStar flashing guide - [ZigStar Firmware](../radio-docs/flash-zigstargw.md)<br>
* Zigbee module flashing guide - [ZigStar Multi Tool](../radio-docs/zigstar-multi-tool.md#zigstar-multi-tool)<br>

## Downloads
 - [Gerbers](https://github.com/mercenaruss/zigstar_gateways/tree/main/files/Gerbers)
 - [STL Case](https://github.com/mercenaruss/zigstar_gateways/tree/main/files/STL)
 - [Schematics (pdf)](https://github.com/mercenaruss/zigstar_gateways/tree/main/files/Schematics)
 - [LCSC BOM File](https://github.com/mercenaruss/zigstar_gateways/tree/main/files/BOM)

## Video

*English subtitles available

1. Ethernet Zigbee ZigStar Gateway, installing multiple zigbee2mqtt<br>

	<div class="video-embed" data-youtube="KBEaVZyvSgY" data-title="Ethernet Zigbee ZigStar Gateway, installing multiple Zigbee2MQTT"><a href="https://www.youtube.com/watch?v=KBEaVZyvSgY" target="_blank" rel="noopener">Watch on YouTube</a></div>

2. Server redundancy with Zigbee2MQTT on Zigbee LAN Coordinator Zigstar<br>

	<div class="video-embed" data-youtube="g7BpjCrOhk8" data-title="Server redundancy with Zigbee2MQTT on the ZigStar LAN Coordinator"><a href="https://www.youtube.com/watch?v=g7BpjCrOhk8" target="_blank" rel="noopener">Watch on YouTube</a></div>
	
[^1]: **Not recommended for new assembly.**
[^2]: **All development effort now goes into this firmware; ESPHome debugging and development are deprecated.**