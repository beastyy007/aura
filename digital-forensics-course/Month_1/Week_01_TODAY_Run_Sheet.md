# Week 1 — Today’s run sheet
## Digital forensics, legal boundaries, evidence handling

**Audience:** interns, first session
**Length:** 2.5–3 hours (a 90-minute cut is at the bottom)
**Print:** `Week_01_Student_Handout.md` (one each) and `templates/chain_of_custody_form.md` (one per pair)
**Keep closed until debrief:** `Week_01_Instructor_Answers.md`

## Outcome

By the end they can explain what digital forensics is, name disk / memory / network / mobile, follow first-responder rules, and fill a chain-of-custody form. They do not image anything today.

## Clock

| Time | Do this |
|---|---|
| 0–10 | Ground rules. Classroom scenarios only. No personal devices, no malware, no tools on a friend’s laptop. They sign the handout acknowledgement. |
| 10–35 | Opening story, then the five-step process and the four types. Ask the three cold-call questions on the handout. |
| 35–55 | Legal boundaries. Four scenario cards. You are not teaching them to give legal advice. |
| 55–65 | Break |
| 65–95 | Board: six first-responder rules, live vs dead, order of volatility, chain-of-custody sentence. |
| 95–140 | Read the DF-2026-014 intake. Pairs complete the form. |
| 140–160 | Debrief from the answer file. Five exit questions. Each person writes one thing they will never do to original evidence. |

## Opening story (say it)

A restaurant chain thinks a manager copied the customer list to a USB stick and emailed it out. HR already opened the laptop, clicked around, and copied a folder onto their own desktop. They want the interns to “just look and confirm.”

Ask: **Is that laptop still good evidence?**
You want: the files may still be there, but HR already changed the system. Today is about not becoming the next person to do that.

## Board — process

> Identify → Preserve → Collect → Analyze → Report

Digital forensics is disciplined handling so someone else can trust the finding and the process. It is not randomly opening files.

1. Identify sources: laptop, phone, USB, logs, cloud account.
2. Preserve them so they do not change.
3. Collect a verified copy with an accepted method.
4. Analyze the copy, not the original.
5. Report what you did, what you found, and what you did not find.

Plain Locard: contact leaves traces. So does a careless examiner.

## Board — four types

| Type | Looks at | Question | Fragile? |
|---|---|---|---|
| Disk | HDD, SSD, USB, images | What was stored, deleted, hidden? | Stable until written |
| Memory | RAM | What was running or injected? | Gone on shutdown |
| Network | Packets and logs | Who talked, did data leave? | Live traffic fades; logs last |
| Mobile | Phones, tablets | Messages, apps, location, backups | Locks and remote wipe |

Cold calls: shutdown loses RAM and live network state. You analyze a verified copy. The product is findings plus a record of how you got them.

## Board — legal line

Say: “You are not lawyers. You do not give legal advice. You follow procedure so a lawyer can use your work.”

- They should know the name Information Technology Act, 2000 (later amended). Do not quote sections or spot legal conclusions.
- Electronic records can matter. How they were collected matters too.
- They will hear “65B certificate.” A senior or counsel decides if one is needed. Interns keep the handling record. They do not draft the certificate.
- Refuse: taking a personal device on a verbal ask, guessing passwords, case facts in personal chat, random tools on evidence systems.

Scenario cards: HR already copied files = contamination. “Check personal WhatsApp tonight” = no authority. “Delete the malware, then image” = destroyed and altered evidence. Nobody logged the USB = broken chain of custody.

## Board — handling

1. Scope before touch.
2. No quick look.
3. Notes and photos before changes.
4. On stays on until a decision. Off stays off.
5. Isolate only if you can explain it in the notes.
6. One custodian at a time. Every handoff is signed.

| | Live | Dead |
|---|---|---|
| State | Running | Off |
| Gain | RAM, connections, open volumes | Stable disk image |
| Cost | Tools change the live system a little | RAM gone; disk may be locked by encryption |

Volatility order: registers/cache (not their job) → RAM → network state → running processes → disk → backups and remote logs. Collect down that list only if scope needs it.

Chain of custody, they repeat:

> The unbroken record of who collected an item, where it was, who touched it, when, and why.

A hash shows a copy matches the hashed source. It does not fix bad handling before the hash. Prefer SHA-256. They will still see MD5 in old cases.

## Exercise prompt (read once)

Case DF-2026-014. On 17 Nov 2026 at 11:40, reception hands you a powered-off Dell laptop said to belong to R. Shah, plus a blue 32 GB USB from the laptop bag. Someone already removed the battery. No photos. Both items sat in an unlocked drawer from 09:10. You hold them until 12:05, then lock them in Evidence Locker B and sign them to your supervisor.

Pairs: list three problems before 11:40; IDs `DF-2026-014-A` laptop and `DF-2026-014-B` USB; complete the form; do not invent a serial; write the sentence they will use if HR says “just log in.”

## 90-minute cut

Skip the card game and the written exit line. Do not skip the form. Exit questions to keep: name the four domains, what a hash does and does not prove, who sets scope.

## If they ask

- RAM capture is Week 6. Today only decides whether RAM matters.
- Imagers are Week 2. Today decides not to work on the original.
- Phones are Week 9, authorized lab images only.
- “Which IT Act section?” Escalate. Do not answer from memory in front of the class.
