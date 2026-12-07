---
title: ZigStar Multi Tool
description: Instructions for ZigStar Multi Tool
hide:
  - tags
tags:
  - cc2538-bsl
  - flashing
  - bsl
  - erase
  - nvram
  - multitool
---

# ZigStar Multi Tool

[ZigStar Multi Tool](https://github.com/xyzroe/ZigStarGW-MT) is a GUI tool designed for easy work with the ZigStar LAN Gateway and USB Stick, packaged as a single executable file.<br>
You can get started without installing Python or any modules - just download and open it.

*All ZigStar boards( LAN or USB) are supported by Multi Tool.(now also supports sticks, regardless of the manufacturer) 

[Download](https://github.com/xyzroe/ZigStarGW-MT/releases/){ .md-button , target=_blank}

## Features
- Read / Write / Erase NVRAM memory of Zigbee module
- Write / Verify / Erase firmware of Zigbee module
- Backdoor Serial Loader turns on automatically
- Manual restart of  Zigbee module or ESP32 is available
- Compatible with macOS, Windows and Ubuntu
  
## Screenshots

<table>
<tr> 
<td width="50%">

<b>Windows</b>
<img src="../../assets/images/radio-docs/multitool/multitool-app-win.png" alt="ZigStar Multi Tool on Windows" loading="lazy">
</td>
<td width="50%">

<b>macOS</b>
<img src="../../assets/images/radio-docs/multitool/multitool-app-osx.png" alt="ZigStar Multi Tool on macOS" loading="lazy">
</td>
</tr>
</table>

## Instructions:

### Identify Port

In the main window, press the refresh button to identify your USB Stick port or LAN Gateway address, then choose your device from the drop-down list:

![ZigStar GW Multi Tool](../assets/images/radio-docs/multitool/multitool-1.png){: style="height:50%;width:50%" loading=lazy}

### Firmware update

1. Choose your .hex file from your PC
2. Choose the required options, usually Erase, Write and Verify
3. Press Start to begin flashing (not all USB dongles enter BSL mode automatically, depending on the manufacturer)*

![Multi Tool FLASH](../assets/images/radio-docs/multitool/multitool-2.png){: style="height:50%;width:50%" loading=lazy}

*All ZigStar sticks and LAN gateways enter BSL mode automatically.

### NVRAM Tools

When you run into firmware bugs or Zigbee network problems, the NVRAM tools can help.

1. Back up your Zigbee NVRAM for future use, or restore it to another dongle/LAN coordinator
2. Write an existing backup back to your dongle/LAN coordinator
3. Erase your dongle/LAN coordinator NVRAM for a fresh install

![Multi Tool NVRAM](../assets/images/radio-docs/multitool/multitool-3.png){: style="height:50%;width:50%" loading=lazy}

## Video description

*English subtitles available

<div class="video-embed" data-youtube="o8u1tMEa9lA" data-title="ZigStar Multi Tool video"><a href="https://www.youtube.com/watch?v=o8u1tMEa9lA" target="_blank" rel="noopener">Watch on YouTube</a></div>

