---
title: "flashing an oscilliscope"
date: 2026-12-16T12:00:00Z
---

## Getting a sine wave out of a FNIRSI 2C53P

My son's mouse stopped working and he thought he'd have a go at fixing it. Somehow I ended up fixing the oscilloscope.

Our multimeter had died a few weeks earlier. We thought we might as well get something a bit more versatile this time, so we bought a FNIRSI 2C53P. It's an oscilloscope which doubles as a multimeter and has a signal generator built in.

For what we wanted to try on the mouse we needed to feed a sine wave into the circuit and see what came out. Before we got as far as the mouse I plugged the signal generator straight into the oscilloscope, selected a sine wave and got a very nice square wave.

It hadn't occurred to me when buying a three-in-one device to ask whether I could use two of the three at once.

What puzzled me was that [the chap who reviewed it for Elektor](https://www.elektormagazine.com/review/fnirsi-2c53p-50-mhz-dual-channel-oscilloscope-review?view=print) had done exactly what I'd just done. He was a bit concerned that his 1 kHz sine wave was actually 993 Hz. I'd have been quite happy with 993 Hz.

[Someone on 4PDA](https://4pda.to/forum/index.php?showtopic=1107029&st=60) had the considerable advantage of owning a second oscilloscope. Using that, he could see that the generator was producing the waveform he'd asked for right up until he switched the FNIRSI into oscilloscope mode. At which point it changed to a 1 kHz square wave.

Further down the thread people were comparing firmware versions. They'd seen the problem on V1.11 and V1.14. [Going back to V1.8](https://4pda.to/forum/index.php?showtopic=1107029&st=100) had got the two functions working together again for some of them.

Mine was running V1.14. I had a look at the release notes and one of the things they'd corrected was the way the scope displayed period and pulse width. I was quite keen to keep that bit.

So I asked Codex to disassemble the firmware and see if I could have both.

It helped enormously knowing what the other chap had measured. His square wave was 1,000 Hz, 50% duty cycle and 3 volts. When Codex compared the old and new code, there was a particularly interesting bit in the newer version which checked for 1000, 50 and 30. If my settings were wrong it very helpfully corrected them for me.

The software already skipped over that whole bit of code whenever I selected anything other than the oscilloscope. All we had to do was make it skip over it for the oscilloscope as well.

Of the 308,416 bytes in the application, we changed one.

I tried it again. Square wave.

That had us stumped for a while. We'd even read the file back off the scope and checked every byte. And since we'd been so clever about only changing one of them, the About screen said V1.14.2.2 either way.

I gave up and decided to install V1.8 after all. By this stage Windows was asking me to insert a disk into my oscilloscope.

It finally dawned on me when I turned the scope off and back on again and saw “Firmware upgrading”. I'd copied the file across and missed the bit about rebooting to install it. For once I was quite pleased Windows had refused to cooperate. Our modified version was still the only one there.

I selected a 2 kHz sine wave, switched to the oscilloscope and pressed Auto.

A sine wave.

Next time I'm changing two bytes. The second one will be somewhere I can see it on the About screen.
