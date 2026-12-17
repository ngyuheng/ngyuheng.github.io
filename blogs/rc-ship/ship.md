# RC Ship Blog

<br>

## Introduction

This project was inspired by the work of my friend [Yue Jiakai](https://pandabruh.github.io/projects/drone/). This project involves the use of a DualShock 4 controller to control a remote-controlled ship. To do this, the DualShock 4 controller will connect to an ESP32 microcontroller via Bluetooth, which will then send commands to the ship via a 2.4GHz RF module.

The goal of the project is to create a stable, sea-worthy ship that can be controlled reliably in an open space via the DualShock-ESP32 system.

## Features

- RC Ship platform with RF module to control rudders and motors

- DualShock 4 controller to control the ship via Bluetooth

## Technical Details

- 2.4GHz band using NRF24L01+ transceiver module (following spectrum use regulations set by IMDA)

- STM32F103C8T6 microcontroller on the ship

- ESP32 microcontroller as a proxy between the DualShock 4 controller and the ship's microcontroller

## Journal

### *To be continued after the project is finished.*