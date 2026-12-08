---
title: Quick Start
description: Quick Start for ZigStar Projects
hide:
  - tags
tags:
  - Quickstart
  - ZHA
  - Zigbee2MQTT
  - Z2M
  - Home Assistant
  - HA
---

# Quick Start for ZigStar Projects

This page walks you through setting up your ZigStar USB or LAN coordinator for use with [Zigbee2MQTT](https://www.zigbee2mqtt.io/) (Z2M) or [ZHA](https://www.home-assistant.io/integrations/zha/), the Home Assistant Zigbee integration.

## 1. Plug your device in

First step in getting your coordinator working is to ensure that your computer, server or Raspberry Pi recognises the device plugged in (specifically, the "USB to Serial Converter" chip) and installs the drivers needed. 

Network devices must be reachable on your network by IP address or hostname.

Each coordinator is compatible by default with [Zigbee2MQTT](https://www.zigbee2mqtt.io/) and [ZHA](https://www.home-assistant.io/integrations/zha/)

## 2. Download firmware

If you use the correct firmware, you don't need an external debugger/programmer, because the chips have a built-in bootloader (BSL). 

There are two ways you can use your device, either as a **coordinator** or a **router**.

=== "**Coordinator**"
	This is the firmware you need if you're going to be using your coordinator with [Zigbee2MQTT](https://www.zigbee2mqtt.io/), [ZHA (Home Assistant)](https://www.home-assistant.io/integrations/zha/) or any other ZNP-firmware-compliant software.
     
	| RF-STAR RF-BM-2652P2 | Ebyte E72-2G4M20S1E
	|----------------------|--------------------|
	| [CC1352P2_CC2652P_launchpad_coordinator_*.zip](https://github.com/Koenkk/Z-Stack-firmware/releases)| [CC1352P2_CC2652P_other_coordinator_*.zip](https://github.com/Koenkk/Z-Stack-firmware/releases)|

	!!! info
		CC1352P2_CC2652P_launchpad_coordinator_*.zip - RF-BM-2652P1/P2 modules<br>
		CC1352P2_CC2652P_other_coordinator_*.zip - E72-2G4M20S1E module
		
=== "**Router**"
	 If you're looking to extend the range of your network, flash your coordinator with the router firmware and plug it into a power source somewhere central in your home for stand-alone operation. Refer to the [router firmware folder](https://github.com/Koenkk/Z-Stack-firmware/tree/master/router) for setup instructions.
	
	| RF-STAR RF-BM-2652P2 | Ebyte E72-2G4M20S1E
	|----------------------|--------------------|
	| [CC1352P2_CC2652P_launchpad_router_*.zip](https://github.com/Koenkk/Z-Stack-firmware/releases)| [CC1352P2_CC2652P_other_router_*.zip](https://github.com/Koenkk/Z-Stack-firmware/releases)|

	!!! info
		CC1352P2_CC2652P_launchpad_router_*.zip - RF-BM-2652P1/P2 modules<br>
		CC1352P2_CC2652P_other_router_*.zip - E72-2G4M20S1E module

!!! tip "Not sure which file you need?"
	Use the [firmware selector](firmware-selector.md): pick your device or the label printed on your Zigbee module.

!!! tip "Which file do I download?"
	Firmware is published on the [Z-Stack-firmware releases page](https://github.com/Koenkk/Z-Stack-firmware/releases). Open the newest **Z-Stack_3.x.0_coordinator_YYYYMMDD** (or *router*) release and download the matching file from its *Assets* list, e.g. `CC1352P2_CC2652P_launchpad_coordinator_YYYYMMDD.zip`.

!!! danger
	It is crucial that you download the correct firmware for your coordinator as using the wrong firmware will disable the BSL and you will need an external debugger / programmer to flash your coordinator again.</p>
		
## 3. Flash the firmware

With the firmware of your choice downloaded and unzipped, you should end up with a single .hex file that will need to be flashed to your coordinator. Three options for that:

  - The beginner-friendly option: [ZigStar Multi Tool](../radio-docs/zigstar-multi-tool.md#zigstar-multi-tool)
  - Windows-only option: [Flash firmware using TI's Flash Programmer 2](flash-ti-flash-prog.md)
  - Cross-platform option using Python: [Flash firmware using cc2538-bsl](flash-cc-bsl.md)

## 4. Set up Zigbee2MQTT or ZHA

Configure your choice of software so that it can talk to your coordinator. See [Connect to Zigbee2MQTT / ZHA](z2m-zha.md) for step-by-step instructions.

## 5. Have fun!

With your coordinator flashed and the software of your choice configured,  you can start to pair your devices and start exploring the world of open-source Home Automation!<br>
A significant amount of effort goes to developing, maintaining and supporting the open source home automation ecosystem so if you can, please consider donating to the great software projects that are mentioned in these pages.<br>

A portion of each sale of ZigStar radio boards will be donated to [@Koenkk](https://github.com/Koenkk/) to support his work on [Zigbee2mqtt](https://github.com/Koenkk/zigbee2mqtt).
