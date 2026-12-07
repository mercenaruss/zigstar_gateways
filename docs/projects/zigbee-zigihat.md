---
title: ZigiHAT PoE - Zigbee HAT for Raspberry Pi
description: Raspberry Zigbee HAT - Zigbee Coordinator
tags:
  - raspberry coordinator
  - raspberry zigbee shield
  - raspberry hat
  - zigihat
hide:
  - tags
  - toc
---

# ZigiHAT PoE - Zigbee HAT for Raspberry Pi

<figure markdown>
  ![ZigiHAT Raspberry HAT](../assets/images/zigbee-zigihat/ZigiHAT-1.png){ width="800" }
  <figcaption>Raspberry Zigbee HAT</figcaption>
</figure>

## Features
- [CC2652P](https://www.ti.com/product/CC2652P) chip from Texas Instruments, using the [RF-BM-2652P2](https://www.aliexpress.com/item/1005002460600394.html) module:
    - Max. RF power: 20 dBm
    - Built-in ROM serial bootloader - no external programmer/debugger needed
- SMA antenna for 2.4 GHz (Zigbee)
- PoE IEEE 802.3af or passive 48V PoE support
- RTC with backup battery for offline timekeeping
- ID EEPROM (firmware still under development)
- Easy programming using [CC2538-BSL](https://github.com/JelmerT/cc2538-bsl) or [OpenOCD](https://openocd.org/) JTAG ([scripts provided](#flashing))
- QWIIC/Stemma QT compatible I2C expansion header
- BSL and RESET buttons


## What is included
- ZigiHAT Addon board - 1 pcs
- Standoff - 4 pcs
- Plastic screws - 4 pcs

## Flashing

To make setup and flashing easier, we provide scripts for setting up the ZigiHAT:<br>

- <b>Pi_Flasher_CC2538</b> - Run to flash the latest [Koenkk firmware](https://github.com/Koenkk/Z-Stack-firmware) using [CC2538-BSL](https://github.com/JelmerT/cc2538-bsl)
  ```
  curl -s https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/Tools/Scripts/Pi_Flasher_CC2538.sh > Pi_Flasher_CC2538.sh && chmod +x ./Pi_Flasher_CC2538.sh && ./Pi_Flasher_CC2538.sh
  ```

- <b>Pi_Flasher_JTAG</b> - Run to flash over JTAG the last [Koenkk firmware](https://github.com/Koenkk/Z-Stack-firmware) using [OpenOCD](https://openocd.org/)
  ```
  curl -s https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/Tools/Scripts/Pi_Flasher_JTAG.sh > Pi_Flasher_JTAG.sh && chmod +x ./Pi_Flasher_JTAG.sh && ./Pi_Flasher_JTAG.sh
  ```
- <b>Pi_Starter</b> - Run to set up Wi-Fi/Bluetooth, RTC and I2C on your Raspberry Pi (all available on the ZigiHAT)
  ```
  curl -s https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/Tools/Scripts/Pi_Starter.sh > Pi_Starter.sh && chmod +x ./Pi_Starter.sh && ./Pi_Starter.sh
  ```

!!! tip
      
    Disabling Wi-Fi and Bluetooth is recommended if your system does not use them. <b>Pi_Starter</b> will ask you.<br>
    Bluetooth **must** be disabled because it overlaps with the Zigbee port.

!!! danger "Flashing settings"
    To use either flashing method (<b>Pi_Flasher_CC2538</b> or <b>Pi_Flasher_JTAG</b>), all switches of the DIP switch (FLASH) must be in the ON position.
