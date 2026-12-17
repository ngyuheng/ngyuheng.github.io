# ZizhuoPad Blog

<br>

## Introduction

This project was a collaboration between my  friend (we'll call him B) and I. We wanted to create a custom designed macropad for our friend. Turns out that we were not as fast as we hoped we would be.

This project took a lot longer than initially expected. While this macropad was intended for his birthday in 2026, its only going to be complete by his birthday in 2027.

## Features

- Customisable keybindings

- Customisable animations for when keys are pressed or released

- Custom keymapping software for the macropad using USB (ZizhuoPad Studio)

## Technical Details

- Custom PCB using STM32F103C8T6 (initially designed using SparkFun Pro Micro clone)

- Removable keys using Kailh hotswap sockets (originally designed with Gateron hotswap sockets)

- Two interfaces for the macropad and the keymapping software (HID reports on EP1, keymapping software on EP0)

- STM's USB Middleware for USB communication (Customised to use EP0 for the keymapping software)

- Custom keymapping software electron using Three.js for the 3D model of the macropad

- Case 3D printed using PETG filament

## Journal

### Version 1

Initially, the macropad was designed using a SparkFun Pro Micro clone. The design was simple, with only an OLED connected via I2C, and each of the 6 keys connected to the microcontroller via GPIO pins. PCB routing was also relatively simple. A small silkscreen design was added to the PCB as an easter egg for the macropad. As no SMD components were used, the PCB was manufactured by JLCPCB and assembled by hand. The Pro Micro was connected via headers to the PCB.

![PCB Design](/blogs/zizhuopad/images/pcb_3d.png)

Software for the macropad was written in C using Atmel Studio. Drivers for I2C were reused from my previous project involving the Mega2560 microcontroller. The initial software was designed to be simple, with only two static images. One for when the macropad is idle, and one for when a key is pressed. The keys were also designed to be static, and could not have been customised. However, when keys were pressed in quick succession, the OLED would cause the USB HID reports to be delayed, and the macropad would not work well.

B was in charge of designing the case for the macropad. The case was also simple, with a rectangular shape and a small cutout for the OLED which jutted out so that the OLED and Pro Micro could fit and be visible. There was a small inprint of the text "Made with love by YH AND BAKH" designed.

On production, the jutting part of the case was too thin and broke off, so the case had to be redesigned to have a larger jutting part for the OLED. 

![Failed Text](/blogs/zizhuopad/images/text_fail.jpeg)
![Failed Case](/blogs/zizhuopad/images/frame_fail.jpeg)

The case was redesigned to have a thicker jutting part for the OLED, and a larger inprint of the text "Made with love by YH AND BAKH".

![Fixed Case](/blogs/zizhuopad/images/build_old.jpg)

The initial asssumption was that a locking mechanism was not necessary for the lid of the case as the keys would hold the lid in place. This worked somewhat, but the lid was nowhere near as secure as it should have been.

At this point our exams were nearing, and we realised that we had to put the project on hold (though by then the birthday was passed by a few months).

### Version 2

With our exams over, we decided to start from a clean slate. Version 1 worked, but had a lot of room for improvement. This time, we wanted to have a macropad that was easily customisable, more powerful, and had a smaller form factor to allow for a more flush design. We also wanted the macropad to be more secure by using screws and nuts instead.

The STM32F103C8T6 has a built in USB peripheral, and the nature of the microcontroller allows for more complex software to be written. A faster microcontroller would also allow for more complex animations to be displayed on the OLED without affecting the USB HID reports. The STM32F103C8T6 was thus chosen as the microcontroller for the macropad. To reduce the size for a better case, the idea to use headers to connect the dev board was scrapped. Instead, the microcontroller was assembled directly onto the PCB, along with other SMD components and the USB C receptacle. A 16MHz crystal used, which synthesised the 48MHz USB clock. An LED was also added to the PCB to indicate when the macropad is powered on. SWD pins, the OLED, as well as the Kailh hotswap sockets were soldered manually onto the PCB. Though poor practice, the SPDT switch connecting BOOT0 to 3.3V or GND was removed from the list of assembly components and BOOT0 was left floating.

![PCB Design](/blogs/zizhuopad/images/pcb_final_layout.png)
![PCB Design](/blogs/zizhuopad/images/schem.jpg)

![PCB Design](/blogs/zizhuopad/images/front.jpg)
![PCB Design](/blogs/zizhuopad/images/back.jpg)

Software-wise, the last 17KB of the 64KB flash memory was used to store the keybinds and animation frames. 1KB was dedicated to the keybinds, while 16KB was dedicated to the animation frames. With the OLED display being 128*32 pixels, 512 bytes were needed for each frame. A maximum of 31 frames (active + idle) was allowed to be stored in flash memory.

![Animation Frames](/blogs/zizhuopad/images/animation.gif)

EP0 was used to communicate with the keymapping software, while EP1 was used to send USB HID reports. USB processes were called in the main loop. It is however important to remember that the flash memory is only rated for a minimum of 10,000 erase cycles, and thus the flash memory should not be written to too often. However this was justified as even including debugging, the macropad's flash would not realistically be written to more than 10,000 times in its lifetime. 

Four HID commands were implemented for the keymapping software to communicate with the macropad.

> #define HID_CMD_SET_KEYBIND  0x01U // setting key binds
> #define HID_CMD_GET_KEYBIND 0x02U // getting key binds
> #define HID_CMD_SET_ANIMATION 0x03U // setting frames
> #define HID_CMD_GET_ANIMATION 0x04U // getting frames

All reports have the following structure:

| Byte Offset | Size | Description      |
|-------------|------|------------------|
| 0           | 1    | Report ID (0x02) |
| 1           | 1    | HID Command      |
| 2           | 1    | Subcommand       |
| 3-63        | 61   | Payload/Padding  |

Keybind reports do not have subcommands and have their payload starting at byte offset 2. The payload for keybind reports is as follows:

| Byte Offset | Size | Description               |
|-------------|------|---------------------------|
| 2           | 7    | Keymap 0 (SW2)            |
| 9           | 7    | Keymap 1 (SW3)            |
| 16          | 7    | Keymap 2 (SW4)            |
| 23          | 7    | Keymap 3 (SW5)            |
| 30          | 7    | Keymap 4 (SW6)            |
| 37          | 7    | Keymap 5 (SW7)            |
| 44          | 6    | No. keys for each keymap  |
| 50          | 14   | Reserved/Padding          |

Each keymap has a maximum of 7 keys, the first always corresponds to the modifier key, while the rest correspond to the keys that are pressed. 6 is the maximum number due to the limitations of the 6KRO Boot Keyboard report format. NKRO is not supported.

Animation reports have subcommands, which are as follows:

| Subcommand | Description                            |
|------------|----------------------------------------|
| 0x01       | Metadata (e.g. FPS, no. Frames)        |
| 0x02       | Frame Data (i.e. bytes for each frame) |
| 0x03       | Commit (indicates end of transaction)  |

0x01: Metadata:
| Byte Offset | Size | Description                     |
|-------------|------|---------------------------------|
| 3           | 1    | Number of Idle Frames           |
| 4           | 1    | Idle Animaton FPS               |
| 5           | 1    | Number of Active Frames         |
| 6           | 1    | Active Animation FPS            |
| 7           | 1    | (For GET) Max Supported Frames  |
| 8-63        | 56   | Reserved/Padding (7-63 for SET) |

0x02: Frame Data:
| Byte Offset | Size | Description                     |
|-------------|------|---------------------------------|
| 3           | 1    | Frame Index                     |
| 4           | 1    | Chunk Index (0-9)               |
| 5-60        | 56   | Frame Data (56 bytes per chunk) |
| 61-63       | 3    | Reserved/Padding                |

0x03: Commit:
| Byte Offset | Size | Description                     |
|-------------|------|---------------------------------|
| 3-63        | 61   | Reserved/Padding                |

The ZizhuoPad Studio software was written in Electron, with Three.js used to render a 3D model of the macropad. The software allows users to set keybinds and animations for the macropad. The software communicates with the macropad via USB, using the HID commands defined above.

![ZizhuoPad Studio](/blogs/zizhuopad/images/ZizhuoPadStudio.png)

In the frame data, 0xFF represents a white pixel, while 0x00 represents a black pixel. The OLED is monochrome, and thus only supports two colours. 

[img2cpp](https://javl.github.io/image2cpp/) was used to generate the default animations. Take note that the draw mode should be set to "Vertical - 1 bit per pixel" and that the image should be rotated 180 degrees as the OLED is mounted upside down.