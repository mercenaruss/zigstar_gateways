---
title: ZigStar - Web Installer
description: Firmware Web Installer for ESPHome and Main Firmware
---

<style>
  .md-content__button {
    display: none;
  }
  .pick-variant select {
    background: transparent;
    width: 300px;
    padding: 1px;
    font-size: 16pt;
    border: 1px solid #ddd;
    height: 51px;
    border-radius: 15px;
  }
</style>

# ZigStar - Web Installer

Flash or find your device using the buttons below.<br>
For ESPHome, we prepared ready-to-flash firmware for web flashing.

  - Standard ZigStar firmware
  - Zigbee - ESPHome Firmware with Zigbee on board
  - BT-Proxy - ESPHome Firmware with BT-Proxy functionality on board
  - Mixed - ESPHome Firmware with Zigbee and BT-Proxy on board. May cause interference, use at your own risk.

???+ note

    All ESPHome based firmwares are working over Ethernet.<br>
    For Wi-Fi, download the .yaml file and edit it accordingly.

<ol>
  <li>Plug in your ESP to a USB port. Select firmware for your device</li>
  <li id="coms">Hit "Install" and select the correct COM port. <a href="#coms" onclick="showSerialHelp(); return false;">No device found?</a></li>
  <li>Get ZigStar selected firmware installed and connected in less than 3 minutes!</li>
</ol>

<div class="pick-variant">
<select aria-label="Choose your device and firmware">
  <optgroup label="FOR ALL DEVICES">
    <option value="https://raw.githubusercontent.com/xyzroe/ZigStarGW-FW/main/manifest.json" > ZIGSTAR FW</option>
  </optgroup>
  <optgroup label="LAN Gateway">
    <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-gw-lan/langw-zigbee.json" > ESPHome Zigbee</option>
    <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-gw-lan/langw-btproxy.json" > ESPHome BTProxy</option>
    <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-gw-lan/langw-mixed.json" > ESPHome Mixed</option>
  </optgroup>
  <optgroup label="Lilyzig PoE">
    <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-lilyzig/lilyzig-zigbee.json" > ESPHome Zigbee</option>
    <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-lilyzig/lilyzig-btproxy.json" > ESPHome BTProxy</option>
    <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-lilyzig/lilyzig-mixed.json" > ESPHome Mixed</option>
  </optgroup>
  <optgroup label="Olizig PoE">
    <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-olizig/olizig-zigbee.json" > ESPHome Zigbee</option>
    <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-olizig/olizig-btproxy.json" > ESPHome BTProxy</option>
    <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-olizig/olizig-mixed.json" > ESPHome Mixed</option>
  </optgroup>
</select>
<esp-web-install-button class="button-connect">
  <button slot="activate" class="button">INSTALL</button>
  <span slot="unsupported">Use Chrome Desktop</span>
  <span slot="not-allowed">Ah snap, you are not allowed to use this on HTTP!</span>
</esp-web-install-button>
<a href="http://zigstargw.local/" target="_blank" rel="noopener" class="button">OPEN DEVICE</a>

<br>Powered by <a href="https://esphome.github.io/esp-web-tools/" target="_blank">ESP Web Tools</a><br>
</div>



## YAML Download

For advanced users, .yaml files are available for download to edit settings (Wi-Fi, sensors, etc.).
<div class="pick-variant">
  <form id="downloadyaml" onsubmit="this.action = document.getElementById('yaml').value">
    <select id="yaml" aria-label="Choose the YAML file to download">
      <optgroup label="LAN Gateway">
        <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-gw-lan/langw-zigbee.yaml" > ESPHome Zigbee</option>
        <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-gw-lan/langw-btproxy.yaml" > ESPHome BTProxy</option>
        <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-gw-lan/langw-mixed.yaml" > ESPHome Mixed</option>
      </optgroup>
      <optgroup label="Lilyzig PoE">
        <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-lilyzig/lilyzig-zigbee.yaml" > ESPHome Zigbee</option>
        <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-lilyzig/lilyzig-btproxy.yaml" > ESPHome BTProxy</option>
        <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-lilyzig/lilyzig-mixed.yaml" > ESPHome Mixed</option>
      </optgroup>
      <optgroup label="Olizig PoE">
        <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-olizig/olizig-zigbee.yaml" > ESPHome Zigbee</option>
        <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-olizig/olizig-btproxy.yaml" > ESPHome BTProxy</option>
        <option value="https://raw.githubusercontent.com/mercenaruss/zigstar_gateways/main/files/ESP-HOME/zigstar-olizig/olizig-mixed.yaml" > ESPHome Mixed</option>
      </optgroup>
    </select>
    <input type="submit" value="Download" class="button" >
  </form>
