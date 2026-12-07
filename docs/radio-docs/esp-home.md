---
title: Configuration ESP-HOME
description: ZigStar LAN Coordinator Setup Documentation
hide:
  - tags
tags:
  - ESP-HOME
  - LAN
  - WEB
---

# ESPHome

To change the default settings of the ESPHome firmware, follow the guides below.

## Install ESPHome 

Choose one of the two available options:

=== "HA Supervised"

	Uses the Home Assistant add-on. Installation instructions are [here](https://esphome.io/guides/getting_started_hassio.html)
	
=== "Standalone"

	Can be installed on bare metal or in Docker (I personally run it on Windows). Follow the instructions [here](https://esphome.io/guides/getting_started_command_line.html)
	
!!! info	
	In both cases you need to download the .yaml file for your PCB.

## Substitutions

Use this section to change, for example, the gateway hostname, the friendly name in Home Assistant, or your API and OTA passwords.

Edit only these items at the beginning of the .yaml file:

![Esp-Home-Edit](../assets/images/radio-docs/esp-home/esp-home-sub.png){ loading=lazy }

## Static IP

To keep the same IP address after every reboot, you have two options: 

- setup static ip in your router config 
- modify .yaml file.

![Esp-Home-Static IP](../assets/images/radio-docs/esp-home/esp-home-static.png){ loading=lazy }

## Generate and install updated firmware

![Esp-Home-Install](../assets/images/radio-docs/esp-home/esp-home-install.png){ loading=lazy }


!!! danger
	An error in the IP configuration can stop the gateway from connecting, and you will then need to re-flash it with a USB-to-serial converter (applies to the Wi-Fi gateway).
!!! danger
	After changing IP parameters, OTA updates will not work until the firmware is flashed to the ESP module using Manual Download.
		
=== "Wirelessly"

	If you only changed the substitutions section, press the Install button in the ESPHome interface, then choose Wirelessly.
	
	![Esp-Home-Install Wirelles1](../assets/images/radio-docs/esp-home/esp-home-method-w.png){ loading=lazy }
	
	![Esp-Home-Install Wirelles2](../assets/images/radio-docs/esp-home/esp-home-manual-wirelles.png){ loading=lazy }
	
=== "Manual Download"

	After changing IP parameters, OTA updates will not work until the firmware is flashed to the ESP module manually.
	
	1. Press Manual Download
	
		![Esp-Home-Manual Download](../assets/images/radio-docs/esp-home/esp-home-method-m.png){ loading=lazy }
	
	2. The debug console confirms that the firmware was built, and a Download button appears in the bottom right corner.
	
		![Esp-Home-Debug](../assets/images/radio-docs/esp-home/esp-home-manual-success.png){ loading=lazy } ![Sub](../assets/images/radio-docs/esp-home/esp-home-manual-download.png){ loading=lazy }
	
	3. Open your gateway address in browser and update firmware:
	
		![Esp-Home-OTA Update](../assets/images/radio-docs/esp-home/esp-home-update.png){ loading=lazy }
	

