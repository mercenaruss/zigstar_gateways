---
title: ZigStar Stick v4 Pro
description: Zigbee USB Stick - CC2652P2 Zigbee Coordinator
tags:
  - zigbee stick
  - zigbee usb-stick
  - usb zigbee gateway
  - zigbee dongle
  - zigbee coordinator
hide:
  - tags
  - toc
---

# ZigStar Stick v4 Pro (ZBStick-Pro)
<div class="swiper stick">
      <div class="swiper-wrapper">
        <div class="swiper-slide">
          <img src="../../assets/images/zbstick-pro/1.webp" alt="ZigStar Stick v4 Pro USB Zigbee stick with antenna" width="800" height="800" loading="lazy">
        </div>
        <div class="swiper-slide">
          <img src="../../assets/images/zbstick-pro/2.webp" alt="ZigStar Stick v4 Pro with antenna, side view" width="800" height="800" loading="lazy">
        </div>
        <div class="swiper-slide">
          <img src="../../assets/images/zbstick-pro/3.webp" alt="ZigStar Stick v4 Pro, front view with SMA antenna connector" width="800" height="800" loading="lazy">
        </div>
        <div class="swiper-slide">
          <img src="../../assets/images/zbstick-pro/4.webp" alt="ZigStar Stick v4 Pro, back view with SMA antenna connector" width="800" height="800" loading="lazy">
        </div>
        <div class="swiper-slide">
          <img src="../../assets/images/zbstick-pro/5.webp" alt="ZigStar Stick v4 Pro with antenna, angled view" width="800" height="800" loading="lazy">
        </div>
      </div>
	  <div class="swiper-pagination"></div>
      <div class="swiper-button-next"></div>
      <div class="swiper-button-prev"></div>
    </div>

 <button>
