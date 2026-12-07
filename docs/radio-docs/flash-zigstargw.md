---
title: Flash ZigStar LAN Gateway
description: Flashing Procedure for ZigStar LAN/POE Gateway 
hide:
  - tags
tags:
  - esp32
  - firmware
  - WT32-ETH01
  - TTGO
  - LAN
  - gateway
---

# Flash ZigStar LAN Gateway Firmware

## Requirements

- [NodeMCU PyFlasher](https://github.com/marcelstoer/nodemcu-pyflasher/releases/latest/download/NodeMCU-PyFlasher.exe)
- [ZigStarGW-FW](https://github.com/xyzroe/ZigStarGW-FW/releases/latest/)[^1]
- USB-C Type Cable

## Flash firmware

### Step 1: Activate Flash Mode

To enable flash mode on the ESP32, press the BOOT button/switch before you plug in the USB cable.<br>
Keep holding it for 5 seconds after you plug the USB cable into your PC.

*Make sure the DIP switch is in ESP mode (or the jumpers are not soldered).

![Press&Hold-BOOT](../assets/images/radio-docs/flash-esp32/Press&Hold-BOOT.png){: style="height:50%;width:50%" loading=lazy}

### Step 2: Firmware flashing

Start the NodeMCU PyFlasher tool you downloaded, then select the identified serial port from the list and the downloaded firmware file.

<div class="swiper stick">
      <div class="swiper-wrapper">
		<div class="swiper-slide">
          <img src="../../assets/images/radio-docs/flash-esp32/NodeMCU-Step1.png" alt="NodeMCU-Step1">
        </div>
        <div class="swiper-slide">
          <img src="../../assets/images/radio-docs/flash-esp32/NodeMCU-Step2.png" alt="NodeMCU-Step2">
        </div>
        <div class="swiper-slide">
          <img src="../../assets/images/radio-docs/flash-esp32/NodeMCU-Step3.png" alt="NodeMCU-Step3">
        </div>
      </div>
	  <div class="swiper-pagination"></div>
      <div class="swiper-button-next"></div>
      <div class="swiper-button-prev"></div>
    </div>

???+ done
	
	At this point you are up and running.<br>
	Access your device by IP or hostname using your browser.

???+ note

    Flashing is required only once, if you assemble the device yourself or move from ESPHome.
	Use [ZigStarGW_vx.x.x.full.bin](https://github.com/xyzroe/ZigStarGW-FW/releases/latest/) for [NodeMCU PyFlasher](https://github.com/marcelstoer/nodemcu-pyflasher/releases/latest/download/NodeMCU-PyFlasher.exe)

### Step 3: Zigbee firmware update (optional)

In case you want to update/install your Zigbee Firmware, follow [ZigStar MultiTool Instructions](zigstar-multi-tool.md)


[^1]: Download [ZigStarGW_vx.x.x.full.bin](https://github.com/xyzroe/ZigStarGW-FW/releases/latest/) if you are using [NodeMCU PyFlasher](https://github.com/marcelstoer/nodemcu-pyflasher/releases/latest/download/NodeMCU-PyFlasher.exe)
[^2]: Will be downloaded .bin , is specially for OTA update.

## Update your firmware

To update your existing firmware[^2] just go to your browser and access your device by IP or hostname.


<div class="swiper stick">
      <div class="swiper-wrapper">
		<div class="swiper-slide">
          <img src="../../assets/images/radio-docs/flash-esp32/Update-firmware-1.png" alt="Access update page">
        </div>
        <div class="swiper-slide">
          <img src="../../assets/images/radio-docs/flash-esp32/Update-firmware-2.png" alt="Download firmware from GitHub">
        </div>
		<div class="swiper-slide">
          <img src="../../assets/images/radio-docs/flash-esp32/Update-firmware-3.png" alt="Update ZigStar firmware">
        </div>
      </div>
	  <div class="swiper-pagination"></div>
      <div class="swiper-button-next"></div>
      <div class="swiper-button-prev"></div>
    </div>

???+ done
	
	Congratulations, you are on last firmware.[^2]

    