</div>

## Firmware Download

Compiled firmware ready to use. Download and flash or use our web installer above.
<div class="pick-variant">
  <form id="downloadbin" onsubmit="this.action = document.getElementById('bin').value">
    <select id="bin" aria-label="Choose the firmware file to download">
      <optgroup label="FOR ALL DEVICES">
        <option value="https://github.com/xyzroe/ZigStarGW-FW/releases/latest/download/ZigStarGW.bin" > ZIGSTAR FW</option>
      </optgroup>
      <optgroup label="LAN Gateway">
        <option value="https://github.com/mercenaruss/zigstar_gateways/raw/main/files/ESP-HOME/zigstar-gw-lan/langw-zigbee-factory.bin" > ESPHome Zigbee</option>
        <option value="https://github.com/mercenaruss/zigstar_gateways/raw/main/files/ESP-HOME/zigstar-gw-lan/langw-btproxy-factory.bin" > ESPHome BTProxy</option>
        <option value="https://github.com/mercenaruss/zigstar_gateways/raw/main/files/ESP-HOME/zigstar-gw-lan/langw-mixed-factory.bin" > ESPHome Mixed</option>
      </optgroup>
      <optgroup label="Lilyzig PoE">
        <option value="https://github.com/mercenaruss/zigstar_gateways/raw/main/files/ESP-HOME/zigstar-lilyzig/lilyzig-zigbee-factory.bin" > ESPHome Zigbee</option>
        <option value="https://github.com/mercenaruss/zigstar_gateways/raw/main/files/ESP-HOME/zigstar-lilyzig/lilyzig-btproxy-factory.bin" > ESPHome BTProxy</option>
        <option value="https://github.com/mercenaruss/zigstar_gateways/raw/main/files/ESP-HOME/zigstar-lilyzig/lilyzig-mixed-factory.bin" > ESPHome Mixed</option>
      </optgroup>
      <optgroup label="Olizig PoE">
        <option value="https://github.com/mercenaruss/zigstar_gateways/raw/main/files/ESP-HOME/zigstar-olizig/olizig-zigbee-factory.bin" > ESPHome Zigbee</option>
        <option value="https://github.com/mercenaruss/zigstar_gateways/raw/main/files/ESP-HOME/zigstar-olizig/olizig-btproxy-factory.bin" > ESPHome BTProxy</option>
        <option value="https://github.com/mercenaruss/zigstar_gateways/raw/main/files/ESP-HOME/zigstar-olizig/olizig-mixed-factory.bin" > ESPHome Mixed</option>
      </optgroup>
    </select>
    <input type="submit" value="Download" class="button">
  </form>
</div>


<script>
  const selectEl = document.querySelector(".pick-variant select");
  const installEl = document.querySelector("esp-web-install-button");
  installEl.manifest = selectEl.value;
  selectEl.addEventListener("change", () => {
    installEl.manifest = selectEl.value;
  });
  
  function showSerialHelp() {
    document.getElementById('coms').innerHTML = `Hit "Install" and select the correct COM port.<br><br>
    You might be missing the drivers for your board.<br>
    Here are drivers for chips commonly used in ESP boards:<br>
    <a href="https://www.silabs.com/developers/usb-to-uart-bridge-vcp-drivers" target="_blank">CP2102 (square chip)</a><br>
    <a href="https://github.com/nodemcu/nodemcu-devkit/tree/master/Drivers" target="_blank">CH34x (rectangular chip)</a><br><br>
    Make sure your USB cable supports data transfer.<br><br>
    `;
  }
</script>