[Buy on Elecrow](https://www.elecrow.com/zbstick-p-zigstar-stick-pro.html){ .md-button }
</button>

## Features

- [TI CC2652P](https://www.ti.com/product/CC2652P) SimpleLink™ 2.4 GHz Multiprotocol Wireless MCU targeting Zigbee, Bluetooth 5.1 Low Energy, Thread + 19.5-dBm high-power amplifier<br>
- Supports the RF-STAR RF-BM-2652P1 and RF-BM-2652P2 modules (CC2652P on board)<br>
- BSL and RST buttons<br>
- 2 status LEDs<br>
- Compatible with [Z2M](https://www.zigbee2mqtt.io/) and [ZHA](https://www.home-assistant.io/integrations/zha/)<br>
- SMA antenna port for an external antenna<br>
- Easy programming with [ZigStar Multi Tool](../radio-docs/zigstar-multi-tool.md#zigstar-multi-tool). No external programmer needed!<br>
- Communicates via the common CH340E/CH340C USB-UART Bridge<br>
- Plug & Play, comes pre-flashed<br>

## Where to buy 

Assembled versions of the ZigStar Stick v4 Pro are available for purchase.<br>
<b>Shipping is done from Germany.</b><br>
Each order contains a fully assembled and tested PCBA along with a plastic enclosure and a small +3dBi antenna.

## Revisions

There are two tested versions of the stick:<br>
- [CH340C 3D Printed Case version](https://github.com/mercenaruss/zigbee-stick-v4/raw/main/files/gerber/Gerber_Zigbee%20Stick%20v4.0%20-%20CH340C.zip), easier to solder, with Auto-BSL and ESD protection.[^1]<br>
- [CH340C Factory Case version](https://github.com/mercenaruss/zigbee-stick-v4/raw/main/files/gerber/Gerber_Zigbee%20Stick%20v4.0%20-%20CH340C%20-%20Factory%20VG-S48_AK-N-12.zip),[^2] fits these factory cases: [VG-S48](https://www.aliexpress.com/item/33004560005.html)/[AK-N-12](https://www.aliexpress.com/item/32764195967.html)<br>

CH340C versions use this [3D Model Case](https://github.com/mercenaruss/zigbee-stick-v4/blob/main/files/STL)<br>
Factory cases are available on AliExpress: [VG-S48](https://www.aliexpress.com/item/33004560005.html)/[AK-N-12](https://www.aliexpress.com/item/32764195967.html) 

## Bill of Materials:

EasyEDA-generated BOM; you can order directly on [LCSC](https://lcsc.com) - [BOM](https://github.com/mercenaruss/zigbee-stick-v4/blob/main/files/BOM_Zigbee%20Stick%204.0%20CH340E-C.csv)

| Designator  | Name  | Footprint | Quantity |
| :------------|:---------------|:-----|:--------:|
| U1| RF-BM-2652P1/P2| | 1 |
| U2|AMS1117-3.3 |SOT-223| 1 |
| U3 | CH340E/CH340C|MSOP-10/SOP-16 |1|
| R1 | 10 kohm|SMD 0805 |1|
| R2,R3 | 1 kohm|SMD 0805 |2|
| R4 | 100 ohm|SMD 0805 |1|
| C1| 10uF|SMD_L3.2-W1.6|1|
| C2,C4| 100nF|SMD 0805|2|
| C3| 22uF|SMD_L3.2-W1.6|1|
| L1,L2| RED/GREEN LED|SMD 0805|2|
| SBL,RST|PUSH BUTTON |SMD_L3.9-W3.0-P4.45|2|
| USB| USB A MALE|USB-A-SMD_USB-A-1-TH|1|
| JTAG| PIN HEADER 5 PIN|2.54x5P|1|
| ANT| SMA ANTENNA PORT 1.6mm||1|
| D1| ESD USBLC6-2SC6|SOT-23-6|1|

**WARNING** D1 is used only for CH340C and Factory Case sticks.<br>
These items are not available on LCSC; you can get them on AliExpress:<br>
 - [RF-BM-2652P1/P2](https://www.aliexpress.com/item/1005002460600394.html)<br> 
 - [RP-SMA Antenna PCB Connector 1.2/1.6mm](https://aliexpress.ru/item/32812717211.html)<br> 
 - [RP-SMA Antenna Female - Inner hole](https://www.aliexpress.com/item/1005001368629647.html)<br> 
 - Cases [VG-S48](https://www.aliexpress.com/item/33004560005.html)/[AK-N-12](https://www.aliexpress.com/item/32764195967.html)<br> 
 
## Firmware

Module is compatible with [Z2M](https://www.zigbee2mqtt.io/).
Firmware [CC1352P2_CC2652P_launchpad_coordinator_*.zip](https://github.com/Koenkk/Z-Stack-firmware/releases).<br>
Default TX Power is <b>9 dBm</b>. It can be adjusted in Z2M config section:

    advanced:
      transmit_power: 10

Available TX power values: -20,-18,-15,-12,-10,-9,-6,-5,-3,0,1..5,14..20 [^3]

## Downloads
 - [Gerbers](https://github.com/mercenaruss/zigbee-stick-v4/tree/main/files/gerber)<br> 
 - [STL Case](https://github.com/mercenaruss/zigbee-stick-v4/tree/main/files/STL)<br>
 - [Schematics (pdf), Revision 1](https://github.com/mercenaruss/zigbee-stick-v4/tree/main/files/schematics)<br> 
 - [LCSC BOM File](https://github.com/mercenaruss/zigbee-stick-v4/blob/main/files/BOM_Zigbee%20Stick%204.0%20CH340E-C.csv)<br>
 
## Video

*English subtitles available

<div class="video-embed" data-youtube="vhDZYdSpEH4" data-title="ZigStar Stick v4 Pro video"><a href="https://www.youtube.com/watch?v=vhDZYdSpEH4" target="_blank" rel="noopener">Watch on YouTube</a></div>

[^1]: **Not recommended for new assembly.**
[^2]: **Recommended version for assembly.**
[^3]: **After many tests, the recommended value is 10 dBm, depending on your environment.**
