# Week 1 student handout
## Digital forensics and evidence handling

**Name:** ____________________  **Date:** ____________________

I understand this session uses classroom scenarios only. I will not test these ideas on a personal, work, or found device. I will not bypass a lock, guess a password, or keep case material on a personal account.

Signature: ____________________

## The job in one line

Digital forensics means identify, preserve, collect, analyze, and report digital evidence so another person can trust the result.

You examine a verified copy. You do not “just look” at the original.

## Four places evidence lives

| Type | Examples | What a careful examiner asks |
|---|---|---|
| Disk | Laptop drive, SSD, USB, memory card | Which files, including deleted ones, are on a verified image? |
| Memory | RAM of a running computer | What was running, connected, or not saved to disk? |
| Network | Packet captures, server logs | Which systems communicated, and what did the logs record? |
| Mobile | Phone, tablet, official backup | What did an authorized collection capture from the device? |

Shutting a computer off throws away RAM and live network state. Leaving it on, and clicking around, changes the disk and the logs.

## Words you must be able to use

**Live acquisition.** The system stays on. You may capture memory and open sessions. Your tools will change the system a little, so you note every action.

**Dead acquisition.** The system is already off. You take a disk image. RAM is already gone. If the disk was encrypted and locked, the image may be unreadable.

**Order of volatility.** Collect fragile evidence before stable evidence, and only if the case scope needs it: memory, then network state, then disk, then backups.

**Forensic image.** A bit-level copy, often RAW/DD or a format such as E01, checked with a hash. Week 2 is the tool class. Today you only need the idea.

**Hash.** A fingerprint of data. If the hash matches, the copy matches the hashed source. SHA-256 is the one to prefer. A matching hash does not excuse missing notes from earlier handling.

**Chain of custody.** The unbroken record of where an item was and who held it.

## First things you do

1. Confirm someone authorized the work, and what is in scope.
2. Write down the time, the place, and what you can see.
3. Photograph a powered-on screen and the connected cables before anyone changes them.
4. If it is on, leave it on until a supervisor decides. If it is off, leave it off.
5. Do not install tools, delete files, charge a phone on a random computer, or “take a quick look.”
6. Put the item in a labeled container. Sign every time it changes hands.

## What you say if someone pressures you

> I can’t examine the original device. I’ll record the request and take it to the supervisor. We only examine a forensic image inside the approved scope.

## Legal boundary

The Information Technology Act, 2000 is the Indian cyber law you will hear named. You are not learning to interpret it today. Electronic records are useful only if a responsible person can explain where they came from. If someone mentions a 65B certificate, that is a decision for a senior or counsel. Your job is accurate notes.

Do not take a person’s private phone because a manager asked in the hallway. Do not put evidence photos in a personal chat.

## Today’s exercise

Case **DF-2026-014**. At **11:40 on 17 Nov 2026** reception gives you:

- a powered-off Dell laptop, said to belong to employee **R. Shah** (evidence `DF-2026-014-A`)
- a blue 32 GB USB drive from the same bag (evidence `DF-2026-014-B`)

The battery was already removed. Nobody took photos. The items were in an unlocked drawer since **09:10**. You keep them until **12:05**, then place them in **Evidence Locker B** and sign them over to your supervisor.

With your partner:

1. Write three things that were already wrong before you arrived.
2. Fill one chain-of-custody form section for each item.
3. If you cannot see a serial number, write “not recorded at intake.” Do not guess.
4. Write your own one-sentence refusal to “just log in and check.”

## Five checks before you leave

1. Name the four forensic types.
2. Give one gain and one loss for live acquisition.
3. Order these from most fragile to least: remote backup, RAM, disk.
4. What does a matching hash prove?
5. Who is allowed to decide the legal scope of a case?

## Before next class

Finish this sentence five times, with five different actions: “If I am the first person to see a powered-on laptop in a case, I will…”
