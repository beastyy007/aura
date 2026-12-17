# Week 2 preview — only if Week 1 finished early
## Disk and file-system ideas, no imaging lab

Do not open an imager today. This is vocabulary for the next class.

## Say this

A disk is a stack of storage locations. Older spinning disks are often described with platters, tracks, and sectors. A sector is a small addressable block. A file system groups sectors into clusters (Windows often says “clusters”; the exact size depends on the format).

HDD vs SSD, for investigators:

- An HDD usually keeps deleted data until those sectors are reused.
- An SSD may use wear-leveling and TRIM. Deleted data can disappear even when nobody securely wiped it. Do not promise students they can always recover deleted files from an SSD.
- In both cases, you image first and recover from the image.

Names to introduce, not master:

| Name | One sentence |
|---|---|
| FAT16 / FAT32 | Older, simpler file systems. Still common on small removable media. |
| exFAT | Often used on large USB drives and SD cards. |
| NTFS | The usual Windows file system. The Master File Table (MFT) is the index of files. |
| MFT record | One file’s metadata. Useful names inside it include `$STANDARD_INFORMATION` and `$DATA`. |
| RAW / DD | A straight bit-for-bit image. |
| E01 | A common expert-witness image format that can store case metadata and checksums. |

The Week 2 lab, when you actually run it, is: attach the source through a write blocker or use an approved image, create a RAW or E01 image with FTK Imager or Guymager, record the hash the tool reports, and store the image with the custody form. Do not demonstrate that on the original evidence disk.

## If they ask “what is carving?”

Carving searches an image for file headers and footers when the file system entry is gone. That is Week 3. Do not start Scalpel or Autopsy today.

## Bridge homework

Ask them to bring the five “powered-on laptop” bullets from Week 1, plus one question about HDD vs SSD. That is enough to start Week 2.
