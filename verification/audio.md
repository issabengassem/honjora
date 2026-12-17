# Honjora audio verification · 16 December 2026

The 176 tournament selections use 471 MP3 files. Checks covered 399 EveryAyah files, 68 timed MP3Quran surahs and four complete short surahs. The published library contains 1036 tracks from 4,756 candidates. The current audit sampled 1036 distinct library tracks. The 44 earlier library checks are also retained below. There were 1435 distinct URLs and 1552 recorded attempts including retries.

The probe requests a small byte range (HTTP 206 Partial Content), reads bitrate with FFmpeg or ffprobe, estimates file duration from byte length excluding leading ID3 data, and decodes up to 0.1 seconds to PCM with FFmpeg. For timed files the second range starts at an approximate byte offset. HTTP is the last response for the attempt. Silence, variable bitrate, playback to the end and precise alignment are not verified by this check. See the [clip manifest](../README.md#audio-inventory-and-permissions) for complete ranges and nominal clip lengths.

## Failed attempts and replacements

- Attempt 464, Omar Hisham Al-Arabi 103:1–3 (game). fetch failed. Same URL retried successfully at attempt 505. No source replacement.

No unresolved media failures in the tested set. No source was changed based on an untested track. The first persistence test also failed because the test fixture replaced the saved totals. The fixture now preserves the saved record.

## Library by reciter

| Reciter | English | Verified | Candidates | Published surah numbers |
|---|---|---:|---:|---|
| عبد الباسط عبد الصمد | Abdul Basit Abdus Samad | 24 | 114 | 1, 2, 3, 4, 6, 7, 12, 18, 19, 20, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| محمود خليل الحصري | Mahmoud Khalil Al-Husary | 24 | 114 | 1, 2, 3, 6, 7, 12, 18, 19, 20, 36, 55, 56, 67, 73, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| محمد صديق المنشاوي | Muhammad Siddiq Al-Minshawi | 24 | 114 | 1, 2, 6, 7, 12, 18, 19, 20, 36, 39, 55, 56, 67, 68, 75, 89, 93, 94, 97, 103, 109, 110, 112, 113 |
| مصطفى إسماعيل | Mustafa Ismail | 24 | 114 | 1, 2, 3, 6, 7, 12, 18, 19, 20, 27, 36, 55, 56, 66, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113 |
| عبد الرحمن السديس | Abdul Rahman Al-Sudais | 24 | 114 | 1, 2, 3, 6, 7, 12, 18, 19, 20, 36, 55, 56, 59, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| سعود الشريم | Saud Al-Shuraim | 24 | 114 | 1, 2, 6, 7, 12, 18, 19, 20, 36, 50, 55, 56, 59, 67, 75, 89, 93, 94, 97, 103, 109, 110, 112, 113 |
| علي جابر | Ali Jaber | 24 | 114 | 1, 2, 6, 7, 12, 14, 18, 19, 20, 33, 36, 39, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113 |
| محمد أيوب | Muhammad Ayyub | 24 | 114 | 1, 2, 6, 7, 12, 18, 19, 20, 23, 24, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| ماهر المعيقلي | Maher Al-Muaiqly | 24 | 114 | 1, 2, 3, 6, 7, 12, 18, 19, 20, 23, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| ياسر الدوسري | Yasser Al-Dosari | 24 | 114 | 1, 2, 6, 7, 12, 18, 19, 20, 25, 36, 39, 50, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113 |
| مشاري راشد العفاسي | Mishary Rashid Alafasy | 24 | 114 | 1, 2, 3, 6, 7, 12, 18, 19, 20, 36, 55, 56, 67, 87, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| سعد الغامدي | Saad Al-Ghamdi | 24 | 114 | 1, 2, 6, 7, 8, 12, 18, 19, 20, 36, 55, 56, 59, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| خالد الجليل | Khalid Al-Jalil | 24 | 114 | 1, 2, 6, 7, 12, 18, 19, 20, 36, 39, 40, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| ناصر القطامي | Nasser Al-Qatami | 24 | 114 | 1, 2, 6, 7, 12, 18, 19, 20, 21, 36, 55, 56, 67, 75, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| إدريس أبكر | Idris Abkar | 24 | 114 | 1, 2, 3, 6, 7, 12, 14, 18, 19, 20, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| فارس عباد | Fares Abbad | 24 | 114 | 1, 2, 3, 4, 6, 7, 12, 18, 19, 20, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| محمد رفعت | Muhammad Rifaat | 24 | 31 | 1, 10, 11, 12, 17, 18, 19, 20, 48, 54, 55, 56, 69, 72, 73, 75, 76, 77, 78, 79, 81, 82, 83, 89 |
| محمود علي البنا | Mahmoud Ali Al-Banna | 24 | 114 | 1, 2, 3, 4, 6, 7, 12, 18, 19, 20, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| محمد جبريل | Muhammad Jibreel | 24 | 114 | 1, 2, 3, 6, 7, 12, 14, 18, 19, 20, 21, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113 |
| أحمد نعينع | Ahmed Naina | 24 | 114 | 1, 2, 3, 6, 7, 12, 18, 19, 20, 24, 27, 36, 55, 56, 59, 67, 89, 93, 94, 97, 103, 109, 110, 112 |
| علي الحذيفي | Ali Al-Hudhaifi | 24 | 114 | 1, 2, 3, 6, 7, 12, 18, 19, 20, 23, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| بندر بليلة | Bandar Baleela | 24 | 114 | 1, 2, 6, 7, 12, 18, 19, 20, 25, 36, 49, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| عبد الله عواد الجهني | Abdullah Awad Al-Juhany | 24 | 114 | 1, 2, 6, 7, 8, 12, 16, 18, 19, 20, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| صلاح البدير | Salah Al-Budair | 24 | 114 | 1, 2, 3, 6, 7, 12, 18, 19, 20, 36, 39, 50, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113 |
| عادل الكلباني | Adil Al-Kalbani | 24 | 114 | 1, 2, 3, 4, 6, 7, 12, 18, 19, 20, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| إبراهيم الأخضر | Ibrahim Al-Akhdar | 24 | 114 | 1, 2, 3, 6, 7, 12, 18, 19, 20, 36, 49, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| أحمد بن علي العجمي | Ahmed Al-Ajmi | 24 | 114 | 1, 2, 3, 4, 6, 7, 12, 18, 19, 20, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| هزاع البلوشي | Hazza Al-Balushi | 24 | 91 | 1, 6, 8, 12, 13, 14, 15, 18, 19, 20, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| محمد اللحيدان | Muhammad Al-Luhaidan | 24 | 114 | 1, 2, 6, 7, 12, 14, 18, 19, 20, 36, 50, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| أبو بكر الشاطري | Abu Bakr Al-Shatri | 24 | 114 | 1, 2, 3, 4, 6, 7, 12, 18, 19, 20, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| هاني الرفاعي | Hani Al-Rifai | 24 | 114 | 1, 2, 3, 6, 7, 12, 18, 19, 20, 25, 36, 55, 56, 59, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113 |
| توفيق الصائغ | Tawfiq Al-Sayegh | 24 | 114 | 1, 2, 6, 7, 12, 18, 19, 20, 21, 36, 39, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| إسلام صبحي | Islam Sobhi | 24 | 109 | 1, 2, 3, 4, 6, 7, 12, 18, 19, 20, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| رعد الكردي | Raad Al-Kurdi | 24 | 114 | 1, 2, 6, 7, 12, 18, 19, 20, 23, 36, 39, 50, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113 |
| أحمد النفيس | Ahmed Al-Nufais | 24 | 114 | 1, 2, 3, 6, 7, 12, 18, 19, 20, 21, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| منصور السالمي | Mansour Al-Salimi | 24 | 114 | 1, 2, 3, 6, 7, 12, 18, 19, 20, 36, 39, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| خالد القحطاني | Khalid Al-Qahtani | 24 | 114 | 1, 2, 3, 4, 6, 7, 12, 18, 19, 20, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| عبد الله بصفر | Abdullah Basfar | 24 | 114 | 1, 2, 6, 7, 12, 18, 19, 20, 24, 36, 49, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| صلاح بوخاطر | Salah Bukhatir | 24 | 114 | 1, 2, 3, 6, 7, 12, 18, 19, 20, 21, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| عمر هشام العربي | Omar Hisham Al-Arabi | 4 | 4 | 103, 109, 110, 114 |
| سلمان العتيبي | Salman Al-Otaibi | 24 | 75 | 1, 2, 3, 10, 11, 14, 19, 23, 25, 32, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| عبد العزيز الزهراني | Abdulaziz Al-Zahrani | 24 | 114 | 1, 2, 3, 4, 6, 7, 12, 18, 19, 20, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| ياسر القرشي | Yasser Al-Qurashi | 24 | 114 | 1, 2, 3, 6, 7, 12, 18, 19, 20, 36, 55, 56, 59, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |
| وديع اليمني | Wadee Al-Yamani | 24 | 114 | 1, 2, 3, 6, 7, 12, 18, 19, 20, 23, 36, 55, 56, 67, 89, 93, 94, 97, 103, 109, 110, 112, 113, 114 |

## Probe table

| Attempt | Use | Reciter | Surah:ayah or surah | URL | HTTP | Est. file seconds | Window (s) | Result |
|---|---|---|---|---|---|---|---|---|
| 1 | game | Abdul Basit Abdus Samad | 55:1 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/055001.mp3 | 206 | 6.88 | whole file | decoded |
| 2 | game | Abdul Basit Abdus Samad | 55:2 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/055002.mp3 | 206 | 9.52 | whole file | decoded |
| 3 | game | Abdul Basit Abdus Samad | 55:4 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/055004.mp3 | 206 | 7.48 | whole file | decoded |
| 4 | game | Abdul Basit Abdus Samad | 55:5 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/055005.mp3 | 206 | 9.73 | whole file | decoded |
| 5 | game | Abdul Basit Abdus Samad | 55:6 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/055006.mp3 | 206 | 13.85 | whole file | decoded |
| 6 | game | Abdul Basit Abdus Samad | 93:1 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/093001.mp3 | 206 | 6.59 | whole file | decoded |
| 7 | game | Abdul Basit Abdus Samad | 55:3 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/055003.mp3 | 206 | 9.26 | whole file | decoded |
| 8 | game | Abdul Basit Abdus Samad | 93:2 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/093002.mp3 | 206 | 8.05 | whole file | decoded |
| 9 | game | Abdul Basit Abdus Samad | 93:3 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/093003.mp3 | 206 | 11.97 | whole file | decoded |
| 10 | game | Abdul Basit Abdus Samad | 93:5 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/093005.mp3 | 206 | 13.15 | whole file | decoded |
| 11 | game | Abdul Basit Abdus Samad | 89:27 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/089027.mp3 | 206 | 16.75 | whole file | decoded |
| 12 | game | Abdul Basit Abdus Samad | 93:4 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/093004.mp3 | 206 | 13.77 | whole file | decoded |
| 13 | game | Abdul Basit Abdus Samad | 89:30 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/089030.mp3 | 206 | 7.11 | whole file | decoded |
| 14 | game | Abdul Basit Abdus Samad | 89:28 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/089028.mp3 | 206 | 15.84 | whole file | decoded |
| 15 | game | Abdul Basit Abdus Samad | 112:2 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/112002.mp3 | 206 | 5.47 | whole file | decoded |
| 16 | game | Abdul Basit Abdus Samad | 112:1 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/112001.mp3 | 206 | 7.66 | whole file | decoded |
| 17 | game | Abdul Basit Abdus Samad | 112:4 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/112004.mp3 | 206 | 8.89 | whole file | decoded |
| 18 | game | Abdul Basit Abdus Samad | 112:3 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/112003.mp3 | 206 | 7.17 | whole file | decoded |
| 19 | game | Abdul Basit Abdus Samad | 89:29 | https://everyayah.com/data/Abdul_Basit_Mujawwad_128kbps/089029.mp3 | 206 | 8.26 | whole file | decoded |
| 20 | game | Mahmoud Khalil Al-Husary | 18:1 | https://everyayah.com/data/Husary_128kbps_Mujawwad/018001.mp3 | 206 | 22.15 | whole file | decoded |
| 21 | game | Mahmoud Khalil Al-Husary | 18:2 | https://everyayah.com/data/Husary_128kbps_Mujawwad/018002.mp3 | 206 | 35.45 | whole file | decoded |
| 22 | game | Mahmoud Khalil Al-Husary | 73:3 | https://everyayah.com/data/Husary_128kbps_Mujawwad/073003.mp3 | 206 | 9.98 | whole file | decoded |
| 23 | game | Mahmoud Khalil Al-Husary | 73:1 | https://everyayah.com/data/Husary_128kbps_Mujawwad/073001.mp3 | 206 | 9.72 | whole file | decoded |
| 24 | game | Mahmoud Khalil Al-Husary | 73:4 | https://everyayah.com/data/Husary_128kbps_Mujawwad/073004.mp3 | 206 | 14.05 | whole file | decoded |
| 25 | game | Mahmoud Khalil Al-Husary | 73:2 | https://everyayah.com/data/Husary_128kbps_Mujawwad/073002.mp3 | 206 | 9.69 | whole file | decoded |
| 26 | game | Mahmoud Khalil Al-Husary | 73:5 | https://everyayah.com/data/Husary_128kbps_Mujawwad/073005.mp3 | 206 | 15.52 | whole file | decoded |
| 27 | game | Mahmoud Khalil Al-Husary | 2:201 | https://everyayah.com/data/Husary_128kbps_Mujawwad/002201.mp3 | 206 | 40.07 | whole file | decoded |
| 28 | game | Mahmoud Khalil Al-Husary | 94:1 | https://everyayah.com/data/Husary_128kbps_Mujawwad/094001.mp3 | 206 | 9.72 | whole file | decoded |
| 29 | game | Mahmoud Khalil Al-Husary | 94:3 | https://everyayah.com/data/Husary_128kbps_Mujawwad/094003.mp3 | 206 | 8.18 | whole file | decoded |
| 30 | game | Mahmoud Khalil Al-Husary | 94:2 | https://everyayah.com/data/Husary_128kbps_Mujawwad/094002.mp3 | 206 | 9.77 | whole file | decoded |
| 31 | game | Mahmoud Khalil Al-Husary | 94:4 | https://everyayah.com/data/Husary_128kbps_Mujawwad/094004.mp3 | 206 | 8.15 | whole file | decoded |
| 32 | game | Mahmoud Khalil Al-Husary | 94:6 | https://everyayah.com/data/Husary_128kbps_Mujawwad/094006.mp3 | 206 | 8.59 | whole file | decoded |
| 33 | game | Mahmoud Khalil Al-Husary | 94:5 | https://everyayah.com/data/Husary_128kbps_Mujawwad/094005.mp3 | 206 | 8.99 | whole file | decoded |
| 34 | game | Muhammad Siddiq Al-Minshawi | 68:2 | https://everyayah.com/data/Minshawy_Mujawwad_192kbps/068002.mp3 | 206 | 14.99 | whole file | decoded |
| 35 | game | Muhammad Siddiq Al-Minshawi | 68:3 | https://everyayah.com/data/Minshawy_Mujawwad_192kbps/068003.mp3 | 206 | 14.11 | whole file | decoded |
| 36 | game | Muhammad Siddiq Al-Minshawi | 12:86 | https://everyayah.com/data/Minshawy_Mujawwad_192kbps/012086.mp3 | 206 | 26.98 | whole file | decoded |
| 37 | game | Muhammad Siddiq Al-Minshawi | 39:53 | https://everyayah.com/data/Minshawy_Mujawwad_192kbps/039053.mp3 | 206 | 42.53 | whole file | decoded |
| 38 | game | Muhammad Siddiq Al-Minshawi | 68:1 | https://everyayah.com/data/Minshawy_Mujawwad_192kbps/068001.mp3 | 206 | 15.7 | whole file | decoded |
| 39 | game | Muhammad Siddiq Al-Minshawi | 75:22 | https://everyayah.com/data/Minshawy_Mujawwad_192kbps/075022.mp3 | 206 | 7.31 | whole file | decoded |
| 40 | game | Muhammad Siddiq Al-Minshawi | 75:24 | https://everyayah.com/data/Minshawy_Mujawwad_192kbps/075024.mp3 | 206 | 7.37 | whole file | decoded |
| 41 | game | Muhammad Siddiq Al-Minshawi | 75:23 | https://everyayah.com/data/Minshawy_Mujawwad_192kbps/075023.mp3 | 206 | 5.96 | whole file | decoded |
| 42 | game | Muhammad Siddiq Al-Minshawi | 75:25 | https://everyayah.com/data/Minshawy_Mujawwad_192kbps/075025.mp3 | 206 | 8.12 | whole file | decoded |
| 43 | game | Mustafa Ismail | 66:8 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/066.mp3 | 206 | 309.06 | 163.67–217.43 | decoded |
| 44 | game | Mustafa Ismail | 3:26 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/003.mp3 | 206 | 3868.69 | 524.905–556.694 | decoded |
| 45 | game | Mustafa Ismail | 12:4–5 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/012.mp3 | 206 | 2668.29 | 51.689–92.785 | decoded |
| 46 | game | Mustafa Ismail | 27:62 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/027.mp3 | 206 | 1585.07 | 1076.78–1100.758 | decoded |
| 47 | game | Abdul Rahman Al-Sudais | 89:26 | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/089026.mp3 | 206 | 3.79 | whole file | decoded |
| 48 | game | Abdul Rahman Al-Sudais | 89:27 | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/089027.mp3 | 206 | 4.62 | whole file | decoded |
| 49 | game | Abdul Rahman Al-Sudais | 89:29 | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/089029.mp3 | 206 | 2.9 | whole file | decoded |
| 50 | game | Abdul Rahman Al-Sudais | 2:286 | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/002286.mp3 | 206 | 43.15 | whole file | decoded |
| 51 | game | Abdul Rahman Al-Sudais | 89:30 | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/089030.mp3 | 206 | 3.97 | whole file | decoded |
| 52 | game | Abdul Rahman Al-Sudais | 59:22 | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/059022.mp3 | 206 | 9.72 | whole file | decoded |
| 53 | game | Abdul Rahman Al-Sudais | 89:28 | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/089028.mp3 | 206 | 5.43 | whole file | decoded |
| 54 | game | Abdul Rahman Al-Sudais | 59:23 | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/059023.mp3 | 206 | 21.11 | whole file | decoded |
| 55 | game | Abdul Rahman Al-Sudais | 36:77 | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/036077.mp3 | 206 | 9.43 | whole file | decoded |
| 56 | game | Abdul Rahman Al-Sudais | 36:78 | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/036078.mp3 | 206 | 7.65 | whole file | decoded |
| 57 | game | Abdul Rahman Al-Sudais | 36:80 | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/036080.mp3 | 206 | 10.34 | whole file | decoded |
| 58 | game | Abdul Rahman Al-Sudais | 59:21 | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/059021.mp3 | 206 | 18.96 | whole file | decoded |
| 59 | game | Abdul Rahman Al-Sudais | 36:81 | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/036081.mp3 | 206 | 12.9 | whole file | decoded |
| 60 | game | Abdul Rahman Al-Sudais | 36:79 | https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps/036079.mp3 | 206 | 9.56 | whole file | decoded |
| 61 | game | Saud Al-Shuraim | 59:21 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/059021.mp3 | 206 | 14.19 | whole file | decoded |
| 62 | game | Saud Al-Shuraim | 59:22 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/059022.mp3 | 206 | 7.74 | whole file | decoded |
| 63 | game | Saud Al-Shuraim | 59:23 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/059023.mp3 | 206 | 13.67 | whole file | decoded |
| 64 | game | Saud Al-Shuraim | 59:24 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/059024.mp3 | 206 | 13.8 | whole file | decoded |
| 65 | game | Saud Al-Shuraim | 18:108 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/018108.mp3 | 206 | 4.45 | whole file | decoded |
| 66 | game | Saud Al-Shuraim | 18:110 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/018110.mp3 | 206 | 23.6 | whole file | decoded |
| 67 | game | Saud Al-Shuraim | 18:109 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/018109.mp3 | 206 | 12.52 | whole file | decoded |
| 68 | game | Saud Al-Shuraim | 50:16 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/050016.mp3 | 206 | 9.91 | whole file | decoded |
| 69 | game | Saud Al-Shuraim | 18:107 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/018107.mp3 | 206 | 7.84 | whole file | decoded |
| 70 | game | Saud Al-Shuraim | 50:17 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/050017.mp3 | 206 | 5.99 | whole file | decoded |
| 71 | game | Saud Al-Shuraim | 50:18 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/050018.mp3 | 206 | 5.55 | whole file | decoded |
| 72 | game | Saud Al-Shuraim | 50:19 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/050019.mp3 | 206 | 7.32 | whole file | decoded |
| 73 | game | Saud Al-Shuraim | 50:20 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/050020.mp3 | 206 | 4.37 | whole file | decoded |
| 74 | game | Saud Al-Shuraim | 50:21 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/050021.mp3 | 206 | 7.27 | whole file | decoded |
| 75 | game | Saud Al-Shuraim | 75:1 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/075001.mp3 | 206 | 2.67 | whole file | decoded |
| 76 | game | Saud Al-Shuraim | 75:2 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/075002.mp3 | 206 | 3.22 | whole file | decoded |
| 77 | game | Saud Al-Shuraim | 75:4 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/075004.mp3 | 206 | 4.19 | whole file | decoded |
| 78 | game | Saud Al-Shuraim | 75:6 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/075006.mp3 | 206 | 2.88 | whole file | decoded |
| 79 | game | Saud Al-Shuraim | 75:3 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/075003.mp3 | 206 | 4.34 | whole file | decoded |
| 80 | game | Saud Al-Shuraim | 75:5 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/075005.mp3 | 206 | 3.9 | whole file | decoded |
| 81 | game | Saud Al-Shuraim | 75:9 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/075009.mp3 | 206 | 2.39 | whole file | decoded |
| 82 | game | Saud Al-Shuraim | 75:7 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/075007.mp3 | 206 | 2.05 | whole file | decoded |
| 83 | game | Saud Al-Shuraim | 75:8 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/075008.mp3 | 206 | 1.63 | whole file | decoded |
| 84 | game | Saud Al-Shuraim | 75:10 | https://everyayah.com/data/Saood_ash-Shuraym_128kbps/075010.mp3 | 206 | 4.32 | whole file | decoded |
| 85 | game | Ali Jaber | 6:162 | https://everyayah.com/data/Ali_Jaber_64kbps/006162.mp3 | 206 | 11.55 | whole file | decoded |
| 86 | game | Ali Jaber | 14:40 | https://everyayah.com/data/Ali_Jaber_64kbps/014040.mp3 | 206 | 11.94 | whole file | decoded |
| 87 | game | Ali Jaber | 6:163 | https://everyayah.com/data/Ali_Jaber_64kbps/006163.mp3 | 206 | 9.2 | whole file | decoded |
| 88 | game | Ali Jaber | 14:41 | https://everyayah.com/data/Ali_Jaber_64kbps/014041.mp3 | 206 | 9.46 | whole file | decoded |
| 89 | game | Ali Jaber | 39:53 | https://everyayah.com/data/Ali_Jaber_64kbps/039053.mp3 | 206 | 24.35 | whole file | decoded |
| 90 | game | Ali Jaber | 39:54 | https://everyayah.com/data/Ali_Jaber_64kbps/039054.mp3 | 206 | 13.64 | whole file | decoded |
| 91 | game | Ali Jaber | 33:35 | https://everyayah.com/data/Ali_Jaber_64kbps/033035.mp3 | 206 | 47.46 | whole file | decoded |
| 92 | game | Ali Jaber | 39:55 | https://everyayah.com/data/Ali_Jaber_64kbps/039055.mp3 | 206 | 17.03 | whole file | decoded |
| 93 | game | Muhammad Ayyub | 2:285 | https://everyayah.com/data/Muhammad_Ayyoub_128kbps/002285.mp3 | 206 | 36.68 | whole file | decoded |
| 94 | game | Muhammad Ayyub | 18:109 | https://everyayah.com/data/Muhammad_Ayyoub_128kbps/018109.mp3 | 206 | 15.37 | whole file | decoded |
| 95 | game | Muhammad Ayyub | 24:37 | https://everyayah.com/data/Muhammad_Ayyoub_128kbps/024037.mp3 | 206 | 30.96 | whole file | decoded |
| 96 | game | Muhammad Ayyub | 23:115 | https://everyayah.com/data/Muhammad_Ayyoub_128kbps/023115.mp3 | 206 | 14.58 | whole file | decoded |
| 97 | game | Muhammad Ayyub | 18:110 | https://everyayah.com/data/Muhammad_Ayyoub_128kbps/018110.mp3 | 206 | 35.3 | whole file | decoded |
| 98 | game | Muhammad Ayyub | 23:116 | https://everyayah.com/data/Muhammad_Ayyoub_128kbps/023116.mp3 | 206 | 13.88 | whole file | decoded |
| 99 | game | Maher Al-Muaiqly | 23:115 | https://everyayah.com/data/MaherAlMuaiqly128kbps/023115.mp3 | 206 | 8.02 | whole file | decoded |
| 100 | game | Muhammad Ayyub | 23:117 | https://everyayah.com/data/Muhammad_Ayyoub_128kbps/023117.mp3 | 206 | 21.9 | whole file | decoded |
| 101 | game | Muhammad Ayyub | 23:118 | https://everyayah.com/data/Muhammad_Ayyoub_128kbps/023118.mp3 | 206 | 9.62 | whole file | decoded |
| 102 | game | Maher Al-Muaiqly | 23:116 | https://everyayah.com/data/MaherAlMuaiqly128kbps/023116.mp3 | 206 | 11.47 | whole file | decoded |
| 103 | game | Maher Al-Muaiqly | 23:117 | https://everyayah.com/data/MaherAlMuaiqly128kbps/023117.mp3 | 206 | 13.11 | whole file | decoded |
| 104 | game | Maher Al-Muaiqly | 23:118 | https://everyayah.com/data/MaherAlMuaiqly128kbps/023118.mp3 | 206 | 7.29 | whole file | decoded |
| 105 | game | Maher Al-Muaiqly | 55:2 | https://everyayah.com/data/MaherAlMuaiqly128kbps/055002.mp3 | 206 | 1.49 | whole file | decoded |
| 106 | game | Maher Al-Muaiqly | 55:1 | https://everyayah.com/data/MaherAlMuaiqly128kbps/055001.mp3 | 206 | 2.85 | whole file | decoded |
| 107 | game | Maher Al-Muaiqly | 55:4 | https://everyayah.com/data/MaherAlMuaiqly128kbps/055004.mp3 | 206 | 2.27 | whole file | decoded |
| 108 | game | Maher Al-Muaiqly | 55:3 | https://everyayah.com/data/MaherAlMuaiqly128kbps/055003.mp3 | 206 | 1.96 | whole file | decoded |
| 109 | game | Maher Al-Muaiqly | 55:5 | https://everyayah.com/data/MaherAlMuaiqly128kbps/055005.mp3 | 206 | 3.63 | whole file | decoded |
| 110 | game | Maher Al-Muaiqly | 55:6 | https://everyayah.com/data/MaherAlMuaiqly128kbps/055006.mp3 | 206 | 3.47 | whole file | decoded |
| 111 | game | Maher Al-Muaiqly | 55:7 | https://everyayah.com/data/MaherAlMuaiqly128kbps/055007.mp3 | 206 | 5.33 | whole file | decoded |
| 112 | game | Maher Al-Muaiqly | 55:10 | https://everyayah.com/data/MaherAlMuaiqly128kbps/055010.mp3 | 206 | 3.6 | whole file | decoded |
| 113 | game | Maher Al-Muaiqly | 67:1 | https://everyayah.com/data/MaherAlMuaiqly128kbps/067001.mp3 | 206 | 6.03 | whole file | decoded |
| 114 | game | Maher Al-Muaiqly | 55:9 | https://everyayah.com/data/MaherAlMuaiqly128kbps/055009.mp3 | 206 | 5.02 | whole file | decoded |
| 115 | game | Maher Al-Muaiqly | 55:8 | https://everyayah.com/data/MaherAlMuaiqly128kbps/055008.mp3 | 206 | 2.48 | whole file | decoded |
| 116 | game | Maher Al-Muaiqly | 67:2 | https://everyayah.com/data/MaherAlMuaiqly128kbps/067002.mp3 | 206 | 8.49 | whole file | decoded |
| 117 | game | Maher Al-Muaiqly | 67:3 | https://everyayah.com/data/MaherAlMuaiqly128kbps/067003.mp3 | 206 | 11.65 | whole file | decoded |
| 118 | game | Maher Al-Muaiqly | 67:4 | https://everyayah.com/data/MaherAlMuaiqly128kbps/067004.mp3 | 206 | 7.58 | whole file | decoded |
| 119 | game | Maher Al-Muaiqly | 36:58 | https://everyayah.com/data/MaherAlMuaiqly128kbps/036058.mp3 | 206 | 3.97 | whole file | decoded |
| 120 | game | Maher Al-Muaiqly | 36:59 | https://everyayah.com/data/MaherAlMuaiqly128kbps/036059.mp3 | 206 | 3.45 | whole file | decoded |
| 121 | game | Maher Al-Muaiqly | 36:60 | https://everyayah.com/data/MaherAlMuaiqly128kbps/036060.mp3 | 206 | 10.66 | whole file | decoded |
| 122 | game | Maher Al-Muaiqly | 36:61 | https://everyayah.com/data/MaherAlMuaiqly128kbps/036061.mp3 | 206 | 3.92 | whole file | decoded |
| 123 | game | Yasser Al-Dosari | 25:63 | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/025063.mp3 | 206 | 11.56 | whole file | decoded |
| 124 | game | Yasser Al-Dosari | 25:65 | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/025065.mp3 | 206 | 12.42 | whole file | decoded |
| 125 | game | Yasser Al-Dosari | 25:64 | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/025064.mp3 | 206 | 6.56 | whole file | decoded |
| 126 | game | Yasser Al-Dosari | 25:66 | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/025066.mp3 | 206 | 7.61 | whole file | decoded |
| 127 | game | Yasser Al-Dosari | 89:28 | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/089028.mp3 | 206 | 7.69 | whole file | decoded |
| 128 | game | Yasser Al-Dosari | 89:27 | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/089027.mp3 | 206 | 7.64 | whole file | decoded |
| 129 | game | Maher Al-Muaiqly | 36:62 | https://everyayah.com/data/MaherAlMuaiqly128kbps/036062.mp3 | 206 | 6.74 | whole file | decoded |
| 130 | game | Yasser Al-Dosari | 89:29 | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/089029.mp3 | 206 | 2.91 | whole file | decoded |
| 131 | game | Yasser Al-Dosari | 89:30 | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/089030.mp3 | 206 | 4.19 | whole file | decoded |
| 132 | game | Yasser Al-Dosari | 39:53 | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/039053.mp3 | 206 | 29.13 | whole file | decoded |
| 133 | game | Yasser Al-Dosari | 50:20 | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/050020.mp3 | 206 | 6.96 | whole file | decoded |
| 134 | game | Yasser Al-Dosari | 50:19 | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/050019.mp3 | 206 | 15.47 | whole file | decoded |
| 135 | game | Yasser Al-Dosari | 50:21 | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/050021.mp3 | 206 | 12.65 | whole file | decoded |
| 136 | game | Yasser Al-Dosari | 50:22 | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/050022.mp3 | 206 | 22.89 | whole file | decoded |
| 137 | game | Yasser Al-Dosari | 39:54 | https://everyayah.com/data/Yasser_Ad-Dussary_128kbps/039054.mp3 | 206 | 22.84 | whole file | decoded |
| 138 | game | Mishary Rashid Alafasy | 2:255 | https://everyayah.com/data/Alafasy_128kbps/002255.mp3 | 206 | 51.99 | whole file | decoded |
| 139 | game | Mishary Rashid Alafasy | 1:2 | https://everyayah.com/data/Alafasy_128kbps/001002.mp3 | 206 | 5.62 | whole file | decoded |
| 140 | game | Mishary Rashid Alafasy | 1:3 | https://everyayah.com/data/Alafasy_128kbps/001003.mp3 | 206 | 4.66 | whole file | decoded |
| 141 | game | Mishary Rashid Alafasy | 1:4 | https://everyayah.com/data/Alafasy_128kbps/001004.mp3 | 206 | 4.68 | whole file | decoded |
| 142 | game | Mishary Rashid Alafasy | 1:1 | https://everyayah.com/data/Alafasy_128kbps/001001.mp3 | 206 | 6.12 | whole file | decoded |
| 143 | game | Mishary Rashid Alafasy | 1:6 | https://everyayah.com/data/Alafasy_128kbps/001006.mp3 | 206 | 5.62 | whole file | decoded |
| 144 | game | Mishary Rashid Alafasy | 1:5 | https://everyayah.com/data/Alafasy_128kbps/001005.mp3 | 206 | 6.75 | whole file | decoded |
| 145 | game | Mishary Rashid Alafasy | 19:1 | https://everyayah.com/data/Alafasy_128kbps/019001.mp3 | 206 | 13.77 | whole file | decoded |
| 146 | game | Mishary Rashid Alafasy | 1:7 | https://everyayah.com/data/Alafasy_128kbps/001007.mp3 | 206 | 13.28 | whole file | decoded |
| 147 | game | Mishary Rashid Alafasy | 19:2 | https://everyayah.com/data/Alafasy_128kbps/019002.mp3 | 206 | 5.83 | whole file | decoded |
| 148 | game | Mishary Rashid Alafasy | 19:3 | https://everyayah.com/data/Alafasy_128kbps/019003.mp3 | 206 | 7.09 | whole file | decoded |
| 149 | game | Mishary Rashid Alafasy | 19:4 | https://everyayah.com/data/Alafasy_128kbps/019004.mp3 | 206 | 16.75 | whole file | decoded |
| 150 | game | Mishary Rashid Alafasy | 87:1 | https://everyayah.com/data/Alafasy_128kbps/087001.mp3 | 206 | 4.08 | whole file | decoded |
| 151 | game | Mishary Rashid Alafasy | 87:2 | https://everyayah.com/data/Alafasy_128kbps/087002.mp3 | 206 | 3.53 | whole file | decoded |
| 152 | game | Mishary Rashid Alafasy | 87:3 | https://everyayah.com/data/Alafasy_128kbps/087003.mp3 | 206 | 3.53 | whole file | decoded |
| 153 | game | Mishary Rashid Alafasy | 87:5 | https://everyayah.com/data/Alafasy_128kbps/087005.mp3 | 206 | 5.34 | whole file | decoded |
| 154 | game | Mishary Rashid Alafasy | 87:6 | https://everyayah.com/data/Alafasy_128kbps/087006.mp3 | 206 | 4.29 | whole file | decoded |
| 155 | game | Mishary Rashid Alafasy | 87:4 | https://everyayah.com/data/Alafasy_128kbps/087004.mp3 | 206 | 5.15 | whole file | decoded |
| 156 | game | Mishary Rashid Alafasy | 87:7 | https://everyayah.com/data/Alafasy_128kbps/087007.mp3 | 206 | 12.29 | whole file | decoded |
| 157 | game | Mishary Rashid Alafasy | 87:8 | https://everyayah.com/data/Alafasy_128kbps/087008.mp3 | 206 | 3.38 | whole file | decoded |
| 158 | game | Saad Al-Ghamdi | 67:1 | https://everyayah.com/data/Ghamadi_40kbps/067001.mp3 | 206 | 8.96 | whole file | decoded |
| 159 | game | Mishary Rashid Alafasy | 87:9 | https://everyayah.com/data/Alafasy_128kbps/087009.mp3 | 206 | 4.89 | whole file | decoded |
| 160 | game | Saad Al-Ghamdi | 67:2 | https://everyayah.com/data/Ghamadi_40kbps/067002.mp3 | 206 | 12.07 | whole file | decoded |
| 161 | game | Saad Al-Ghamdi | 67:3 | https://everyayah.com/data/Ghamadi_40kbps/067003.mp3 | 206 | 16.48 | whole file | decoded |
| 162 | game | Saad Al-Ghamdi | 67:4 | https://everyayah.com/data/Ghamadi_40kbps/067004.mp3 | 206 | 10.29 | whole file | decoded |
| 163 | game | Saad Al-Ghamdi | 12:86 | https://everyayah.com/data/Ghamadi_40kbps/012086.mp3 | 206 | 13.84 | whole file | decoded |
| 164 | game | Saad Al-Ghamdi | 12:87 | https://everyayah.com/data/Ghamadi_40kbps/012087.mp3 | 206 | 16.54 | whole file | decoded |
| 165 | game | Saad Al-Ghamdi | 59:22 | https://everyayah.com/data/Ghamadi_40kbps/059022.mp3 | 206 | 12.36 | whole file | decoded |
| 166 | game | Saad Al-Ghamdi | 59:24 | https://everyayah.com/data/Ghamadi_40kbps/059024.mp3 | 206 | 15.64 | whole file | decoded |
| 167 | game | Saad Al-Ghamdi | 8:2 | https://everyayah.com/data/Ghamadi_40kbps/008002.mp3 | 206 | 17.32 | whole file | decoded |
| 168 | game | Saad Al-Ghamdi | 59:23 | https://everyayah.com/data/Ghamadi_40kbps/059023.mp3 | 206 | 23.82 | whole file | decoded |
| 169 | game | Saad Al-Ghamdi | 8:4 | https://everyayah.com/data/Ghamadi_40kbps/008004.mp3 | 206 | 13.71 | whole file | decoded |
| 170 | game | Saad Al-Ghamdi | 8:3 | https://everyayah.com/data/Ghamadi_40kbps/008003.mp3 | 206 | 8.52 | whole file | decoded |
| 171 | game | Khalid Al-Jalil | 39:53 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/039.mp3 | 206 | 1385.67 | 906.56–930.54 | decoded |
| 172 | game | Nasser Al-Qatami | 75:22 | https://everyayah.com/data/Nasser_Alqatami_128kbps/075022.mp3 | 206 | 4.63 | whole file | decoded |
| 173 | game | Khalid Al-Jalil | 40:26–27 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/040.mp3 | 206 | 1254.74 | 361.26–388.12 | decoded |
| 174 | game | Khalid Al-Jalil | 89:26–30 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/089.mp3 | 206 | 174.24 | 142.84–166.82 | decoded |
| 175 | game | Nasser Al-Qatami | 75:24 | https://everyayah.com/data/Nasser_Alqatami_128kbps/075024.mp3 | 206 | 5.29 | whole file | decoded |
| 176 | game | Nasser Al-Qatami | 75:23 | https://everyayah.com/data/Nasser_Alqatami_128kbps/075023.mp3 | 206 | 3.09 | whole file | decoded |
| 177 | game | Nasser Al-Qatami | 75:25 | https://everyayah.com/data/Nasser_Alqatami_128kbps/075025.mp3 | 206 | 5.44 | whole file | decoded |
| 178 | game | Nasser Al-Qatami | 75:27 | https://everyayah.com/data/Nasser_Alqatami_128kbps/075027.mp3 | 206 | 4.66 | whole file | decoded |
| 179 | game | Nasser Al-Qatami | 2:286 | https://everyayah.com/data/Nasser_Alqatami_128kbps/002286.mp3 | 206 | 53.72 | whole file | decoded |
| 180 | game | Nasser Al-Qatami | 75:26 | https://everyayah.com/data/Nasser_Alqatami_128kbps/075026.mp3 | 206 | 9.91 | whole file | decoded |
| 181 | game | Nasser Al-Qatami | 20:26 | https://everyayah.com/data/Nasser_Alqatami_128kbps/020026.mp3 | 206 | 2.57 | whole file | decoded |
| 182 | game | Nasser Al-Qatami | 20:25 | https://everyayah.com/data/Nasser_Alqatami_128kbps/020025.mp3 | 206 | 3.09 | whole file | decoded |
| 183 | game | Khalid Al-Jalil | 12:84–85 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/012.mp3 | 206 | 2040.5 | 1474.4–1517.68 | decoded |
| 184 | game | Nasser Al-Qatami | 20:27 | https://everyayah.com/data/Nasser_Alqatami_128kbps/020027.mp3 | 206 | 3.77 | whole file | decoded |
| 185 | game | Nasser Al-Qatami | 20:28 | https://everyayah.com/data/Nasser_Alqatami_128kbps/020028.mp3 | 206 | 2.23 | whole file | decoded |
| 186 | game | Nasser Al-Qatami | 20:29 | https://everyayah.com/data/Nasser_Alqatami_128kbps/020029.mp3 | 206 | 3.98 | whole file | decoded |
| 187 | game | Nasser Al-Qatami | 20:33 | https://everyayah.com/data/Nasser_Alqatami_128kbps/020033.mp3 | 206 | 2.96 | whole file | decoded |
| 188 | game | Nasser Al-Qatami | 20:30 | https://everyayah.com/data/Nasser_Alqatami_128kbps/020030.mp3 | 206 | 2.05 | whole file | decoded |
| 189 | game | Nasser Al-Qatami | 20:31 | https://everyayah.com/data/Nasser_Alqatami_128kbps/020031.mp3 | 206 | 2.49 | whole file | decoded |
| 190 | game | Nasser Al-Qatami | 20:35 | https://everyayah.com/data/Nasser_Alqatami_128kbps/020035.mp3 | 206 | 4.11 | whole file | decoded |
| 191 | game | Nasser Al-Qatami | 21:87 | https://everyayah.com/data/Nasser_Alqatami_128kbps/021087.mp3 | 206 | 42.02 | whole file | decoded |
| 192 | game | Nasser Al-Qatami | 20:34 | https://everyayah.com/data/Nasser_Alqatami_128kbps/020034.mp3 | 206 | 2.75 | whole file | decoded |
| 193 | game | Nasser Al-Qatami | 21:88 | https://everyayah.com/data/Nasser_Alqatami_128kbps/021088.mp3 | 206 | 17.77 | whole file | decoded |
| 194 | game | Nasser Al-Qatami | 20:32 | https://everyayah.com/data/Nasser_Alqatami_128kbps/020032.mp3 | 206 | 2.41 | whole file | decoded |
| 195 | game | Idris Abkar | 20:25–32 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/020.mp3 | 206 | 1815.14 | 213.38–248.18 | decoded |
| 196 | game | Fares Abbad | 56:1 | https://everyayah.com/data/Fares_Abbad_64kbps/056001.mp3 | 206 | 2.71 | whole file | decoded |
| 197 | game | Idris Abkar | 19:1–5 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/019.mp3 | 206 | 1344.91 | 10.36–62.78 | decoded |
| 198 | game | Idris Abkar | 12:86–87 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/012.mp3 | 206 | 1941.94 | 1491.38–1527.7 | decoded |
| 199 | game | Fares Abbad | 56:2 | https://everyayah.com/data/Fares_Abbad_64kbps/056002.mp3 | 206 | 3.49 | whole file | decoded |
| 200 | game | Idris Abkar | 14:40–41 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/014.mp3 | 206 | 1227.83 | 996.74–1019.46 | decoded |
| 201 | game | Fares Abbad | 56:3 | https://everyayah.com/data/Fares_Abbad_64kbps/056003.mp3 | 206 | 2.71 | whole file | decoded |
| 202 | game | Fares Abbad | 56:4 | https://everyayah.com/data/Fares_Abbad_64kbps/056004.mp3 | 206 | 3.15 | whole file | decoded |
| 203 | game | Fares Abbad | 56:6 | https://everyayah.com/data/Fares_Abbad_64kbps/056006.mp3 | 206 | 5.24 | whole file | decoded |
| 204 | game | Fares Abbad | 56:5 | https://everyayah.com/data/Fares_Abbad_64kbps/056005.mp3 | 206 | 3.2 | whole file | decoded |
| 205 | game | Fares Abbad | 56:7 | https://everyayah.com/data/Fares_Abbad_64kbps/056007.mp3 | 206 | 4.54 | whole file | decoded |
| 206 | game | Fares Abbad | 56:8 | https://everyayah.com/data/Fares_Abbad_64kbps/056008.mp3 | 206 | 5.45 | whole file | decoded |
| 207 | game | Fares Abbad | 56:9 | https://everyayah.com/data/Fares_Abbad_64kbps/056009.mp3 | 206 | 5.92 | whole file | decoded |
| 208 | game | Fares Abbad | 56:10 | https://everyayah.com/data/Fares_Abbad_64kbps/056010.mp3 | 206 | 2.84 | whole file | decoded |
| 209 | game | Fares Abbad | 36:53 | https://everyayah.com/data/Fares_Abbad_64kbps/036053.mp3 | 206 | 9.86 | whole file | decoded |
| 210 | game | Fares Abbad | 36:54 | https://everyayah.com/data/Fares_Abbad_64kbps/036054.mp3 | 206 | 11.2 | whole file | decoded |
| 211 | game | Fares Abbad | 36:52 | https://everyayah.com/data/Fares_Abbad_64kbps/036052.mp3 | 206 | 12.69 | whole file | decoded |
| 212 | game | Fares Abbad | 36:55 | https://everyayah.com/data/Fares_Abbad_64kbps/036055.mp3 | 206 | 7.75 | whole file | decoded |
| 213 | game | Fares Abbad | 36:51 | https://everyayah.com/data/Fares_Abbad_64kbps/036051.mp3 | 206 | 8.79 | whole file | decoded |
| 214 | game | Fares Abbad | 55:21 | https://everyayah.com/data/Fares_Abbad_64kbps/055021.mp3 | 206 | 6.21 | whole file | decoded |
| 215 | game | Fares Abbad | 55:22 | https://everyayah.com/data/Fares_Abbad_64kbps/055022.mp3 | 206 | 4.46 | whole file | decoded |
| 216 | game | Fares Abbad | 55:20 | https://everyayah.com/data/Fares_Abbad_64kbps/055020.mp3 | 206 | 4.77 | whole file | decoded |
| 217 | game | Fares Abbad | 55:19 | https://everyayah.com/data/Fares_Abbad_64kbps/055019.mp3 | 206 | 4.56 | whole file | decoded |
| 218 | game | Fares Abbad | 55:23 | https://everyayah.com/data/Fares_Abbad_64kbps/055023.mp3 | 206 | 5.21 | whole file | decoded |
| 219 | game | Fares Abbad | 55:24 | https://everyayah.com/data/Fares_Abbad_64kbps/055024.mp3 | 206 | 6.49 | whole file | decoded |
| 220 | game | Fares Abbad | 55:25 | https://everyayah.com/data/Fares_Abbad_64kbps/055025.mp3 | 206 | 5.58 | whole file | decoded |
| 221 | game | Fares Abbad | 67:1 | https://everyayah.com/data/Fares_Abbad_64kbps/067001.mp3 | 206 | 7.64 | whole file | decoded |
| 222 | game | Fares Abbad | 67:2 | https://everyayah.com/data/Fares_Abbad_64kbps/067002.mp3 | 206 | 10.36 | whole file | decoded |
| 223 | game | Muhammad Rifaat | 1:1–3 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/001.mp3 | 206 | 219.38 | 0–35.508 | decoded |
| 224 | game | Fares Abbad | 67:3 | https://everyayah.com/data/Fares_Abbad_64kbps/067003.mp3 | 206 | 16.29 | whole file | decoded |
| 225 | game | Mahmoud Ali Al-Banna | 2:255 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/002255.mp3 | 206 | 55.59 | whole file | decoded |
| 226 | game | Muhammad Rifaat | 55:1–5 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/055.mp3 | 206 | 1745.72 | 13.225–43.92 | decoded |
| 227 | game | Muhammad Rifaat | 89:27–30 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/089.mp3 | 206 | 726.36 | 680.585–725.334 | decoded |
| 228 | game | Muhammad Rifaat | 75:1–3 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/075.mp3 | 206 | 814.48 | 13.57–49.665 | decoded |
| 229 | game | Mahmoud Ali Al-Banna | 3:191 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/003191.mp3 | 206 | 29.81 | whole file | decoded |
| 230 | game | Mahmoud Ali Al-Banna | 3:190 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/003190.mp3 | 206 | 12.73 | whole file | decoded |
| 231 | game | Mahmoud Ali Al-Banna | 93:2 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/093002.mp3 | 206 | 3.45 | whole file | decoded |
| 232 | game | Mahmoud Ali Al-Banna | 93:1 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/093001.mp3 | 206 | 6.8 | whole file | decoded |
| 233 | game | Mahmoud Ali Al-Banna | 93:4 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/093004.mp3 | 206 | 6.12 | whole file | decoded |
| 234 | game | Mahmoud Ali Al-Banna | 93:6 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/093006.mp3 | 206 | 5.73 | whole file | decoded |
| 235 | game | Mahmoud Ali Al-Banna | 93:7 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/093007.mp3 | 206 | 7.53 | whole file | decoded |
| 236 | game | Mahmoud Ali Al-Banna | 93:8 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/093008.mp3 | 206 | 6.93 | whole file | decoded |
| 237 | game | Mahmoud Ali Al-Banna | 36:1 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/036001.mp3 | 206 | 8.23 | whole file | decoded |
| 238 | game | Mahmoud Ali Al-Banna | 36:2 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/036002.mp3 | 206 | 3.27 | whole file | decoded |
| 239 | game | Mahmoud Ali Al-Banna | 93:5 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/093005.mp3 | 206 | 5.88 | whole file | decoded |
| 240 | game | Mahmoud Ali Al-Banna | 36:3 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/036003.mp3 | 206 | 4.08 | whole file | decoded |
| 241 | game | Mahmoud Ali Al-Banna | 36:4 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/036004.mp3 | 206 | 3.66 | whole file | decoded |
| 242 | game | Mahmoud Ali Al-Banna | 36:6 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/036006.mp3 | 206 | 8.68 | whole file | decoded |
| 243 | game | Mahmoud Ali Al-Banna | 93:3 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/093003.mp3 | 206 | 5.41 | whole file | decoded |
| 244 | game | Mahmoud Ali Al-Banna | 36:7 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/036007.mp3 | 206 | 6.77 | whole file | decoded |
| 245 | game | Muhammad Jibreel | 21:87 | https://everyayah.com/data/Muhammad_Jibreel_128kbps/021087.mp3 | 206 | 28.13 | whole file | decoded |
| 246 | game | Muhammad Jibreel | 21:88 | https://everyayah.com/data/Muhammad_Jibreel_128kbps/021088.mp3 | 206 | 9.55 | whole file | decoded |
| 247 | game | Muhammad Jibreel | 2:201 | https://everyayah.com/data/Muhammad_Jibreel_128kbps/002201.mp3 | 206 | 16.47 | whole file | decoded |
| 248 | game | Mahmoud Ali Al-Banna | 36:5 | https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/036005.mp3 | 206 | 4.29 | whole file | decoded |
| 249 | game | Muhammad Jibreel | 14:38 | https://everyayah.com/data/Muhammad_Jibreel_128kbps/014038.mp3 | 206 | 16.87 | whole file | decoded |
| 250 | game | Muhammad Jibreel | 14:39 | https://everyayah.com/data/Muhammad_Jibreel_128kbps/014039.mp3 | 206 | 15.07 | whole file | decoded |
| 251 | game | Muhammad Jibreel | 14:41 | https://everyayah.com/data/Muhammad_Jibreel_128kbps/014041.mp3 | 206 | 9.26 | whole file | decoded |
| 252 | game | Muhammad Jibreel | 2:202 | https://everyayah.com/data/Muhammad_Jibreel_128kbps/002202.mp3 | 206 | 12.02 | whole file | decoded |
| 253 | game | Muhammad Jibreel | 14:40 | https://everyayah.com/data/Muhammad_Jibreel_128kbps/014040.mp3 | 206 | 12.13 | whole file | decoded |
| 254 | game | Muhammad Jibreel | 3:8 | https://everyayah.com/data/Muhammad_Jibreel_128kbps/003008.mp3 | 206 | 16.69 | whole file | decoded |
| 255 | game | Muhammad Jibreel | 3:9 | https://everyayah.com/data/Muhammad_Jibreel_128kbps/003009.mp3 | 206 | 14.92 | whole file | decoded |
| 256 | game | Ahmed Naina | 3:190 | https://everyayah.com/data/Ahmed_Neana_128kbps/003190.mp3 | 206 | 17.07 | whole file | decoded |
| 257 | game | Ahmed Naina | 3:191 | https://everyayah.com/data/Ahmed_Neana_128kbps/003191.mp3 | 206 | 37.94 | whole file | decoded |
| 258 | game | Ahmed Naina | 27:60 | https://everyayah.com/data/Ahmed_Neana_128kbps/027060.mp3 | 206 | 38.43 | whole file | decoded |
| 259 | game | Ahmed Naina | 24:37 | https://everyayah.com/data/Ahmed_Neana_128kbps/024037.mp3 | 206 | 36.32 | whole file | decoded |
| 260 | game | Ahmed Naina | 59:21 | https://everyayah.com/data/Ahmed_Neana_128kbps/059021.mp3 | 206 | 23.49 | whole file | decoded |
| 261 | game | Ahmed Naina | 59:22 | https://everyayah.com/data/Ahmed_Neana_128kbps/059022.mp3 | 206 | 15.19 | whole file | decoded |
| 262 | game | Ali Al-Hudhaifi | 2:255 | https://everyayah.com/data/Hudhaify_128kbps/002255.mp3 | 206 | 59.15 | whole file | decoded |
| 263 | game | Ali Al-Hudhaifi | 3:26 | https://everyayah.com/data/Hudhaify_128kbps/003026.mp3 | 206 | 38.41 | whole file | decoded |
| 264 | game | Ali Al-Hudhaifi | 18:1 | https://everyayah.com/data/Hudhaify_128kbps/018001.mp3 | 206 | 11.97 | whole file | decoded |
| 265 | game | Ali Al-Hudhaifi | 18:3 | https://everyayah.com/data/Hudhaify_128kbps/018003.mp3 | 206 | 3.67 | whole file | decoded |
| 266 | game | Ali Al-Hudhaifi | 18:4 | https://everyayah.com/data/Hudhaify_128kbps/018004.mp3 | 206 | 6.41 | whole file | decoded |
| 267 | game | Ali Al-Hudhaifi | 18:2 | https://everyayah.com/data/Hudhaify_128kbps/018002.mp3 | 206 | 20.07 | whole file | decoded |
| 268 | game | Ali Al-Hudhaifi | 23:3 | https://everyayah.com/data/Hudhaify_128kbps/023003.mp3 | 206 | 6.02 | whole file | decoded |
| 269 | game | Ali Al-Hudhaifi | 23:2 | https://everyayah.com/data/Hudhaify_128kbps/023002.mp3 | 206 | 5.89 | whole file | decoded |
| 270 | game | Ali Al-Hudhaifi | 23:1 | https://everyayah.com/data/Hudhaify_128kbps/023001.mp3 | 206 | 5.36 | whole file | decoded |
| 271 | game | Ali Al-Hudhaifi | 23:4 | https://everyayah.com/data/Hudhaify_128kbps/023004.mp3 | 206 | 5.96 | whole file | decoded |
| 272 | game | Ali Al-Hudhaifi | 23:5 | https://everyayah.com/data/Hudhaify_128kbps/023005.mp3 | 206 | 6.29 | whole file | decoded |
| 273 | game | Ali Al-Hudhaifi | 23:6 | https://everyayah.com/data/Hudhaify_128kbps/023006.mp3 | 206 | 12.85 | whole file | decoded |
| 274 | game | Ali Al-Hudhaifi | 23:7 | https://everyayah.com/data/Hudhaify_128kbps/023007.mp3 | 206 | 11.37 | whole file | decoded |
| 275 | game | Bandar Baleela | 93:1–8 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/093.mp3 | 206 | 78.92 | 4.36–54.34 | decoded |
| 276 | game | Bandar Baleela | 25:63–66 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/025.mp3 | 206 | 1139.38 | 954–996.18 | decoded |
| 277 | game | Bandar Baleela | 49:13 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/049.mp3 | 206 | 448.73 | 319.82–348.16 | decoded |
| 278 | game | Bandar Baleela | 2:285 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/002.mp3 | 206 | 6328.79 | 6258.96–6286.52 | decoded |
| 279 | game | Abdullah Awad Al-Juhany | 8:2 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/008002.mp3 | 206 | 18.24 | whole file | decoded |
| 280 | game | Abdullah Awad Al-Juhany | 8:4 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/008004.mp3 | 206 | 12.31 | whole file | decoded |
| 281 | game | Abdullah Awad Al-Juhany | 36:2 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/036002.mp3 | 206 | 2.62 | whole file | decoded |
| 282 | game | Abdullah Awad Al-Juhany | 36:1 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/036001.mp3 | 206 | 3.82 | whole file | decoded |
| 283 | game | Abdullah Awad Al-Juhany | 8:3 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/008003.mp3 | 206 | 7.53 | whole file | decoded |
| 284 | game | Abdullah Awad Al-Juhany | 36:3 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/036003.mp3 | 206 | 2.67 | whole file | decoded |
| 285 | game | Abdullah Awad Al-Juhany | 36:4 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/036004.mp3 | 206 | 3.61 | whole file | decoded |
| 286 | game | Abdullah Awad Al-Juhany | 36:7 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/036007.mp3 | 206 | 5.75 | whole file | decoded |
| 287 | game | Abdullah Awad Al-Juhany | 36:5 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/036005.mp3 | 206 | 3.48 | whole file | decoded |
| 288 | game | Abdullah Awad Al-Juhany | 36:9 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/036009.mp3 | 206 | 13.2 | whole file | decoded |
| 289 | game | Abdullah Awad Al-Juhany | 36:8 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/036008.mp3 | 206 | 9.31 | whole file | decoded |
| 290 | game | Abdullah Awad Al-Juhany | 36:6 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/036006.mp3 | 206 | 8.45 | whole file | decoded |
| 291 | game | Abdullah Awad Al-Juhany | 16:90 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/016090.mp3 | 206 | 15.08 | whole file | decoded |
| 292 | game | Abdullah Awad Al-Juhany | 16:91 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/016091.mp3 | 206 | 13.75 | whole file | decoded |
| 293 | game | Abdullah Awad Al-Juhany | 18:108 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/018108.mp3 | 206 | 4.66 | whole file | decoded |
| 294 | game | Abdullah Awad Al-Juhany | 18:109 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/018109.mp3 | 206 | 14.27 | whole file | decoded |
| 295 | game | Abdullah Awad Al-Juhany | 18:110 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/018110.mp3 | 206 | 26.18 | whole file | decoded |
| 296 | game | Abdullah Awad Al-Juhany | 18:107 | https://everyayah.com/data/Abdullaah_3awwaad_Al-Juhaynee_128kbps/018107.mp3 | 206 | 8.58 | whole file | decoded |
| 297 | game | Salah Al-Budair | 6:95 | https://everyayah.com/data/Salah_Al_Budair_128kbps/006095.mp3 | 206 | 14.19 | whole file | decoded |
| 298 | game | Salah Al-Budair | 6:97 | https://everyayah.com/data/Salah_Al_Budair_128kbps/006097.mp3 | 206 | 12.1 | whole file | decoded |
| 299 | game | Salah Al-Budair | 6:96 | https://everyayah.com/data/Salah_Al_Budair_128kbps/006096.mp3 | 206 | 10.48 | whole file | decoded |
| 300 | game | Salah Al-Budair | 39:54 | https://everyayah.com/data/Salah_Al_Budair_128kbps/039054.mp3 | 206 | 14.85 | whole file | decoded |
| 301 | game | Salah Al-Budair | 3:8 | https://everyayah.com/data/Salah_Al_Budair_128kbps/003008.mp3 | 206 | 22.24 | whole file | decoded |
| 302 | game | Salah Al-Budair | 3:9 | https://everyayah.com/data/Salah_Al_Budair_128kbps/003009.mp3 | 206 | 10.67 | whole file | decoded |
| 303 | game | Salah Al-Budair | 50:17 | https://everyayah.com/data/Salah_Al_Budair_128kbps/050017.mp3 | 206 | 7.24 | whole file | decoded |
| 304 | game | Salah Al-Budair | 50:18 | https://everyayah.com/data/Salah_Al_Budair_128kbps/050018.mp3 | 206 | 6.7 | whole file | decoded |
| 305 | game | Salah Al-Budair | 50:16 | https://everyayah.com/data/Salah_Al_Budair_128kbps/050016.mp3 | 206 | 11.84 | whole file | decoded |
| 306 | game | Salah Al-Budair | 39:53 | https://everyayah.com/data/Salah_Al_Budair_128kbps/039053.mp3 | 206 | 23.49 | whole file | decoded |
| 307 | game | Salah Al-Budair | 50:20 | https://everyayah.com/data/Salah_Al_Budair_128kbps/050020.mp3 | 206 | 4.5 | whole file | decoded |
| 308 | game | Salah Al-Budair | 50:19 | https://everyayah.com/data/Salah_Al_Budair_128kbps/050019.mp3 | 206 | 9.62 | whole file | decoded |
| 309 | game | Adil Al-Kalbani | 93:1–11 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/093.mp3 | 206 | 49.04 | 3.38–48.79 | decoded |
| 310 | game | Adil Al-Kalbani | 94:1–8 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/094.mp3 | 206 | 29.03 | 3.58–28.992 | decoded |
| 311 | game | Adil Al-Kalbani | 1:1–7 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/001.mp3 | 206 | 55.31 | 0–53.28 | decoded |
| 312 | game | Ibrahim Al-Akhdar | 2:152 | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/002152.mp3 | 206 | 10.98 | whole file | decoded |
| 313 | game | Ibrahim Al-Akhdar | 2:153 | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/002153.mp3 | 206 | 19.04 | whole file | decoded |
| 314 | game | Adil Al-Kalbani | 2:152–155 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/002.mp3 | 206 | 5755.35 | 2640.969–2681.302 | decoded |
| 315 | game | Ibrahim Al-Akhdar | 49:13 | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/049013.mp3 | 206 | 39.88 | whole file | decoded |
| 316 | game | Ibrahim Al-Akhdar | 3:190 | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/003190.mp3 | 206 | 17.71 | whole file | decoded |
| 317 | game | Ibrahim Al-Akhdar | 2:154 | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/002154.mp3 | 206 | 19.44 | whole file | decoded |
| 318 | game | Ibrahim Al-Akhdar | 55:3 | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/055003.mp3 | 206 | 5.22 | whole file | decoded |
| 319 | game | Ibrahim Al-Akhdar | 55:2 | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/055002.mp3 | 206 | 4.57 | whole file | decoded |
| 320 | game | Ibrahim Al-Akhdar | 3:191 | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/003191.mp3 | 206 | 30.85 | whole file | decoded |
| 321 | game | Ibrahim Al-Akhdar | 55:4 | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/055004.mp3 | 206 | 4.64 | whole file | decoded |
| 322 | game | Ibrahim Al-Akhdar | 55:5 | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/055005.mp3 | 206 | 5.9 | whole file | decoded |
| 323 | game | Ibrahim Al-Akhdar | 55:6 | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/055006.mp3 | 206 | 6.76 | whole file | decoded |
| 324 | game | Ibrahim Al-Akhdar | 55:7 | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/055007.mp3 | 206 | 8.78 | whole file | decoded |
| 325 | game | Ibrahim Al-Akhdar | 55:8 | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/055008.mp3 | 206 | 5.79 | whole file | decoded |
| 326 | game | Ibrahim Al-Akhdar | 55:9 | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/055009.mp3 | 206 | 8.49 | whole file | decoded |
| 327 | game | Ahmed Al-Ajmi | 67:1 | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/067001.mp3 | 206 | 8.75 | whole file | decoded |
| 328 | game | Ahmed Al-Ajmi | 67:2 | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/067002.mp3 | 206 | 11.78 | whole file | decoded |
| 329 | game | Ahmed Al-Ajmi | 67:3 | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/067003.mp3 | 206 | 16.51 | whole file | decoded |
| 330 | game | Ibrahim Al-Akhdar | 55:1 | https://everyayah.com/data/Ibrahim_Akhdar_32kbps/055001.mp3 | 206 | 4.17 | whole file | decoded |
| 331 | game | Ahmed Al-Ajmi | 67:4 | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/067004.mp3 | 206 | 10.84 | whole file | decoded |
| 332 | game | Ahmed Al-Ajmi | 18:9 | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/018009.mp3 | 206 | 7.86 | whole file | decoded |
| 333 | game | Ahmed Al-Ajmi | 18:10 | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/018010.mp3 | 206 | 11.1 | whole file | decoded |
| 334 | game | Ahmed Al-Ajmi | 2:285 | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/002285.mp3 | 206 | 30.48 | whole file | decoded |
| 335 | game | Ahmed Al-Ajmi | 18:12 | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/018012.mp3 | 206 | 8.33 | whole file | decoded |
| 336 | game | Ahmed Al-Ajmi | 89:25 | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/089025.mp3 | 206 | 6.01 | whole file | decoded |
| 337 | game | Ahmed Al-Ajmi | 89:26 | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/089026.mp3 | 206 | 4.75 | whole file | decoded |
| 338 | game | Ahmed Al-Ajmi | 89:27 | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/089027.mp3 | 206 | 5.3 | whole file | decoded |
| 339 | game | Ahmed Al-Ajmi | 89:28 | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/089028.mp3 | 206 | 5.33 | whole file | decoded |
| 340 | game | Ahmed Al-Ajmi | 89:30 | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/089030.mp3 | 206 | 3.47 | whole file | decoded |
| 341 | game | Ahmed Al-Ajmi | 89:29 | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/089029.mp3 | 206 | 2.53 | whole file | decoded |
| 342 | game | Hazza Al-Balushi | 18:9–12 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/018.mp3 | 206 | 1949.76 | 95.09–143.84 | decoded |
| 343 | game | Hazza Al-Balushi | 55:1–9 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/055.mp3 | 206 | 528.8 | 5.44–45.945 | decoded |
| 344 | game | Hazza Al-Balushi | 19:1–5 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/019.mp3 | 206 | 1097.36 | 6.65–53.705 | decoded |
| 345 | game | Hazza Al-Balushi | 12:86–87 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/012.mp3 | 206 | 2007.2 | 1583.1–1616.635 | decoded |
| 346 | game | Ahmed Al-Ajmi | 18:11 | https://everyayah.com/data/ahmed_ibn_ali_al_ajamy_128kbps/018011.mp3 | 206 | 6.4 | whole file | decoded |
| 347 | game | Muhammad Al-Luhaidan | 50:19–23 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/050.mp3 | 206 | 438.52 | 190.55–240.704 | decoded |
| 348 | game | Muhammad Al-Luhaidan | 6:161–163 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/006.mp3 | 206 | 3707.09 | 3603.55–3640.68 | decoded |
| 349 | game | Abu Bakr Al-Shatri | 2:255 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/002255.mp3 | 206 | 50.11 | whole file | decoded |
| 350 | game | Abu Bakr Al-Shatri | 18:107 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/018107.mp3 | 206 | 9.83 | whole file | decoded |
| 351 | game | Muhammad Al-Luhaidan | 14:40–41 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/014.mp3 | 206 | 1026.95 | 810.54–832.059 | decoded |
| 352 | game | Muhammad Al-Luhaidan | 20:1–8 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/020.mp3 | 206 | 1406.72 | 3.85–47.425 | decoded |
| 353 | game | Abu Bakr Al-Shatri | 18:109 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/018109.mp3 | 206 | 17.72 | whole file | decoded |
| 354 | game | Abu Bakr Al-Shatri | 18:108 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/018108.mp3 | 206 | 5.31 | whole file | decoded |
| 355 | game | Abu Bakr Al-Shatri | 36:61 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/036061.mp3 | 206 | 7.19 | whole file | decoded |
| 356 | game | Abu Bakr Al-Shatri | 36:60 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/036060.mp3 | 206 | 12.57 | whole file | decoded |
| 357 | game | Abu Bakr Al-Shatri | 94:1 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/094001.mp3 | 206 | 2.86 | whole file | decoded |
| 358 | game | Abu Bakr Al-Shatri | 36:58 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/036058.mp3 | 206 | 5.1 | whole file | decoded |
| 359 | game | Abu Bakr Al-Shatri | 94:3 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/094003.mp3 | 206 | 4.32 | whole file | decoded |
| 360 | game | Abu Bakr Al-Shatri | 94:2 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/094002.mp3 | 206 | 3.59 | whole file | decoded |
| 361 | game | Abu Bakr Al-Shatri | 36:59 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/036059.mp3 | 206 | 7.4 | whole file | decoded |
| 362 | game | Abu Bakr Al-Shatri | 36:62 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/036062.mp3 | 206 | 8.6 | whole file | decoded |
| 363 | game | Abu Bakr Al-Shatri | 94:5 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/094005.mp3 | 206 | 3.98 | whole file | decoded |
| 364 | game | Abu Bakr Al-Shatri | 94:4 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/094004.mp3 | 206 | 2.93 | whole file | decoded |
| 365 | game | Abu Bakr Al-Shatri | 94:7 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/094007.mp3 | 206 | 3.46 | whole file | decoded |
| 366 | game | Abu Bakr Al-Shatri | 94:6 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/094006.mp3 | 206 | 3.59 | whole file | decoded |
| 367 | game | Hani Al-Rifai | 3:190 | https://everyayah.com/data/Hani_Rifai_192kbps/003190.mp3 | 206 | 13.07 | whole file | decoded |
| 368 | game | Hani Al-Rifai | 3:191 | https://everyayah.com/data/Hani_Rifai_192kbps/003191.mp3 | 206 | 25 | whole file | decoded |
| 369 | game | Hani Al-Rifai | 59:21 | https://everyayah.com/data/Hani_Rifai_192kbps/059021.mp3 | 206 | 22.71 | whole file | decoded |
| 370 | game | Hani Al-Rifai | 59:22 | https://everyayah.com/data/Hani_Rifai_192kbps/059022.mp3 | 206 | 12.88 | whole file | decoded |
| 371 | game | Hani Al-Rifai | 59:23 | https://everyayah.com/data/Hani_Rifai_192kbps/059023.mp3 | 206 | 21.69 | whole file | decoded |
| 372 | game | Hani Al-Rifai | 25:63 | https://everyayah.com/data/Hani_Rifai_192kbps/025063.mp3 | 206 | 12.99 | whole file | decoded |
| 373 | game | Hani Al-Rifai | 25:65 | https://everyayah.com/data/Hani_Rifai_192kbps/025065.mp3 | 206 | 12.57 | whole file | decoded |
| 374 | game | Hani Al-Rifai | 2:286 | https://everyayah.com/data/Hani_Rifai_192kbps/002286.mp3 | 206 | 49.22 | whole file | decoded |
| 375 | game | Hani Al-Rifai | 25:64 | https://everyayah.com/data/Hani_Rifai_192kbps/025064.mp3 | 206 | 7.11 | whole file | decoded |
| 376 | game | Abu Bakr Al-Shatri | 94:8 | https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps/094008.mp3 | 206 | 3.04 | whole file | decoded |
| 377 | game | Tawfiq Al-Sayegh | 20:25–32 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/020.mp3 | 206 | 1495.82 | 193.26–216.38 | decoded |
| 378 | game | Tawfiq Al-Sayegh | 21:83–84 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/021.mp3 | 206 | 1425.32 | 1025.68–1055.58 | decoded |
| 379 | game | Tawfiq Al-Sayegh | 39:53–54 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/039.mp3 | 206 | 1318.66 | 918.62–956.32 | decoded |
| 380 | game | Tawfiq Al-Sayegh | 19:1–5 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/019.mp3 | 206 | 1145.5 | 3.32–55.5 | decoded |
| 381 | game | Islam Sobhi | 18:1–4 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/018.mp3 | 206 | 1903.26 | 8.97–48.185 | decoded |
| 382 | game | Islam Sobhi | 12:4–5 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/012.mp3 | 206 | 2156.05 | 39.28–75.905 | decoded |
| 383 | game | Raad Al-Kurdi | 39:53–54 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/039.mp3 | 206 | 1331.36 | 925.48–962.26 | decoded |
| 384 | game | Raad Al-Kurdi | 6:162–163 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/006.mp3 | 206 | 5020.87 | 4917.3–4939.64 | decoded |
| 385 | game | Raad Al-Kurdi | 23:115–117 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/023.mp3 | 206 | 1608.53 | 1536.96–1591.72 | decoded |
| 386 | game | Islam Sobhi | 19:1–5 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/019.mp3 | 206 | 1100.13 | 4.49–59.225 | decoded |
| 387 | game | Ahmed Al-Nufais | 21:83–84 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/021.mp3 | 206 | 1918.01 | 1292.04–1338.24 | decoded |
| 388 | game | Ahmed Al-Nufais | 12:86–87 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/012.mp3 | 206 | 2462.72 | 1893.78–1940.22 | decoded |
| 389 | game | Raad Al-Kurdi | 50:19–23 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/050.mp3 | 206 | 569.47 | 208.9–267.22 | decoded |
| 390 | game | Ahmed Al-Nufais | 93:1–7 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/093.mp3 | 206 | 55.9 | 0.1–31.82 | decoded |
| 391 | game | Ahmed Al-Nufais | 2:201–202 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/002.mp3 | 206 | 8204.83 | 5027.52–5066.92 | decoded |
| 392 | game | Mansour Al-Salimi | 2:284 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/002.mp3 | 206 | 8390.5 | 8256.959–8292.94 | decoded |
| 393 | game | Mansour Al-Salimi | 39:53–54 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/039.mp3 | 206 | 1600.44 | 1112–1156.76 | decoded |
| 394 | game | Mansour Al-Salimi | 89:27–30 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/089.mp3 | 206 | 191.5 | 162.58–183.02 | decoded |
| 395 | game | Mansour Al-Salimi | 36:51–54 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/036.mp3 | 206 | 1092.68 | 654.92–709.8 | decoded |
| 396 | game | Khalid Al-Qahtani | 2:255 | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/002255.mp3 | 206 | 44.18 | whole file | decoded |
| 397 | game | Khalid Al-Qahtani | 67:1 | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/067001.mp3 | 206 | 9.46 | whole file | decoded |
| 398 | game | Khalid Al-Qahtani | 67:3 | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/067003.mp3 | 206 | 15.97 | whole file | decoded |
| 399 | game | Khalid Al-Qahtani | 67:2 | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/067002.mp3 | 206 | 12.94 | whole file | decoded |
| 400 | game | Khalid Al-Qahtani | 67:4 | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/067004.mp3 | 206 | 10.56 | whole file | decoded |
| 401 | game | Khalid Al-Qahtani | 55:19 | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/055019.mp3 | 206 | 4.58 | whole file | decoded |
| 402 | game | Khalid Al-Qahtani | 55:20 | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/055020.mp3 | 206 | 5.75 | whole file | decoded |
| 403 | game | Khalid Al-Qahtani | 55:22 | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/055022.mp3 | 206 | 5.88 | whole file | decoded |
| 404 | game | Khalid Al-Qahtani | 55:23 | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/055023.mp3 | 206 | 7.22 | whole file | decoded |
| 405 | game | Islam Sobhi | 55:1–8 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/055.mp3 | 206 | 640.15 | 0–39.665 | decoded |
| 406 | game | Khalid Al-Qahtani | 55:25 | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/055025.mp3 | 206 | 7.48 | whole file | decoded |
| 407 | game | Khalid Al-Qahtani | 55:24 | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/055024.mp3 | 206 | 7.5 | whole file | decoded |
| 408 | game | Khalid Al-Qahtani | 3:27 | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/003027.mp3 | 206 | 22.39 | whole file | decoded |
| 409 | game | Abdullah Basfar | 1:1 | https://everyayah.com/data/Abdullah_Basfar_192kbps/001001.mp3 | 206 | 5.57 | whole file | decoded |
| 410 | game | Abdullah Basfar | 1:2 | https://everyayah.com/data/Abdullah_Basfar_192kbps/001002.mp3 | 206 | 5.75 | whole file | decoded |
| 411 | game | Abdullah Basfar | 1:4 | https://everyayah.com/data/Abdullah_Basfar_192kbps/001004.mp3 | 206 | 4.37 | whole file | decoded |
| 412 | game | Abdullah Basfar | 1:3 | https://everyayah.com/data/Abdullah_Basfar_192kbps/001003.mp3 | 206 | 4.08 | whole file | decoded |
| 413 | game | Khalid Al-Qahtani | 55:21 | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/055021.mp3 | 206 | 7.76 | whole file | decoded |
| 414 | game | Abdullah Basfar | 1:5 | https://everyayah.com/data/Abdullah_Basfar_192kbps/001005.mp3 | 206 | 6.01 | whole file | decoded |
| 415 | game | Abdullah Basfar | 1:6 | https://everyayah.com/data/Abdullah_Basfar_192kbps/001006.mp3 | 206 | 5.52 | whole file | decoded |
| 416 | game | Abdullah Basfar | 2:1 | https://everyayah.com/data/Abdullah_Basfar_192kbps/002001.mp3 | 206 | 7.06 | whole file | decoded |
| 417 | game | Abdullah Basfar | 2:2 | https://everyayah.com/data/Abdullah_Basfar_192kbps/002002.mp3 | 206 | 10.17 | whole file | decoded |
| 418 | game | Abdullah Basfar | 1:7 | https://everyayah.com/data/Abdullah_Basfar_192kbps/001007.mp3 | 206 | 13.35 | whole file | decoded |
| 419 | game | Abdullah Basfar | 2:3 | https://everyayah.com/data/Abdullah_Basfar_192kbps/002003.mp3 | 206 | 12.81 | whole file | decoded |
| 420 | game | Abdullah Basfar | 2:4 | https://everyayah.com/data/Abdullah_Basfar_192kbps/002004.mp3 | 206 | 16.28 | whole file | decoded |
| 421 | game | Abdullah Basfar | 49:13 | https://everyayah.com/data/Abdullah_Basfar_192kbps/049013.mp3 | 206 | 36.84 | whole file | decoded |
| 422 | game | Abdullah Basfar | 24:37 | https://everyayah.com/data/Abdullah_Basfar_192kbps/024037.mp3 | 206 | 27.09 | whole file | decoded |
| 423 | game | Salah Bukhatir | 55:1 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/055001.mp3 | 206 | 3.33 | whole file | decoded |
| 424 | game | Salah Bukhatir | 55:2 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/055002.mp3 | 206 | 3.38 | whole file | decoded |
| 425 | game | Salah Bukhatir | 55:4 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/055004.mp3 | 206 | 3.61 | whole file | decoded |
| 426 | game | Salah Bukhatir | 55:5 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/055005.mp3 | 206 | 4.92 | whole file | decoded |
| 427 | game | Khalid Al-Qahtani | 3:26 | https://everyayah.com/data/Khaalid_Abdullaah_al-Qahtaanee_192kbps/003026.mp3 | 206 | 30.31 | whole file | decoded |
| 428 | game | Salah Bukhatir | 55:3 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/055003.mp3 | 206 | 2.39 | whole file | decoded |
| 429 | game | Salah Bukhatir | 55:6 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/055006.mp3 | 206 | 5.26 | whole file | decoded |
| 430 | game | Salah Bukhatir | 55:7 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/055007.mp3 | 206 | 7.06 | whole file | decoded |
| 431 | game | Salah Bukhatir | 55:10 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/055010.mp3 | 206 | 4.87 | whole file | decoded |
| 432 | game | Salah Bukhatir | 55:8 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/055008.mp3 | 206 | 4.84 | whole file | decoded |
| 433 | game | Salah Bukhatir | 94:2 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/094002.mp3 | 206 | 3.19 | whole file | decoded |
| 434 | game | Salah Bukhatir | 94:1 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/094001.mp3 | 206 | 2.8 | whole file | decoded |
| 435 | game | Salah Bukhatir | 94:4 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/094004.mp3 | 206 | 2.57 | whole file | decoded |
| 436 | game | Salah Bukhatir | 94:5 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/094005.mp3 | 206 | 3.38 | whole file | decoded |
| 437 | game | Salah Bukhatir | 94:6 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/094006.mp3 | 206 | 3.46 | whole file | decoded |
| 438 | game | Salah Bukhatir | 94:3 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/094003.mp3 | 206 | 3.4 | whole file | decoded |
| 439 | game | Salah Bukhatir | 94:8 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/094008.mp3 | 206 | 3.77 | whole file | decoded |
| 440 | game | Salah Bukhatir | 94:7 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/094007.mp3 | 206 | 3.25 | whole file | decoded |
| 441 | game | Salah Bukhatir | 36:2 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/036002.mp3 | 206 | 3.48 | whole file | decoded |
| 442 | game | Salah Bukhatir | 36:1 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/036001.mp3 | 206 | 4.95 | whole file | decoded |
| 443 | game | Salah Bukhatir | 36:3 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/036003.mp3 | 206 | 4.5 | whole file | decoded |
| 444 | game | Salah Bukhatir | 55:9 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/055009.mp3 | 206 | 6.56 | whole file | decoded |
| 445 | game | Salah Bukhatir | 36:4 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/036004.mp3 | 206 | 4.55 | whole file | decoded |
| 446 | game | Salah Bukhatir | 36:7 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/036007.mp3 | 206 | 6.85 | whole file | decoded |
| 447 | game | Salah Bukhatir | 36:6 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/036006.mp3 | 206 | 8.81 | whole file | decoded |
| 448 | game | Salah Bukhatir | 36:8 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/036008.mp3 | 206 | 9.99 | whole file | decoded |
| 449 | game | Salah Bukhatir | 36:5 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/036005.mp3 | 206 | 4.71 | whole file | decoded |
| 450 | game | Salah Bukhatir | 21:87 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/021087.mp3 | 206 | 28.17 | whole file | decoded |
| 451 | game | Salah Bukhatir | 21:88 | https://everyayah.com/data/Salaah_AbdulRahman_Bukhatir_128kbps/021088.mp3 | 206 | 9.23 | whole file | decoded |
| 452 | game | Omar Hisham Al-Arabi | 114:1–6 | https://ia601807.us.archive.org/23/items/quran-by-omar-hisham-al-arabi/114%20surah_an_nas_tarteel.mp3 | 206 | 40.13 | whole file | decoded |
| 453 | game | Omar Hisham Al-Arabi | 109:1–6 | https://ia601807.us.archive.org/23/items/quran-by-omar-hisham-al-arabi/109%20surah_al_kafirun_tarteel.mp3 | 206 | 29.42 | whole file | decoded |
| 454 | game | Omar Hisham Al-Arabi | 110:1–3 | https://ia601807.us.archive.org/23/items/quran-by-omar-hisham-al-arabi/110%20surah_an_nasr_tarteel.mp3 | 206 | 25.66 | whole file | decoded |
| 455 | game | Salman Al-Otaibi | 19:1–6 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/019.mp3 | 206 | 1028.53 | 0–51.186 | decoded |
| 456 | game | Salman Al-Otaibi | 67:1–3 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/067.mp3 | 206 | 323.14 | 4.489–35.987 | decoded |
| 457 | game | Salman Al-Otaibi | 23:115–117 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/023.mp3 | 206 | 1484.63 | 1409.01–1465.009 | decoded |
| 458 | game | Abdulaziz Al-Zahrani | 2:284 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/002.mp3 | 206 | 7749.56 | 7591.3–7632.98 | decoded |
| 459 | game | Salman Al-Otaibi | 25:63–65 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/025.mp3 | 206 | 963.9 | 791.42–821.303 | decoded |
| 460 | game | Abdulaziz Al-Zahrani | 3:190–191 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/003.mp3 | 206 | 5362.7 | 4909.46–4964.26 | decoded |
| 461 | game | Yasser Al-Qurashi | 1:1–7 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/001.mp3 | 206 | 44.39 | 0–44.38 | decoded |
| 462 | game | Abdulaziz Al-Zahrani | 89:27–30 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/089.mp3 | 206 | 234.66 | 186.74–232.08 | decoded |
| 463 | game | Abdulaziz Al-Zahrani | 18:110 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/018.mp3 | 206 | 2078.07 | 2017.36–2070.44 | decoded |
| 464 | game | Omar Hisham Al-Arabi | 103:1–3 | https://ia601807.us.archive.org/23/items/quran-by-omar-hisham-al-arabi/103%20surah_al_asr.mp3 | no response | unknown | whole file | fetch failed |
| 465 | game | Yasser Al-Qurashi | 93:1–8 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/093.mp3 | 206 | 62.62 | 5.09–44.996 | decoded |
| 466 | game | Yasser Al-Qurashi | 55:19–25 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/055.mp3 | 206 | 608.37 | 119.98–166.39 | decoded |
| 467 | game | Wadee Al-Yamani | 1:1–7 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/001.mp3 | 206 | 42.66 | 0.14–40.94 | decoded |
| 468 | game | Yasser Al-Qurashi | 59:22–24 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/059.mp3 | 206 | 642.78 | 583.26–642.752 | decoded |
| 469 | game | Wadee Al-Yamani | 23:1–7 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/023.mp3 | 206 | 1450.63 | 3.88–55.4 | decoded |
| 470 | game | Wadee Al-Yamani | 19:1–5 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/019.mp3 | 206 | 1225.3 | 3.66–60.24 | decoded |
| 471 | game | Wadee Al-Yamani | 67:1–4 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/067.mp3 | 206 | 451.47 | 4.36–59.6 | decoded |
| 472 | library | Abdul Basit Abdus Samad | 1 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/001.mp3 | 206 | 47.1 | whole file | decoded |
| 473 | library | Mahmoud Khalil Al-Husary | 1 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/001.mp3 | 206 | 56.82 | whole file | decoded |
| 474 | library | Abdul Rahman Al-Sudais | 1 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/001.mp3 | 206 | 36.08 | whole file | decoded |
| 475 | library | Mustafa Ismail | 1 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/001.mp3 | 206 | 41.59 | whole file | decoded |
| 476 | library | Saud Al-Shuraim | 1 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/001.mp3 | 206 | 37.75 | whole file | decoded |
| 477 | library | Ali Jaber | 1 | https://cdn.mp3quran.net/audio/ali-jaber/r1/001.mp3 | 206 | 57.03 | whole file | decoded |
| 478 | library | Muhammad Siddiq Al-Minshawi | 1 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/001.mp3 | 206 | 51.97 | whole file | decoded |
| 479 | library | Muhammad Ayyub | 1 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/001.mp3 | 206 | 59.04 | whole file | decoded |
| 480 | library | Yasser Al-Dosari | 1 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/001.mp3 | 206 | 48.01 | whole file | decoded |
| 481 | library | Maher Al-Muaiqly | 1 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/001.mp3 | 206 | 38.1 | whole file | decoded |
| 482 | library | Saad Al-Ghamdi | 1 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/001.mp3 | 206 | 48.09 | whole file | decoded |
| 483 | library | Mishary Rashid Alafasy | 1 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/001.mp3 | 206 | 51.93 | whole file | decoded |
| 484 | library | Nasser Al-Qatami | 1 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/001.mp3 | 206 | 39.73 | whole file | decoded |
| 485 | library | Khalid Al-Jalil | 1 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/001.mp3 | 206 | 55.2 | whole file | decoded |
| 486 | library | Idris Abkar | 1 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/001.mp3 | 206 | 40.8 | whole file | decoded |
| 487 | library | Fares Abbad | 1 | https://cdn.mp3quran.net/audio/fares-abbad/r1/001.mp3 | 206 | 44.12 | whole file | decoded |
| 488 | library | Muhammad Rifaat | 1 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/001.mp3 | 206 | 219.38 | whole file | decoded |
| 489 | library | Mahmoud Ali Al-Banna | 1 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/001.mp3 | 206 | 42.08 | whole file | decoded |
| 490 | library | Muhammad Jibreel | 1 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/001.mp3 | 206 | 46.11 | whole file | decoded |
| 491 | library | Ahmed Naina | 1 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/001.mp3 | 206 | 47.29 | whole file | decoded |
| 492 | library | Ali Al-Hudhaifi | 1 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/001.mp3 | 206 | 62.99 | whole file | decoded |
| 493 | library | Abdullah Awad Al-Juhany | 1 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/001.mp3 | 206 | 68.76 | whole file | decoded |
| 494 | library | Bandar Baleela | 1 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/001.mp3 | 206 | 40.39 | whole file | decoded |
| 495 | library | Adil Al-Kalbani | 1 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/001.mp3 | 206 | 55.31 | whole file | decoded |
| 496 | library | Ibrahim Al-Akhdar | 1 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/001.mp3 | 206 | 61.12 | whole file | decoded |
| 497 | library | Salah Al-Budair | 1 | https://cdn.mp3quran.net/audio/salah-budair/r1/001.mp3 | 206 | 54.96 | whole file | decoded |
| 498 | library | Muhammad Al-Luhaidan | 1 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/001.mp3 | 206 | 43.81 | whole file | decoded |
| 499 | library | Hazza Al-Balushi | 1 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/001.mp3 | 206 | 37.05 | whole file | decoded |
| 500 | library | Ahmed Al-Ajmi | 1 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/001.mp3 | 206 | 42.74 | whole file | decoded |
| 501 | library | Abu Bakr Al-Shatri | 1 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/001.mp3 | 206 | 62.85 | whole file | decoded |
| 502 | library | Tawfiq Al-Sayegh | 1 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/001.mp3 | 206 | 40.75 | whole file | decoded |
| 503 | library | Islam Sobhi | 1 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/001.mp3 | 206 | 52.7 | whole file | decoded |
| 504 | library | Hani Al-Rifai | 1 | https://cdn.mp3quran.net/audio/hani-rifai/r1/001.mp3 | 206 | 49.06 | whole file | decoded |
| 505 | game | Omar Hisham Al-Arabi | 103:1–3 | https://ia601807.us.archive.org/23/items/quran-by-omar-hisham-al-arabi/103%20surah_al_asr.mp3 | 206 | 43.74 | whole file | decoded |
| 506 | library | Raad Al-Kurdi | 1 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/001.mp3 | 206 | 45.92 | whole file | decoded |
| 507 | library | Ahmed Al-Nufais | 1 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/001.mp3 | 206 | 48.33 | whole file | decoded |
| 508 | library | Khalid Al-Qahtani | 1 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/001.mp3 | 206 | 41.04 | whole file | decoded |
| 509 | library | Abdullah Basfar | 1 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/001.mp3 | 206 | 49.43 | whole file | decoded |
| 510 | library | Mansour Al-Salimi | 1 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/001.mp3 | 206 | 53.94 | whole file | decoded |
| 511 | library | Salah Bukhatir | 1 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/001.mp3 | 206 | 52.01 | whole file | decoded |
| 512 | library | Yasser Al-Qurashi | 1 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/001.mp3 | 206 | 44.39 | whole file | decoded |
| 513 | library | Abdulaziz Al-Zahrani | 1 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/001.mp3 | 206 | 56.32 | whole file | decoded |
| 514 | library | Salman Al-Otaibi | 1 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/001.mp3 | 206 | 62.99 | whole file | decoded |
| 515 | library | Omar Hisham Al-Arabi | 103 | https://ia601807.us.archive.org/23/items/quran-by-omar-hisham-al-arabi/103%20surah_al_asr.mp3 | 206 | 43.74 | whole file | decoded |
| 516 | library | Wadee Al-Yamani | 1 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/001.mp3 | 206 | 42.66 | whole file | decoded |
| 517 | library | Mustafa Ismail | 1 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/001.mp3 | 206 | 41.59 | whole file | decoded |
| 518 | library | Abdul Basit Abdus Samad | 1 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/001.mp3 | 206 | 47.1 | whole file | decoded |
| 519 | library | Mahmoud Khalil Al-Husary | 1 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/001.mp3 | 206 | 56.82 | whole file | decoded |
| 520 | library | Abdul Rahman Al-Sudais | 1 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/001.mp3 | 206 | 36.08 | whole file | decoded |
| 521 | library | Muhammad Ayyub | 1 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/001.mp3 | 206 | 59.04 | whole file | decoded |
| 522 | library | Muhammad Siddiq Al-Minshawi | 1 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/001.mp3 | 206 | 51.97 | whole file | decoded |
| 523 | library | Maher Al-Muaiqly | 1 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/001.mp3 | 206 | 38.1 | whole file | decoded |
| 524 | library | Saud Al-Shuraim | 1 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/001.mp3 | 206 | 37.75 | whole file | decoded |
| 525 | library | Khalid Al-Jalil | 1 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/001.mp3 | 206 | 55.2 | whole file | decoded |
| 526 | library | Saad Al-Ghamdi | 1 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/001.mp3 | 206 | 48.09 | whole file | decoded |
| 527 | library | Mishary Rashid Alafasy | 1 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/001.mp3 | 206 | 51.93 | whole file | decoded |
| 528 | library | Idris Abkar | 1 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/001.mp3 | 206 | 40.8 | whole file | decoded |
| 529 | library | Nasser Al-Qatami | 1 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/001.mp3 | 206 | 39.73 | whole file | decoded |
| 530 | library | Muhammad Rifaat | 1 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/001.mp3 | 206 | 219.38 | whole file | decoded |
| 531 | library | Fares Abbad | 1 | https://cdn.mp3quran.net/audio/fares-abbad/r1/001.mp3 | 206 | 44.12 | whole file | decoded |
| 532 | library | Mahmoud Ali Al-Banna | 1 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/001.mp3 | 206 | 42.08 | whole file | decoded |
| 533 | library | Ahmed Naina | 1 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/001.mp3 | 206 | 47.29 | whole file | decoded |
| 534 | library | Abdullah Awad Al-Juhany | 1 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/001.mp3 | 206 | 69.56 | whole file | decoded |
| 535 | library | Ali Al-Hudhaifi | 1 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/001.mp3 | 206 | 62.99 | whole file | decoded |
| 536 | library | Muhammad Jibreel | 1 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/001.mp3 | 206 | 46.11 | whole file | decoded |
| 537 | library | Yasser Al-Dosari | 1 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/001.mp3 | 206 | 48.01 | whole file | decoded |
| 538 | library | Ali Jaber | 1 | https://cdn.mp3quran.net/audio/ali-jaber/r1/001.mp3 | 206 | 57.03 | whole file | decoded |
| 539 | library | Adil Al-Kalbani | 1 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/001.mp3 | 206 | 55.31 | whole file | decoded |
| 540 | library | Ahmed Al-Ajmi | 1 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/001.mp3 | 206 | 42.74 | whole file | decoded |
| 541 | library | Hazza Al-Balushi | 1 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/001.mp3 | 206 | 37.05 | whole file | decoded |
| 542 | library | Salah Al-Budair | 1 | https://cdn.mp3quran.net/audio/salah-budair/r1/001.mp3 | 206 | 54.96 | whole file | decoded |
| 543 | library | Abu Bakr Al-Shatri | 1 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/001.mp3 | 206 | 62.85 | whole file | decoded |
| 544 | library | Muhammad Al-Luhaidan | 1 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/001.mp3 | 206 | 43.81 | whole file | decoded |
| 545 | library | Hani Al-Rifai | 1 | https://cdn.mp3quran.net/audio/hani-rifai/r1/001.mp3 | 206 | 49.06 | whole file | decoded |
| 546 | library | Tawfiq Al-Sayegh | 1 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/001.mp3 | 206 | 40.75 | whole file | decoded |
| 547 | library | Ibrahim Al-Akhdar | 1 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/001.mp3 | 206 | 61.12 | whole file | decoded |
| 548 | library | Islam Sobhi | 1 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/001.mp3 | 206 | 52.7 | whole file | decoded |
| 549 | library | Ahmed Al-Nufais | 1 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/001.mp3 | 206 | 48.33 | whole file | decoded |
| 550 | library | Bandar Baleela | 1 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/001.mp3 | 206 | 40.39 | whole file | decoded |
| 551 | library | Raad Al-Kurdi | 1 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/001.mp3 | 206 | 45.92 | whole file | decoded |
| 552 | library | Abdullah Basfar | 1 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/001.mp3 | 206 | 49.43 | whole file | decoded |
| 553 | library | Mansour Al-Salimi | 1 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/001.mp3 | 206 | 53.94 | whole file | decoded |
| 554 | library | Salah Bukhatir | 1 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/001.mp3 | 206 | 52.01 | whole file | decoded |
| 555 | library | Abdulaziz Al-Zahrani | 1 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/001.mp3 | 206 | 56.32 | whole file | decoded |
| 556 | library | Wadee Al-Yamani | 1 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/001.mp3 | 206 | 42.66 | whole file | decoded |
| 557 | library | Yasser Al-Qurashi | 1 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/001.mp3 | 206 | 44.39 | whole file | decoded |
| 558 | library | Abdul Basit Abdus Samad | 2 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/002.mp3 | 206 | 9691.09 | whole file | decoded |
| 559 | library | Khalid Al-Qahtani | 1 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/001.mp3 | 206 | 41.04 | whole file | decoded |
| 560 | library | Salman Al-Otaibi | 1 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/001.mp3 | 206 | 62.99 | whole file | decoded |
| 561 | library | Abdul Rahman Al-Sudais | 2 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/002.mp3 | 206 | 5626.02 | whole file | decoded |
| 562 | library | Saud Al-Shuraim | 2 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/002.mp3 | 206 | 5222.04 | whole file | decoded |
| 563 | library | Mustafa Ismail | 2 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/002.mp3 | 206 | 6903.05 | whole file | decoded |
| 564 | library | Muhammad Ayyub | 2 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/002.mp3 | 206 | 8624.51 | whole file | decoded |
| 565 | library | Muhammad Siddiq Al-Minshawi | 2 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/002.mp3 | 206 | 8216.56 | whole file | decoded |
| 566 | library | Maher Al-Muaiqly | 2 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/002.mp3 | 206 | 6479.09 | whole file | decoded |
| 567 | library | Yasser Al-Dosari | 2 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/002.mp3 | 206 | 7247.41 | whole file | decoded |
| 568 | library | Mishary Rashid Alafasy | 2 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/002.mp3 | 206 | 7539.67 | whole file | decoded |
| 569 | library | Mahmoud Khalil Al-Husary | 2 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/002.mp3 | 206 | 11957.35 | whole file | decoded |
| 570 | library | Saad Al-Ghamdi | 2 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/002.mp3 | 206 | 7056.12 | whole file | decoded |
| 571 | library | Ali Jaber | 2 | https://cdn.mp3quran.net/audio/ali-jaber/r1/002.mp3 | 206 | 6227.98 | whole file | decoded |
| 572 | library | Nasser Al-Qatami | 2 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/002.mp3 | 206 | 7553.96 | whole file | decoded |
| 573 | library | Idris Abkar | 2 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/002.mp3 | 206 | 7032.92 | whole file | decoded |
| 574 | library | Khalid Al-Jalil | 2 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/002.mp3 | 206 | 6209.23 | whole file | decoded |
| 575 | library | Omar Hisham Al-Arabi | 103 | https://ia601807.us.archive.org/23/items/quran-by-omar-hisham-al-arabi/103%20surah_al_asr.mp3 | 206 | 43.74 | whole file | decoded |
| 576 | library | Fares Abbad | 2 | https://cdn.mp3quran.net/audio/fares-abbad/r1/002.mp3 | 206 | 6785.02 | whole file | decoded |
| 577 | library | Muhammad Rifaat | 18 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/018.mp3 | 206 | 5168.44 | whole file | decoded |
| 578 | library | Muhammad Jibreel | 2 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/002.mp3 | 206 | 7748.21 | whole file | decoded |
| 579 | library | Ahmed Naina | 2 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/002.mp3 | 206 | 8227.56 | whole file | decoded |
| 580 | library | Bandar Baleela | 2 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/002.mp3 | 206 | 6328.79 | whole file | decoded |
| 581 | library | Mahmoud Ali Al-Banna | 2 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/002.mp3 | 206 | 8063.07 | whole file | decoded |
| 582 | library | Abdullah Awad Al-Juhany | 2 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/002.mp3 | 206 | 5963.64 | whole file | decoded |
| 583 | library | Ali Al-Hudhaifi | 2 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/002.mp3 | 206 | 8382.74 | whole file | decoded |
| 584 | library | Adil Al-Kalbani | 2 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/002.mp3 | 206 | 5755.35 | whole file | decoded |
| 585 | library | Salah Al-Budair | 2 | https://cdn.mp3quran.net/audio/salah-budair/r1/002.mp3 | 206 | 6062.38 | whole file | decoded |
| 586 | library | Ahmed Al-Ajmi | 2 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/002.mp3 | 206 | 6704.52 | whole file | decoded |
| 587 | library | Ibrahim Al-Akhdar | 2 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/002.mp3 | 206 | 9435.66 | whole file | decoded |
| 588 | library | Abu Bakr Al-Shatri | 2 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/002.mp3 | 206 | 7084.64 | whole file | decoded |
| 589 | library | Hani Al-Rifai | 2 | https://cdn.mp3quran.net/audio/hani-rifai/r1/002.mp3 | 206 | 7140.08 | whole file | decoded |
| 590 | library | Muhammad Al-Luhaidan | 2 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/002.mp3 | 206 | 6781.13 | whole file | decoded |
| 591 | library | Hazza Al-Balushi | 6 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/006.mp3 | 206 | 4120.75 | whole file | decoded |
| 592 | library | Tawfiq Al-Sayegh | 2 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/002.mp3 | 206 | 6906.46 | whole file | decoded |
| 593 | library | Ahmed Al-Nufais | 2 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/002.mp3 | 206 | 8704.09 | whole file | decoded |
| 594 | library | Raad Al-Kurdi | 2 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/002.mp3 | 206 | 8596.7 | whole file | decoded |
| 595 | library | Khalid Al-Qahtani | 2 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/002.mp3 | 206 | 6625.96 | whole file | decoded |
| 596 | library | Mansour Al-Salimi | 2 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/002.mp3 | 206 | 8390.5 | whole file | decoded |
| 597 | library | Islam Sobhi | 2 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/002.mp3 | 206 | 7237.15 | whole file | decoded |
| 598 | library | Abdullah Basfar | 2 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/002.mp3 | 206 | 7151.34 | whole file | decoded |
| 599 | library | Abdulaziz Al-Zahrani | 2 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/002.mp3 | 206 | 7749.56 | whole file | decoded |
| 600 | library | Abdul Basit Abdus Samad | 6 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/006.mp3 | 206 | 4860.11 | whole file | decoded |
| 601 | library | Salman Al-Otaibi | 2 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/002.mp3 | 206 | 7658.95 | whole file | decoded |
| 602 | library | Wadee Al-Yamani | 2 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/002.mp3 | 206 | 8332.12 | whole file | decoded |
| 603 | library | Yasser Al-Qurashi | 2 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/002.mp3 | 206 | 7708.46 | whole file | decoded |
| 604 | library | Salah Bukhatir | 2 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/002.mp3 | 206 | 6819.96 | whole file | decoded |
| 605 | library | Abdul Rahman Al-Sudais | 6 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/006.mp3 | 206 | 2905.29 | whole file | decoded |
| 606 | library | Mahmoud Khalil Al-Husary | 6 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/006.mp3 | 206 | 6276.27 | whole file | decoded |
| 607 | library | Muhammad Siddiq Al-Minshawi | 6 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/006.mp3 | 206 | 4001.65 | whole file | decoded |
| 608 | library | Muhammad Ayyub | 6 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/006.mp3 | 206 | 4887.14 | whole file | decoded |
| 609 | library | Omar Hisham Al-Arabi | 114 | https://ia601807.us.archive.org/23/items/quran-by-omar-hisham-al-arabi/114%20surah_an_nas_tarteel.mp3 | 206 | 40.13 | whole file | decoded |
| 610 | library | Saud Al-Shuraim | 6 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/006.mp3 | 206 | 2588.17 | whole file | decoded |
| 611 | library | Ali Jaber | 6 | https://cdn.mp3quran.net/audio/ali-jaber/r1/006.mp3 | 206 | 3577.03 | whole file | decoded |
| 612 | library | Yasser Al-Dosari | 6 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/006.mp3 | 206 | 3622.71 | whole file | decoded |
| 613 | library | Mishary Rashid Alafasy | 6 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/006.mp3 | 206 | 4335.41 | whole file | decoded |
| 614 | library | Mustafa Ismail | 6 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/006.mp3 | 206 | 3540.04 | whole file | decoded |
| 615 | library | Maher Al-Muaiqly | 6 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/006.mp3 | 206 | 3015.09 | whole file | decoded |
| 616 | library | Fares Abbad | 6 | https://cdn.mp3quran.net/audio/fares-abbad/r1/006.mp3 | 206 | 3105.33 | whole file | decoded |
| 617 | library | Idris Abkar | 6 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/006.mp3 | 206 | 4057.5 | whole file | decoded |
| 618 | library | Nasser Al-Qatami | 6 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/006.mp3 | 206 | 3755.47 | whole file | decoded |
| 619 | library | Muhammad Rifaat | 55 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/055.mp3 | 206 | 1745.72 | whole file | decoded |
| 620 | library | Muhammad Jibreel | 6 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/006.mp3 | 206 | 3783.17 | whole file | decoded |
| 621 | library | Ahmed Naina | 6 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/006.mp3 | 206 | 4073.18 | whole file | decoded |
| 622 | library | Khalid Al-Jalil | 6 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/006.mp3 | 206 | 3212.25 | whole file | decoded |
| 623 | library | Mahmoud Ali Al-Banna | 6 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/006.mp3 | 206 | 3768.08 | whole file | decoded |
| 624 | library | Bandar Baleela | 6 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/006.mp3 | 206 | 3322.88 | whole file | decoded |
| 625 | library | Salah Al-Budair | 6 | https://cdn.mp3quran.net/audio/salah-budair/r1/006.mp3 | 206 | 2965.61 | whole file | decoded |
| 626 | library | Adil Al-Kalbani | 6 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/006.mp3 | 206 | 2971.46 | whole file | decoded |
| 627 | library | Abdullah Awad Al-Juhany | 6 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/006.mp3 | 206 | 4346.17 | whole file | decoded |
| 628 | library | Ibrahim Al-Akhdar | 6 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/006.mp3 | 206 | 4640.81 | whole file | decoded |
| 629 | library | Ali Al-Hudhaifi | 6 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/006.mp3 | 206 | 4247.97 | whole file | decoded |
| 630 | library | Ahmed Al-Ajmi | 6 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/006.mp3 | 206 | 3426.44 | whole file | decoded |
| 631 | library | Hazza Al-Balushi | 18 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/018.mp3 | 206 | 1949.76 | whole file | decoded |
| 632 | library | Abu Bakr Al-Shatri | 6 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/006.mp3 | 206 | 3502.29 | whole file | decoded |
| 633 | library | Muhammad Al-Luhaidan | 6 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/006.mp3 | 206 | 3707.09 | whole file | decoded |
| 634 | library | Hani Al-Rifai | 6 | https://cdn.mp3quran.net/audio/hani-rifai/r1/006.mp3 | 206 | 3586.06 | whole file | decoded |
| 635 | library | Tawfiq Al-Sayegh | 6 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/006.mp3 | 206 | 3727.26 | whole file | decoded |
| 636 | library | Khalid Al-Qahtani | 6 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/006.mp3 | 206 | 3571.96 | whole file | decoded |
| 637 | library | Raad Al-Kurdi | 6 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/006.mp3 | 206 | 5020.87 | whole file | decoded |
| 638 | library | Islam Sobhi | 6 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/006.mp3 | 206 | 3544.2 | whole file | decoded |
| 639 | library | Ahmed Al-Nufais | 6 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/006.mp3 | 206 | 4252.94 | whole file | decoded |
| 640 | library | Salah Bukhatir | 6 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/006.mp3 | 206 | 3139.21 | whole file | decoded |
| 641 | library | Mansour Al-Salimi | 6 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/006.mp3 | 206 | 4126.04 | whole file | decoded |
| 642 | library | Abdullah Basfar | 6 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/006.mp3 | 206 | 3685 | whole file | decoded |
| 643 | library | Abdulaziz Al-Zahrani | 6 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/006.mp3 | 206 | 5046.05 | whole file | decoded |
| 644 | library | Wadee Al-Yamani | 6 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/006.mp3 | 206 | 3991.43 | whole file | decoded |
| 645 | library | Salman Al-Otaibi | 36 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/036.mp3 | 206 | 920.67 | whole file | decoded |
| 646 | library | Abdul Basit Abdus Samad | 7 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/007.mp3 | 206 | 5703.14 | whole file | decoded |
| 647 | library | Yasser Al-Qurashi | 6 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/006.mp3 | 206 | 3959.15 | whole file | decoded |
| 648 | library | Saad Al-Ghamdi | 6 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/006.mp3 | 206 | 3336.1 | whole file | decoded |
| 649 | library | Omar Hisham Al-Arabi | 109 | https://ia601807.us.archive.org/23/items/quran-by-omar-hisham-al-arabi/109%20surah_al_kafirun_tarteel.mp3 | 206 | 29.42 | whole file | decoded |
| 650 | library | Abdul Rahman Al-Sudais | 7 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/007.mp3 | 206 | 3287.8 | whole file | decoded |
| 651 | library | Mahmoud Khalil Al-Husary | 7 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/007.mp3 | 206 | 6476.18 | whole file | decoded |
| 652 | library | Muhammad Ayyub | 7 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/007.mp3 | 206 | 5124.41 | whole file | decoded |
| 653 | library | Mustafa Ismail | 7 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/007.mp3 | 206 | 4407.07 | whole file | decoded |
| 654 | library | Saud Al-Shuraim | 7 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/007.mp3 | 206 | 2894.01 | whole file | decoded |
| 655 | library | Mishary Rashid Alafasy | 7 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/007.mp3 | 206 | 4972.64 | whole file | decoded |
| 656 | library | Muhammad Siddiq Al-Minshawi | 7 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/007.mp3 | 206 | 4370.06 | whole file | decoded |
| 657 | library | Saad Al-Ghamdi | 7 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/007.mp3 | 206 | 3856.12 | whole file | decoded |
| 658 | library | Ali Jaber | 7 | https://cdn.mp3quran.net/audio/ali-jaber/r1/007.mp3 | 206 | 3907.6 | whole file | decoded |
| 659 | library | Maher Al-Muaiqly | 7 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/007.mp3 | 206 | 3521.09 | whole file | decoded |
| 660 | library | Nasser Al-Qatami | 7 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/007.mp3 | 206 | 3949.98 | whole file | decoded |
| 661 | library | Khalid Al-Jalil | 7 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/007.mp3 | 206 | 3532.38 | whole file | decoded |
| 662 | library | Yasser Al-Dosari | 7 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/007.mp3 | 206 | 4260.34 | whole file | decoded |
| 663 | library | Idris Abkar | 7 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/007.mp3 | 206 | 4644.81 | whole file | decoded |
| 664 | library | Fares Abbad | 7 | https://cdn.mp3quran.net/audio/fares-abbad/r1/007.mp3 | 206 | 3486.72 | whole file | decoded |
| 665 | library | Muhammad Rifaat | 89 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/089.mp3 | 206 | 726.36 | whole file | decoded |
| 666 | library | Mahmoud Ali Al-Banna | 7 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/007.mp3 | 206 | 4107.08 | whole file | decoded |
| 667 | library | Bandar Baleela | 7 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/007.mp3 | 206 | 3588.28 | whole file | decoded |
| 668 | library | Ali Al-Hudhaifi | 7 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/007.mp3 | 206 | 4625.94 | whole file | decoded |
| 669 | library | Abdullah Awad Al-Juhany | 7 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/007.mp3 | 206 | 3521.51 | whole file | decoded |
| 670 | library | Ahmed Naina | 7 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/007.mp3 | 206 | 4427.66 | whole file | decoded |
| 671 | library | Salah Al-Budair | 7 | https://cdn.mp3quran.net/audio/salah-budair/r1/007.mp3 | 206 | 3172.58 | whole file | decoded |
| 672 | library | Muhammad Jibreel | 7 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/007.mp3 | 206 | 3968.92 | whole file | decoded |
| 673 | library | Ibrahim Al-Akhdar | 7 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/007.mp3 | 206 | 5095.36 | whole file | decoded |
| 674 | library | Abu Bakr Al-Shatri | 7 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/007.mp3 | 206 | 4053.68 | whole file | decoded |
| 675 | library | Hazza Al-Balushi | 36 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/036.mp3 | 206 | 913.04 | whole file | decoded |
| 676 | library | Ahmed Al-Ajmi | 7 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/007.mp3 | 206 | 3587.19 | whole file | decoded |
| 677 | library | Hani Al-Rifai | 7 | https://cdn.mp3quran.net/audio/hani-rifai/r1/007.mp3 | 206 | 4019.07 | whole file | decoded |
| 678 | library | Tawfiq Al-Sayegh | 7 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/007.mp3 | 206 | 4201.67 | whole file | decoded |
| 679 | library | Muhammad Al-Luhaidan | 7 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/007.mp3 | 206 | 4025.05 | whole file | decoded |
| 680 | library | Adil Al-Kalbani | 7 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/007.mp3 | 206 | 3377.66 | whole file | decoded |
| 681 | library | Raad Al-Kurdi | 7 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/007.mp3 | 206 | 5656.03 | whole file | decoded |
| 682 | library | Khalid Al-Qahtani | 7 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/007.mp3 | 206 | 3892.98 | whole file | decoded |
| 683 | library | Islam Sobhi | 7 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/007.mp3 | 206 | 3823.21 | whole file | decoded |
| 684 | library | Ahmed Al-Nufais | 7 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/007.mp3 | 206 | 4776.49 | whole file | decoded |
| 685 | library | Mansour Al-Salimi | 7 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/007.mp3 | 206 | 4518.79 | whole file | decoded |
| 686 | library | Abdullah Basfar | 7 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/007.mp3 | 206 | 4024.33 | whole file | decoded |
| 687 | library | Salah Bukhatir | 7 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/007.mp3 | 206 | 3774.77 | whole file | decoded |
| 688 | library | Abdulaziz Al-Zahrani | 7 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/007.mp3 | 206 | 5327.33 | whole file | decoded |
| 689 | library | Salman Al-Otaibi | 55 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/055.mp3 | 206 | 537.16 | whole file | decoded |
| 690 | library | Wadee Al-Yamani | 7 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/007.mp3 | 206 | 4305.82 | whole file | decoded |
| 691 | library | Abdul Basit Abdus Samad | 18 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/018.mp3 | 206 | 2332.09 | whole file | decoded |
| 692 | library | Yasser Al-Qurashi | 7 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/007.mp3 | 206 | 4464.99 | whole file | decoded |
| 693 | library | Mahmoud Khalil Al-Husary | 18 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/018.mp3 | 206 | 2869.35 | whole file | decoded |
| 694 | library | Abdul Rahman Al-Sudais | 18 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/018.mp3 | 206 | 1486.73 | whole file | decoded |
| 695 | library | Muhammad Siddiq Al-Minshawi | 18 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/018.mp3 | 206 | 2102.34 | whole file | decoded |
| 696 | library | Saud Al-Shuraim | 18 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/018.mp3 | 206 | 1286.02 | whole file | decoded |
| 697 | library | Mustafa Ismail | 18 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/018.mp3 | 206 | 2357.64 | whole file | decoded |
| 698 | library | Omar Hisham Al-Arabi | 110 | https://ia601807.us.archive.org/23/items/quran-by-omar-hisham-al-arabi/110%20surah_an_nasr_tarteel.mp3 | 206 | 25.66 | whole file | decoded |
| 699 | library | Muhammad Ayyub | 18 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/018.mp3 | 206 | 1976.48 | whole file | decoded |
| 700 | library | Yasser Al-Dosari | 18 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/018.mp3 | 206 | 1743.52 | whole file | decoded |
| 701 | library | Mishary Rashid Alafasy | 18 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/018.mp3 | 206 | 1995.73 | whole file | decoded |
| 702 | library | Maher Al-Muaiqly | 18 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/018.mp3 | 206 | 1393.07 | whole file | decoded |
| 703 | library | Saad Al-Ghamdi | 18 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/018.mp3 | 206 | 1758.09 | whole file | decoded |
| 704 | library | Ali Jaber | 18 | https://cdn.mp3quran.net/audio/ali-jaber/r1/018.mp3 | 206 | 1740.02 | whole file | decoded |
| 705 | library | Nasser Al-Qatami | 18 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/018.mp3 | 206 | 1847.28 | whole file | decoded |
| 706 | library | Fares Abbad | 18 | https://cdn.mp3quran.net/audio/fares-abbad/r1/018.mp3 | 206 | 1628.84 | whole file | decoded |
| 707 | library | Mahmoud Ali Al-Banna | 18 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/018.mp3 | 206 | 2063.07 | whole file | decoded |
| 708 | library | Muhammad Rifaat | 75 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/075.mp3 | 206 | 814.48 | whole file | decoded |
| 709 | library | Muhammad Jibreel | 18 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/018.mp3 | 206 | 1767.01 | whole file | decoded |
| 710 | library | Bandar Baleela | 18 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/018.mp3 | 206 | 1451.76 | whole file | decoded |
| 711 | library | Idris Abkar | 18 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/018.mp3 | 206 | 2212 | whole file | decoded |
| 712 | library | Ahmed Naina | 18 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/018.mp3 | 206 | 2149.62 | whole file | decoded |
| 713 | library | Khalid Al-Jalil | 18 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/018.mp3 | 206 | 1807.68 | whole file | decoded |
| 714 | library | Abdullah Awad Al-Juhany | 18 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/018.mp3 | 206 | 1261.52 | whole file | decoded |
| 715 | library | Ali Al-Hudhaifi | 18 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/018.mp3 | 206 | 1893.5 | whole file | decoded |
| 716 | library | Ibrahim Al-Akhdar | 18 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/018.mp3 | 206 | 2262.15 | whole file | decoded |
| 717 | library | Ahmed Al-Ajmi | 18 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/018.mp3 | 206 | 1622.32 | whole file | decoded |
| 718 | library | Adil Al-Kalbani | 18 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/018.mp3 | 206 | 1442.6 | whole file | decoded |
| 719 | library | Hani Al-Rifai | 18 | https://cdn.mp3quran.net/audio/hani-rifai/r1/018.mp3 | 206 | 1729.07 | whole file | decoded |
| 720 | library | Abu Bakr Al-Shatri | 18 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/018.mp3 | 206 | 1830.69 | whole file | decoded |
| 721 | library | Salah Al-Budair | 18 | https://cdn.mp3quran.net/audio/salah-budair/r1/018.mp3 | 206 | 1459.8 | whole file | decoded |
| 722 | library | Hazza Al-Balushi | 55 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/055.mp3 | 206 | 528.8 | whole file | decoded |
| 723 | library | Muhammad Al-Luhaidan | 18 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/018.mp3 | 206 | 1788.34 | whole file | decoded |
| 724 | library | Tawfiq Al-Sayegh | 18 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/018.mp3 | 206 | 1746.16 | whole file | decoded |
| 725 | library | Islam Sobhi | 18 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/018.mp3 | 206 | 1903.26 | whole file | decoded |
| 726 | library | Mansour Al-Salimi | 18 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/018.mp3 | 206 | 1854.82 | whole file | decoded |
| 727 | library | Khalid Al-Qahtani | 18 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/018.mp3 | 206 | 1737.98 | whole file | decoded |
| 728 | library | Raad Al-Kurdi | 18 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/018.mp3 | 206 | 2257.63 | whole file | decoded |
| 729 | library | Salah Bukhatir | 18 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/018.mp3 | 206 | 1557.45 | whole file | decoded |
| 730 | library | Wadee Al-Yamani | 18 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/018.mp3 | 206 | 2008.01 | whole file | decoded |
| 731 | library | Abdul Basit Abdus Samad | 36 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/036.mp3 | 206 | 872.1 | whole file | decoded |
| 732 | library | Yasser Al-Qurashi | 18 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/018.mp3 | 206 | 1917.58 | whole file | decoded |
| 733 | library | Salman Al-Otaibi | 67 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/067.mp3 | 206 | 323.14 | whole file | decoded |
| 734 | library | Abdullah Basfar | 18 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/018.mp3 | 206 | 1798.59 | whole file | decoded |
| 735 | library | Muhammad Siddiq Al-Minshawi | 36 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/036.mp3 | 206 | 952.67 | whole file | decoded |
| 736 | library | Abdul Rahman Al-Sudais | 36 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/036.mp3 | 206 | 794.49 | whole file | decoded |
| 737 | library | Ahmed Al-Nufais | 18 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/018.mp3 | 206 | 1977.73 | whole file | decoded |
| 738 | library | Abdulaziz Al-Zahrani | 18 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/018.mp3 | 206 | 2078.07 | whole file | decoded |
| 739 | library | Muhammad Ayyub | 36 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/036.mp3 | 206 | 1065.43 | whole file | decoded |
| 740 | library | Mahmoud Khalil Al-Husary | 36 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/036.mp3 | 206 | 1430.63 | whole file | decoded |
| 741 | library | Mustafa Ismail | 36 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/036.mp3 | 206 | 1012.07 | whole file | decoded |
| 742 | library | Saad Al-Ghamdi | 36 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/036.mp3 | 206 | 791.09 | whole file | decoded |
| 743 | library | Mishary Rashid Alafasy | 36 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/036.mp3 | 206 | 1059.81 | whole file | decoded |
| 744 | library | Nasser Al-Qatami | 36 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/036.mp3 | 206 | 966.79 | whole file | decoded |
| 745 | library | Khalid Al-Jalil | 36 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/036.mp3 | 206 | 808.54 | whole file | decoded |
| 746 | library | Yasser Al-Dosari | 36 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/036.mp3 | 206 | 915.96 | whole file | decoded |
| 747 | library | Fares Abbad | 36 | https://cdn.mp3quran.net/audio/fares-abbad/r1/036.mp3 | 206 | 820.64 | whole file | decoded |
| 748 | library | Saud Al-Shuraim | 36 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/036.mp3 | 206 | 617.2 | whole file | decoded |
| 749 | library | Idris Abkar | 36 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/036.mp3 | 206 | 1060.21 | whole file | decoded |
| 750 | library | Muhammad Rifaat | 12 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/012.mp3 | 206 | 2916.19 | whole file | decoded |
| 751 | library | Muhammad Jibreel | 36 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/036.mp3 | 206 | 920.82 | whole file | decoded |
| 752 | library | Ahmed Naina | 36 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/036.mp3 | 206 | 1130.22 | whole file | decoded |
| 753 | library | Bandar Baleela | 36 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/036.mp3 | 206 | 1098.08 | whole file | decoded |
| 754 | library | Abdullah Awad Al-Juhany | 36 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/036.mp3 | 206 | 713.85 | whole file | decoded |
| 755 | library | Ali Al-Hudhaifi | 36 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/036.mp3 | 206 | 1056.54 | whole file | decoded |
| 756 | library | Mahmoud Ali Al-Banna | 36 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/036.mp3 | 206 | 859.06 | whole file | decoded |
| 757 | library | Salah Al-Budair | 36 | https://cdn.mp3quran.net/audio/salah-budair/r1/036.mp3 | 206 | 841.2 | whole file | decoded |
| 758 | library | Adil Al-Kalbani | 36 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/036.mp3 | 206 | 724.2 | whole file | decoded |
| 759 | library | Ahmed Al-Ajmi | 36 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/036.mp3 | 206 | 807.24 | whole file | decoded |
| 760 | library | Ali Jaber | 36 | https://cdn.mp3quran.net/audio/ali-jaber/r1/036.mp3 | 206 | 779.36 | whole file | decoded |
| 761 | library | Ibrahim Al-Akhdar | 36 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/036.mp3 | 206 | 1241.26 | whole file | decoded |
| 762 | library | Hazza Al-Balushi | 67 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/067.mp3 | 206 | 388.11 | whole file | decoded |
| 763 | library | Hani Al-Rifai | 36 | https://cdn.mp3quran.net/audio/hani-rifai/r1/036.mp3 | 206 | 864.08 | whole file | decoded |
| 764 | library | Abu Bakr Al-Shatri | 36 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/036.mp3 | 206 | 776.33 | whole file | decoded |
| 765 | library | Muhammad Al-Luhaidan | 36 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/036.mp3 | 206 | 861.6 | whole file | decoded |
| 766 | library | Raad Al-Kurdi | 36 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/036.mp3 | 206 | 729.52 | whole file | decoded |
| 767 | library | Tawfiq Al-Sayegh | 36 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/036.mp3 | 206 | 852.51 | whole file | decoded |
| 768 | library | Islam Sobhi | 36 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/036.mp3 | 206 | 980.12 | whole file | decoded |
| 769 | library | Mansour Al-Salimi | 36 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/036.mp3 | 206 | 1092.68 | whole file | decoded |
| 770 | library | Khalid Al-Qahtani | 36 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/036.mp3 | 206 | 1309.54 | whole file | decoded |
| 771 | library | Salah Bukhatir | 36 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/036.mp3 | 206 | 779.73 | whole file | decoded |
| 772 | library | Abdullah Basfar | 36 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/036.mp3 | 206 | 843.76 | whole file | decoded |
| 773 | library | Salman Al-Otaibi | 23 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/023.mp3 | 206 | 1484.63 | whole file | decoded |
| 774 | library | Ahmed Al-Nufais | 36 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/036.mp3 | 206 | 1226.61 | whole file | decoded |
| 775 | library | Wadee Al-Yamani | 36 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/036.mp3 | 206 | 993.99 | whole file | decoded |
| 776 | library | Yasser Al-Qurashi | 36 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/036.mp3 | 206 | 1008.8 | whole file | decoded |
| 777 | library | Abdulaziz Al-Zahrani | 36 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/036.mp3 | 206 | 1182.48 | whole file | decoded |
| 778 | library | Abdul Basit Abdus Samad | 55 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/055.mp3 | 206 | 619.08 | whole file | decoded |
| 779 | library | Abdul Rahman Al-Sudais | 55 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/055.mp3 | 206 | 511.84 | whole file | decoded |
| 780 | library | Mustafa Ismail | 55 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/055.mp3 | 206 | 612.76 | whole file | decoded |
| 781 | library | Mahmoud Khalil Al-Husary | 55 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/055.mp3 | 206 | 1029.65 | whole file | decoded |
| 782 | library | Muhammad Siddiq Al-Minshawi | 55 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/055.mp3 | 206 | 532.12 | whole file | decoded |
| 783 | library | Muhammad Ayyub | 55 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/055.mp3 | 206 | 762.51 | whole file | decoded |
| 784 | library | Ali Jaber | 55 | https://cdn.mp3quran.net/audio/ali-jaber/r1/055.mp3 | 206 | 536.01 | whole file | decoded |
| 785 | library | Yasser Al-Dosari | 55 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/055.mp3 | 206 | 530.02 | whole file | decoded |
| 786 | library | Maher Al-Muaiqly | 55 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/055.mp3 | 206 | 440.1 | whole file | decoded |
| 787 | library | Mishary Rashid Alafasy | 55 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/055.mp3 | 206 | 679.13 | whole file | decoded |
| 788 | library | Saad Al-Ghamdi | 55 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/055.mp3 | 206 | 513.12 | whole file | decoded |
| 789 | library | Nasser Al-Qatami | 55 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/055.mp3 | 206 | 563.17 | whole file | decoded |
| 790 | library | Fares Abbad | 55 | https://cdn.mp3quran.net/audio/fares-abbad/r1/055.mp3 | 206 | 488.25 | whole file | decoded |
| 791 | library | Idris Abkar | 55 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/055.mp3 | 206 | 607.35 | whole file | decoded |
| 792 | library | Khalid Al-Jalil | 55 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/055.mp3 | 206 | 467.33 | whole file | decoded |
| 793 | library | Muhammad Rifaat | 19 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/019.mp3 | 206 | 2352.44 | whole file | decoded |
| 794 | library | Muhammad Jibreel | 55 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/055.mp3 | 206 | 498.89 | whole file | decoded |
| 795 | library | Mahmoud Ali Al-Banna | 55 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/055.mp3 | 206 | 514.06 | whole file | decoded |
| 796 | library | Ahmed Naina | 55 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/055.mp3 | 206 | 690.42 | whole file | decoded |
| 797 | library | Ali Al-Hudhaifi | 55 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/055.mp3 | 206 | 727.26 | whole file | decoded |
| 798 | library | Bandar Baleela | 55 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/055.mp3 | 206 | 398.5 | whole file | decoded |
| 799 | library | Ibrahim Al-Akhdar | 55 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/055.mp3 | 206 | 745.48 | whole file | decoded |
| 800 | library | Abdullah Awad Al-Juhany | 55 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/055.mp3 | 206 | 393.96 | whole file | decoded |
| 801 | library | Salah Al-Budair | 55 | https://cdn.mp3quran.net/audio/salah-budair/r1/055.mp3 | 206 | 509.35 | whole file | decoded |
| 802 | library | Maher Al-Muaiqly | 36 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/036.mp3 | 206 | 697.09 | whole file | decoded |
| 803 | library | Hazza Al-Balushi | 19 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/019.mp3 | 206 | 1097.36 | whole file | decoded |
| 804 | library | Adil Al-Kalbani | 55 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/055.mp3 | 206 | 452.45 | whole file | decoded |
| 805 | library | Abu Bakr Al-Shatri | 55 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/055.mp3 | 206 | 501.16 | whole file | decoded |
| 806 | library | Muhammad Al-Luhaidan | 55 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/055.mp3 | 206 | 522.37 | whole file | decoded |
| 807 | library | Ahmed Al-Ajmi | 55 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/055.mp3 | 206 | 478.13 | whole file | decoded |
| 808 | library | Hani Al-Rifai | 55 | https://cdn.mp3quran.net/audio/hani-rifai/r1/055.mp3 | 206 | 534.07 | whole file | decoded |
| 809 | library | Tawfiq Al-Sayegh | 55 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/055.mp3 | 206 | 511.32 | whole file | decoded |
| 810 | library | Saud Al-Shuraim | 55 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/055.mp3 | 206 | 375.13 | whole file | decoded |
| 811 | library | Ahmed Al-Nufais | 55 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/055.mp3 | 206 | 622.34 | whole file | decoded |
| 812 | library | Mansour Al-Salimi | 55 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/055.mp3 | 206 | 599.12 | whole file | decoded |
| 813 | library | Khalid Al-Qahtani | 55 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/055.mp3 | 206 | 631.25 | whole file | decoded |
| 814 | library | Salah Bukhatir | 55 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/055.mp3 | 206 | 542.88 | whole file | decoded |
| 815 | library | Islam Sobhi | 55 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/055.mp3 | 206 | 640.15 | whole file | decoded |
| 816 | library | Abdullah Basfar | 55 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/055.mp3 | 206 | 546.93 | whole file | decoded |
| 817 | library | Abdulaziz Al-Zahrani | 55 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/055.mp3 | 206 | 659.25 | whole file | decoded |
| 818 | library | Salman Al-Otaibi | 19 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/019.mp3 | 206 | 1028.53 | whole file | decoded |
| 819 | library | Wadee Al-Yamani | 55 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/055.mp3 | 206 | 701.62 | whole file | decoded |
| 820 | library | Raad Al-Kurdi | 55 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/055.mp3 | 206 | 621.58 | whole file | decoded |
| 821 | library | Abdul Basit Abdus Samad | 67 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/067.mp3 | 206 | 494.11 | whole file | decoded |
| 822 | library | Abdul Rahman Al-Sudais | 67 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/067.mp3 | 206 | 319.56 | whole file | decoded |
| 823 | library | Muhammad Siddiq Al-Minshawi | 67 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/067.mp3 | 206 | 416.53 | whole file | decoded |
| 824 | library | Yasser Al-Qurashi | 55 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/055.mp3 | 206 | 608.37 | whole file | decoded |
| 825 | library | Mustafa Ismail | 67 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/067.mp3 | 206 | 377.95 | whole file | decoded |
| 826 | library | Muhammad Ayyub | 67 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/067.mp3 | 206 | 445.94 | whole file | decoded |
| 827 | library | Saud Al-Shuraim | 67 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/067.mp3 | 206 | 273.07 | whole file | decoded |
| 828 | library | Ali Jaber | 67 | https://cdn.mp3quran.net/audio/ali-jaber/r1/067.mp3 | 206 | 373 | whole file | decoded |
| 829 | library | Yasser Al-Dosari | 67 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/067.mp3 | 206 | 382.82 | whole file | decoded |
| 830 | library | Saad Al-Ghamdi | 67 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/067.mp3 | 206 | 386.09 | whole file | decoded |
| 831 | library | Mishary Rashid Alafasy | 67 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/067.mp3 | 206 | 455.44 | whole file | decoded |
| 832 | library | Fares Abbad | 67 | https://cdn.mp3quran.net/audio/fares-abbad/r1/067.mp3 | 206 | 344.61 | whole file | decoded |
| 833 | library | Idris Abkar | 67 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/067.mp3 | 206 | 385.25 | whole file | decoded |
| 834 | library | Nasser Al-Qatami | 67 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/067.mp3 | 206 | 409.36 | whole file | decoded |
| 835 | library | Mahmoud Khalil Al-Husary | 67 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/067.mp3 | 206 | 673.13 | whole file | decoded |
| 836 | library | Muhammad Rifaat | 20 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/020.mp3 | 206 | 2489.37 | whole file | decoded |
| 837 | library | Khalid Al-Jalil | 67 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/067.mp3 | 206 | 360.12 | whole file | decoded |
| 838 | library | Ali Al-Hudhaifi | 67 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/067.mp3 | 206 | 502.29 | whole file | decoded |
| 839 | library | Maher Al-Muaiqly | 67 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/067.mp3 | 206 | 326.1 | whole file | decoded |
| 840 | library | Muhammad Jibreel | 67 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/067.mp3 | 206 | 369.48 | whole file | decoded |
| 841 | library | Ahmed Naina | 67 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/067.mp3 | 206 | 402.61 | whole file | decoded |
| 842 | library | Bandar Baleela | 67 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/067.mp3 | 206 | 405.47 | whole file | decoded |
| 843 | library | Salah Al-Budair | 67 | https://cdn.mp3quran.net/audio/salah-budair/r1/067.mp3 | 206 | 334.63 | whole file | decoded |
| 844 | library | Abdullah Awad Al-Juhany | 67 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/067.mp3 | 206 | 300.82 | whole file | decoded |
| 845 | library | Ibrahim Al-Akhdar | 67 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/067.mp3 | 206 | 502.3 | whole file | decoded |
| 846 | library | Ahmed Al-Ajmi | 67 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/067.mp3 | 206 | 476.95 | whole file | decoded |
| 847 | library | Abu Bakr Al-Shatri | 67 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/067.mp3 | 206 | 390.24 | whole file | decoded |
| 848 | library | Adil Al-Kalbani | 67 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/067.mp3 | 206 | 326.8 | whole file | decoded |
| 849 | library | Muhammad Al-Luhaidan | 67 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/067.mp3 | 206 | 356.88 | whole file | decoded |
| 850 | library | Mahmoud Ali Al-Banna | 67 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/067.mp3 | 206 | 400.06 | whole file | decoded |
| 851 | library | Tawfiq Al-Sayegh | 67 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/067.mp3 | 206 | 372.72 | whole file | decoded |
| 852 | library | Hazza Al-Balushi | 12 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/012.mp3 | 206 | 2007.2 | whole file | decoded |
| 853 | library | Hani Al-Rifai | 67 | https://cdn.mp3quran.net/audio/hani-rifai/r1/067.mp3 | 206 | 364.07 | whole file | decoded |
| 854 | library | Ahmed Al-Nufais | 67 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/067.mp3 | 206 | 526.79 | whole file | decoded |
| 855 | library | Khalid Al-Qahtani | 67 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/067.mp3 | 206 | 399.23 | whole file | decoded |
| 856 | library | Raad Al-Kurdi | 67 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/067.mp3 | 206 | 383.24 | whole file | decoded |
| 857 | library | Mansour Al-Salimi | 67 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/067.mp3 | 206 | 433.42 | whole file | decoded |
| 858 | library | Abdulaziz Al-Zahrani | 67 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/067.mp3 | 206 | 479.79 | whole file | decoded |
| 859 | library | Abdullah Basfar | 67 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/067.mp3 | 206 | 357.78 | whole file | decoded |
| 860 | library | Salah Bukhatir | 67 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/067.mp3 | 206 | 346.51 | whole file | decoded |
| 861 | library | Abdul Basit Abdus Samad | 93 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/093.mp3 | 206 | 64.08 | whole file | decoded |
| 862 | library | Salman Al-Otaibi | 25 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/025.mp3 | 206 | 963.9 | whole file | decoded |
| 863 | library | Wadee Al-Yamani | 67 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/067.mp3 | 206 | 451.47 | whole file | decoded |
| 864 | library | Yasser Al-Qurashi | 67 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/067.mp3 | 206 | 422.93 | whole file | decoded |
| 865 | library | Abdul Rahman Al-Sudais | 89 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/089.mp3 | 206 | 140.25 | whole file | decoded |
| 866 | library | Mahmoud Khalil Al-Husary | 73 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/073.mp3 | 206 | 384.16 | whole file | decoded |
| 867 | library | Islam Sobhi | 67 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/067.mp3 | 206 | 451.91 | whole file | decoded |
| 868 | library | Muhammad Siddiq Al-Minshawi | 68 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/068.mp3 | 206 | 427.68 | whole file | decoded |
| 869 | library | Saud Al-Shuraim | 59 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/059.mp3 | 206 | 359.45 | whole file | decoded |
| 870 | library | Mustafa Ismail | 27 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/027.mp3 | 206 | 1585.07 | whole file | decoded |
| 871 | library | Mishary Rashid Alafasy | 19 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/019.mp3 | 206 | 1282.74 | whole file | decoded |
| 872 | library | Ali Jaber | 14 | https://cdn.mp3quran.net/audio/ali-jaber/r1/014.mp3 | 206 | 1002 | whole file | decoded |
| 873 | library | Maher Al-Muaiqly | 23 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/023.mp3 | 206 | 1104.11 | whole file | decoded |
| 874 | library | Muhammad Ayyub | 24 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/024.mp3 | 206 | 2152.99 | whole file | decoded |
| 875 | library | Yasser Al-Dosari | 25 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/025.mp3 | 206 | 1042.6 | whole file | decoded |
| 876 | library | Saad Al-Ghamdi | 12 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/012.mp3 | 206 | 1937.11 | whole file | decoded |
| 877 | library | Idris Abkar | 20 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/020.mp3 | 206 | 1815.14 | whole file | decoded |
| 878 | library | Fares Abbad | 56 | https://cdn.mp3quran.net/audio/fares-abbad/r1/056.mp3 | 206 | 479.03 | whole file | decoded |
| 879 | library | Khalid Al-Jalil | 40 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/040.mp3 | 206 | 1254.74 | whole file | decoded |
| 880 | library | Nasser Al-Qatami | 75 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/075.mp3 | 206 | 232.39 | whole file | decoded |
| 881 | library | Bandar Baleela | 49 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/049.mp3 | 206 | 448.73 | whole file | decoded |
| 882 | library | Ali Al-Hudhaifi | 3 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/003.mp3 | 206 | 4709.56 | whole file | decoded |
| 883 | library | Ahmed Naina | 3 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/003.mp3 | 206 | 5094.12 | whole file | decoded |
| 884 | library | Mahmoud Ali Al-Banna | 3 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/003.mp3 | 206 | 4455.08 | whole file | decoded |
| 885 | library | Muhammad Jibreel | 21 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/021.mp3 | 206 | 1232.33 | whole file | decoded |
| 886 | library | Ibrahim Al-Akhdar | 49 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/049.mp3 | 206 | 550.45 | whole file | decoded |
| 887 | library | Salah Al-Budair | 39 | https://cdn.mp3quran.net/audio/salah-budair/r1/039.mp3 | 206 | 1201.99 | whole file | decoded |
| 888 | library | Muhammad Rifaat | 56 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/056.mp3 | 206 | 624.86 | whole file | decoded |
| 889 | library | Ahmed Al-Ajmi | 89 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/089.mp3 | 206 | 161.76 | whole file | decoded |
| 890 | library | Abu Bakr Al-Shatri | 94 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/094.mp3 | 206 | 36.7 | whole file | decoded |
| 891 | library | Adil Al-Kalbani | 93 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/093.mp3 | 206 | 49.04 | whole file | decoded |
| 892 | library | Hazza Al-Balushi | 20 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/020.mp3 | 206 | 1684.64 | whole file | decoded |
| 893 | library | Abdullah Awad Al-Juhany | 8 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/008.mp3 | 206 | 1239.52 | whole file | decoded |
| 894 | library | Muhammad Al-Luhaidan | 50 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/050.mp3 | 206 | 438.52 | whole file | decoded |
| 895 | library | Hani Al-Rifai | 3 | https://cdn.mp3quran.net/audio/hani-rifai/r1/003.mp3 | 206 | 4027.06 | whole file | decoded |
| 896 | library | Tawfiq Al-Sayegh | 19 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/019.mp3 | 206 | 1145.5 | whole file | decoded |
| 897 | library | Islam Sobhi | 19 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/019.mp3 | 206 | 1100.13 | whole file | decoded |
| 898 | library | Raad Al-Kurdi | 39 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/039.mp3 | 206 | 1331.36 | whole file | decoded |
| 899 | library | Khalid Al-Qahtani | 3 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/003.mp3 | 206 | 4291.92 | whole file | decoded |
| 900 | library | Ahmed Al-Nufais | 21 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/021.mp3 | 206 | 1918.01 | whole file | decoded |
| 901 | library | Mansour Al-Salimi | 39 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/039.mp3 | 206 | 1600.44 | whole file | decoded |
| 902 | library | Salah Bukhatir | 94 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/094.mp3 | 206 | 28.55 | whole file | decoded |
| 903 | library | Abdullah Basfar | 49 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/049.mp3 | 206 | 431.63 | whole file | decoded |
| 904 | library | Salman Al-Otaibi | 56 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/056.mp3 | 206 | 501.92 | whole file | decoded |
| 905 | library | Abdulaziz Al-Zahrani | 3 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/003.mp3 | 206 | 5362.7 | whole file | decoded |
| 906 | library | Wadee Al-Yamani | 19 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/019.mp3 | 206 | 1225.3 | whole file | decoded |
| 907 | library | Abdul Basit Abdus Samad | 89 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/089.mp3 | 206 | 193.13 | whole file | decoded |
| 908 | library | Yasser Al-Qurashi | 93 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/093.mp3 | 206 | 62.62 | whole file | decoded |
| 909 | library | Mahmoud Khalil Al-Husary | 94 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/094.mp3 | 206 | 63.04 | whole file | decoded |
| 910 | library | Muhammad Siddiq Al-Minshawi | 12 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/012.mp3 | 206 | 2701.07 | whole file | decoded |
| 911 | library | Abdul Rahman Al-Sudais | 59 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/059.mp3 | 206 | 416.78 | whole file | decoded |
| 912 | library | Saud Al-Shuraim | 50 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/050.mp3 | 206 | 318.91 | whole file | decoded |
| 913 | library | Muhammad Ayyub | 23 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/023.mp3 | 206 | 1561.21 | whole file | decoded |
| 914 | library | Mustafa Ismail | 66 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/066.mp3 | 206 | 309.06 | whole file | decoded |
| 915 | library | Yasser Al-Dosari | 89 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/089.mp3 | 206 | 170.19 | whole file | decoded |
| 916 | library | Mishary Rashid Alafasy | 87 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/087.mp3 | 206 | 107.81 | whole file | decoded |
| 917 | library | Nasser Al-Qatami | 20 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/020.mp3 | 206 | 1514.48 | whole file | decoded |
| 918 | library | Maher Al-Muaiqly | 12 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/012.mp3 | 206 | 1799.1 | whole file | decoded |
| 919 | library | Saad Al-Ghamdi | 59 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/059.mp3 | 206 | 504.11 | whole file | decoded |
| 920 | library | Ali Jaber | 39 | https://cdn.mp3quran.net/audio/ali-jaber/r1/039.mp3 | 206 | 1262 | whole file | decoded |
| 921 | library | Idris Abkar | 19 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/019.mp3 | 206 | 1344.91 | whole file | decoded |
| 922 | library | Khalid Al-Jalil | 12 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/012.mp3 | 206 | 2040.5 | whole file | decoded |
| 923 | library | Fares Abbad | 12 | https://cdn.mp3quran.net/audio/fares-abbad/r1/012.mp3 | 206 | 1943.72 | whole file | decoded |
| 924 | library | Bandar Baleela | 25 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/025.mp3 | 206 | 1139.38 | whole file | decoded |
| 925 | library | Mahmoud Ali Al-Banna | 93 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/093.mp3 | 206 | 65.07 | whole file | decoded |
| 926 | library | Muhammad Jibreel | 14 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/014.mp3 | 206 | 1000.97 | whole file | decoded |
| 927 | library | Muhammad Rifaat | 10 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/010.mp3 | 206 | 4965.81 | whole file | decoded |
| 928 | library | Ahmed Naina | 27 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/027.mp3 | 206 | 1602.25 | whole file | decoded |
| 929 | library | Ali Al-Hudhaifi | 23 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/023.mp3 | 206 | 1435.07 | whole file | decoded |
| 930 | library | Abdullah Awad Al-Juhany | 16 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/016.mp3 | 206 | 1561.59 | whole file | decoded |
| 931 | library | Ibrahim Al-Akhdar | 3 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/003.mp3 | 206 | 5476.72 | whole file | decoded |
| 932 | library | Adil Al-Kalbani | 94 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/094.mp3 | 206 | 29.03 | whole file | decoded |
| 933 | library | Salah Al-Budair | 3 | https://cdn.mp3quran.net/audio/salah-budair/r1/003.mp3 | 206 | 3651.26 | whole file | decoded |
| 934 | library | Ahmed Al-Ajmi | 12 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/012.mp3 | 206 | 2134.11 | whole file | decoded |
| 935 | library | Tawfiq Al-Sayegh | 20 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/020.mp3 | 206 | 1495.82 | whole file | decoded |
| 936 | library | Muhammad Al-Luhaidan | 20 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/020.mp3 | 206 | 1406.72 | whole file | decoded |
| 937 | library | Abu Bakr Al-Shatri | 12 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/012.mp3 | 206 | 2285.17 | whole file | decoded |
| 938 | library | Hani Al-Rifai | 59 | https://cdn.mp3quran.net/audio/hani-rifai/r1/059.mp3 | 206 | 541.07 | whole file | decoded |
| 939 | library | Hazza Al-Balushi | 56 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/056.mp3 | 206 | 535.64 | whole file | decoded |
| 940 | library | Islam Sobhi | 12 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/012.mp3 | 206 | 2156.05 | whole file | decoded |
| 941 | library | Khalid Al-Qahtani | 12 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/012.mp3 | 206 | 2170.83 | whole file | decoded |
| 942 | library | Salah Bukhatir | 21 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/021.mp3 | 206 | 1253.75 | whole file | decoded |
| 943 | library | Abdullah Basfar | 24 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/024.mp3 | 206 | 1568.19 | whole file | decoded |
| 944 | library | Mansour Al-Salimi | 89 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/089.mp3 | 206 | 191.5 | whole file | decoded |
| 945 | library | Abdulaziz Al-Zahrani | 89 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/089.mp3 | 206 | 234.66 | whole file | decoded |
| 946 | library | Raad Al-Kurdi | 23 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/023.mp3 | 206 | 1608.53 | whole file | decoded |
| 947 | library | Salman Al-Otaibi | 89 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/089.mp3 | 206 | 242.55 | whole file | decoded |
| 948 | library | Abdul Basit Abdus Samad | 112 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/112.mp3 | 206 | 18.11 | whole file | decoded |
| 949 | library | Yasser Al-Qurashi | 59 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/059.mp3 | 206 | 642.78 | whole file | decoded |
| 950 | library | Wadee Al-Yamani | 23 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/023.mp3 | 206 | 1450.63 | whole file | decoded |
| 951 | library | Abdul Rahman Al-Sudais | 12 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/012.mp3 | 206 | 1737.72 | whole file | decoded |
| 952 | library | Ahmed Al-Nufais | 12 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/012.mp3 | 206 | 2462.72 | whole file | decoded |
| 953 | library | Mahmoud Khalil Al-Husary | 12 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/012.mp3 | 206 | 3429.91 | whole file | decoded |
| 954 | library | Muhammad Ayyub | 12 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/012.mp3 | 206 | 2707.91 | whole file | decoded |
| 955 | library | Mustafa Ismail | 3 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/003.mp3 | 206 | 3868.69 | whole file | decoded |
| 956 | library | Muhammad Siddiq Al-Minshawi | 39 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/039.mp3 | 206 | 1506.33 | whole file | decoded |
| 957 | library | Maher Al-Muaiqly | 19 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/019.mp3 | 206 | 1059.8 | whole file | decoded |
| 958 | library | Ali Jaber | 33 | https://cdn.mp3quran.net/audio/ali-jaber/r1/033.mp3 | 206 | 1445.02 | whole file | decoded |
| 959 | library | Yasser Al-Dosari | 39 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/039.mp3 | 206 | 1384.73 | whole file | decoded |
| 960 | library | Mishary Rashid Alafasy | 12 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/012.mp3 | 206 | 2525 | whole file | decoded |
| 961 | library | Saad Al-Ghamdi | 8 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/008.mp3 | 206 | 1356.09 | whole file | decoded |
| 962 | library | Nasser Al-Qatami | 21 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/021.mp3 | 206 | 1561.08 | whole file | decoded |
| 963 | library | Fares Abbad | 19 | https://cdn.mp3quran.net/audio/fares-abbad/r1/019.mp3 | 206 | 1091.55 | whole file | decoded |
| 964 | library | Saud Al-Shuraim | 75 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/075.mp3 | 206 | 138.56 | whole file | decoded |
| 965 | library | Idris Abkar | 12 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/012.mp3 | 206 | 1941.94 | whole file | decoded |
| 966 | library | Khalid Al-Jalil | 89 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/089.mp3 | 206 | 174.24 | whole file | decoded |
| 967 | library | Mahmoud Ali Al-Banna | 12 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/012.mp3 | 206 | 2074.06 | whole file | decoded |
| 968 | library | Muhammad Rifaat | 11 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/011.mp3 | 206 | 4132.95 | whole file | decoded |
| 969 | library | Muhammad Jibreel | 3 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/003.mp3 | 206 | 4139.21 | whole file | decoded |
| 970 | library | Bandar Baleela | 93 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/093.mp3 | 206 | 78.92 | whole file | decoded |
| 971 | library | Salah Al-Budair | 50 | https://cdn.mp3quran.net/audio/salah-budair/r1/050.mp3 | 206 | 435.6 | whole file | decoded |
| 972 | library | Ahmed Naina | 24 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/024.mp3 | 206 | 1921.13 | whole file | decoded |
| 973 | library | Adil Al-Kalbani | 12 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/012.mp3 | 206 | 1897.84 | whole file | decoded |
| 974 | library | Ibrahim Al-Akhdar | 12 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/012.mp3 | 206 | 2733.89 | whole file | decoded |
| 975 | library | Abdullah Awad Al-Juhany | 12 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/012.mp3 | 206 | 1577.51 | whole file | decoded |
| 976 | library | Muhammad Al-Luhaidan | 14 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/014.mp3 | 206 | 1026.95 | whole file | decoded |
| 977 | library | Ahmed Al-Ajmi | 19 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/019.mp3 | 206 | 1099.08 | whole file | decoded |
| 978 | library | Ali Al-Hudhaifi | 12 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/012.mp3 | 206 | 2380.96 | whole file | decoded |
| 979 | library | Hani Al-Rifai | 25 | https://cdn.mp3quran.net/audio/hani-rifai/r1/025.mp3 | 206 | 1114.07 | whole file | decoded |
| 980 | library | Tawfiq Al-Sayegh | 21 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/021.mp3 | 206 | 1425.32 | whole file | decoded |
| 981 | library | Islam Sobhi | 20 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/020.mp3 | 206 | 1536.82 | whole file | decoded |
| 982 | library | Raad Al-Kurdi | 50 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/050.mp3 | 206 | 569.47 | whole file | decoded |
| 983 | library | Khalid Al-Qahtani | 19 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/019.mp3 | 206 | 1144.53 | whole file | decoded |
| 984 | library | Hazza Al-Balushi | 89 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/089.mp3 | 206 | 168.99 | whole file | decoded |
| 985 | library | Abu Bakr Al-Shatri | 19 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/019.mp3 | 206 | 1112.71 | whole file | decoded |
| 986 | library | Ahmed Al-Nufais | 93 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/093.mp3 | 206 | 55.9 | whole file | decoded |
| 987 | library | Mansour Al-Salimi | 12 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/012.mp3 | 206 | 2261.79 | whole file | decoded |
| 988 | library | Abdullah Basfar | 12 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/012.mp3 | 206 | 2037.35 | whole file | decoded |
| 989 | library | Wadee Al-Yamani | 12 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/012.mp3 | 206 | 2327.67 | whole file | decoded |
| 990 | library | Abdulaziz Al-Zahrani | 12 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/012.mp3 | 206 | 2687.06 | whole file | decoded |
| 991 | library | Abdul Basit Abdus Samad | 12 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/012.mp3 | 206 | 2206.12 | whole file | decoded |
| 992 | library | Salman Al-Otaibi | 93 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/093.mp3 | 206 | 46.85 | whole file | decoded |
| 993 | library | Salah Bukhatir | 12 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/012.mp3 | 206 | 1842.1 | whole file | decoded |
| 994 | library | Abdul Rahman Al-Sudais | 19 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/019.mp3 | 206 | 910.26 | whole file | decoded |
| 995 | library | Yasser Al-Qurashi | 12 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/012.mp3 | 206 | 2265.97 | whole file | decoded |
| 996 | library | Muhammad Ayyub | 19 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/019.mp3 | 206 | 1184.65 | whole file | decoded |
| 997 | library | Muhammad Siddiq Al-Minshawi | 75 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/075.mp3 | 206 | 235.27 | whole file | decoded |
| 998 | library | Mustafa Ismail | 12 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/012.mp3 | 206 | 2668.29 | whole file | decoded |
| 999 | library | Saud Al-Shuraim | 12 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/012.mp3 | 206 | 1511.69 | whole file | decoded |
| 1000 | library | Ali Jaber | 12 | https://cdn.mp3quran.net/audio/ali-jaber/r1/012.mp3 | 206 | 2111.01 | whole file | decoded |
| 1001 | library | Mahmoud Khalil Al-Husary | 19 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/019.mp3 | 206 | 1485.23 | whole file | decoded |
| 1002 | library | Mishary Rashid Alafasy | 20 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/020.mp3 | 206 | 1627.74 | whole file | decoded |
| 1003 | library | Saad Al-Ghamdi | 19 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/019.mp3 | 206 | 1058.09 | whole file | decoded |
| 1004 | library | Maher Al-Muaiqly | 20 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/020.mp3 | 206 | 1429.1 | whole file | decoded |
| 1005 | library | Nasser Al-Qatami | 12 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/012.mp3 | 206 | 2203.85 | whole file | decoded |
| 1006 | library | Yasser Al-Dosari | 50 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/050.mp3 | 206 | 482.64 | whole file | decoded |
| 1007 | library | Idris Abkar | 14 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/014.mp3 | 206 | 1227.83 | whole file | decoded |
| 1008 | library | Khalid Al-Jalil | 39 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/039.mp3 | 206 | 1385.67 | whole file | decoded |
| 1009 | library | Fares Abbad | 20 | https://cdn.mp3quran.net/audio/fares-abbad/r1/020.mp3 | 206 | 1435.9 | whole file | decoded |
| 1010 | library | Muhammad Rifaat | 17 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/017.mp3 | 206 | 2510.48 | whole file | decoded |
| 1011 | library | Bandar Baleela | 12 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/012.mp3 | 206 | 2262.18 | whole file | decoded |
| 1012 | library | Mahmoud Ali Al-Banna | 19 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/019.mp3 | 206 | 1295.07 | whole file | decoded |
| 1013 | library | Muhammad Jibreel | 12 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/012.mp3 | 206 | 2045.84 | whole file | decoded |
| 1014 | library | Salah Al-Budair | 12 | https://cdn.mp3quran.net/audio/salah-budair/r1/012.mp3 | 206 | 1749.31 | whole file | decoded |
| 1015 | library | Abdullah Awad Al-Juhany | 19 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/019.mp3 | 206 | 1444.02 | whole file | decoded |
| 1016 | library | Adil Al-Kalbani | 19 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/019.mp3 | 206 | 844.91 | whole file | decoded |
| 1017 | library | Ibrahim Al-Akhdar | 19 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/019.mp3 | 206 | 1379.81 | whole file | decoded |
| 1018 | library | Ali Al-Hudhaifi | 19 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/019.mp3 | 206 | 1096.07 | whole file | decoded |
| 1019 | library | Ahmed Naina | 59 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/059.mp3 | 206 | 602.68 | whole file | decoded |
| 1020 | library | Abu Bakr Al-Shatri | 20 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/020.mp3 | 206 | 1593.73 | whole file | decoded |
| 1021 | library | Tawfiq Al-Sayegh | 39 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/039.mp3 | 206 | 1318.66 | whole file | decoded |
| 1022 | library | Hani Al-Rifai | 12 | https://cdn.mp3quran.net/audio/hani-rifai/r1/012.mp3 | 206 | 2025.06 | whole file | decoded |
| 1023 | library | Hazza Al-Balushi | 93 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/093.mp3 | 206 | 51.47 | whole file | decoded |
| 1024 | library | Ahmed Al-Ajmi | 20 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/020.mp3 | 206 | 1499.1 | whole file | decoded |
| 1025 | library | Muhammad Al-Luhaidan | 12 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/012.mp3 | 206 | 2328.42 | whole file | decoded |
| 1026 | library | Islam Sobhi | 56 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/056.mp3 | 206 | 640.59 | whole file | decoded |
| 1027 | library | Mansour Al-Salimi | 19 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/019.mp3 | 206 | 1182.22 | whole file | decoded |
| 1028 | library | Khalid Al-Qahtani | 20 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/020.mp3 | 206 | 1437.02 | whole file | decoded |
| 1029 | library | Salah Bukhatir | 19 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/019.mp3 | 206 | 979.17 | whole file | decoded |
| 1030 | library | Abdulaziz Al-Zahrani | 19 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/019.mp3 | 206 | 1711.36 | whole file | decoded |
| 1031 | library | Ahmed Al-Nufais | 19 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/019.mp3 | 206 | 1360.33 | whole file | decoded |
| 1032 | library | Salman Al-Otaibi | 94 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/094.mp3 | 206 | 31.35 | whole file | decoded |
| 1033 | library | Abdullah Basfar | 19 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/019.mp3 | 206 | 1136.54 | whole file | decoded |
| 1034 | library | Yasser Al-Qurashi | 19 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/019.mp3 | 206 | 1097.93 | whole file | decoded |
| 1035 | library | Wadee Al-Yamani | 20 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/020.mp3 | 206 | 1663.19 | whole file | decoded |
| 1036 | library | Abdul Basit Abdus Samad | 19 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/019.mp3 | 206 | 1408.14 | whole file | decoded |
| 1037 | library | Mahmoud Khalil Al-Husary | 20 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/020.mp3 | 206 | 2304.84 | whole file | decoded |
| 1038 | library | Muhammad Siddiq Al-Minshawi | 19 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/019.mp3 | 206 | 1265.22 | whole file | decoded |
| 1039 | library | Abdul Rahman Al-Sudais | 20 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/020.mp3 | 206 | 1223.26 | whole file | decoded |
| 1040 | library | Muhammad Ayyub | 20 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/020.mp3 | 206 | 1795.74 | whole file | decoded |
| 1041 | library | Saud Al-Shuraim | 19 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/019.mp3 | 206 | 770.62 | whole file | decoded |
| 1042 | library | Ali Jaber | 19 | https://cdn.mp3quran.net/audio/ali-jaber/r1/019.mp3 | 206 | 1100.02 | whole file | decoded |
| 1043 | library | Mustafa Ismail | 19 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/019.mp3 | 206 | 1470.65 | whole file | decoded |
| 1044 | library | Raad Al-Kurdi | 12 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/012.mp3 | 206 | 2775.28 | whole file | decoded |
| 1045 | library | Yasser Al-Dosari | 12 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/012.mp3 | 206 | 2131.93 | whole file | decoded |
| 1046 | library | Mishary Rashid Alafasy | 56 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/056.mp3 | 206 | 716.93 | whole file | decoded |
| 1047 | library | Maher Al-Muaiqly | 56 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/056.mp3 | 206 | 484.09 | whole file | decoded |
| 1048 | library | Saad Al-Ghamdi | 20 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/020.mp3 | 206 | 1363.1 | whole file | decoded |
| 1049 | library | Nasser Al-Qatami | 19 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/019.mp3 | 206 | 1218.46 | whole file | decoded |
| 1050 | library | Fares Abbad | 89 | https://cdn.mp3quran.net/audio/fares-abbad/r1/089.mp3 | 206 | 168.65 | whole file | decoded |
| 1051 | library | Khalid Al-Jalil | 19 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/019.mp3 | 206 | 1071.57 | whole file | decoded |
| 1052 | library | Mahmoud Ali Al-Banna | 20 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/020.mp3 | 206 | 1733.07 | whole file | decoded |
| 1053 | library | Idris Abkar | 56 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/056.mp3 | 206 | 645.04 | whole file | decoded |
| 1054 | library | Muhammad Rifaat | 48 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/048.mp3 | 206 | 1761.29 | whole file | decoded |
| 1055 | library | Muhammad Jibreel | 19 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/019.mp3 | 206 | 1039.24 | whole file | decoded |
| 1056 | library | Ali Al-Hudhaifi | 20 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/020.mp3 | 206 | 1718.44 | whole file | decoded |
| 1057 | library | Abdullah Awad Al-Juhany | 20 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/020.mp3 | 206 | 1240.29 | whole file | decoded |
| 1058 | library | Ahmed Naina | 12 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/012.mp3 | 206 | 2768.62 | whole file | decoded |
| 1059 | library | Bandar Baleela | 19 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/019.mp3 | 206 | 1060.81 | whole file | decoded |
| 1060 | library | Ibrahim Al-Akhdar | 20 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/020.mp3 | 206 | 1843.85 | whole file | decoded |
| 1061 | library | Adil Al-Kalbani | 20 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/020.mp3 | 206 | 1182.28 | whole file | decoded |
| 1062 | library | Salah Al-Budair | 19 | https://cdn.mp3quran.net/audio/salah-budair/r1/019.mp3 | 206 | 1050.91 | whole file | decoded |
| 1063 | library | Abu Bakr Al-Shatri | 56 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/056.mp3 | 206 | 471.38 | whole file | decoded |
| 1064 | library | Hani Al-Rifai | 19 | https://cdn.mp3quran.net/audio/hani-rifai/r1/019.mp3 | 206 | 1110.07 | whole file | decoded |
| 1065 | library | Ahmed Al-Ajmi | 56 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/056.mp3 | 206 | 473.14 | whole file | decoded |
| 1066 | library | Muhammad Al-Luhaidan | 19 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/019.mp3 | 206 | 1079.82 | whole file | decoded |
| 1067 | library | Hazza Al-Balushi | 94 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/094.mp3 | 206 | 33.68 | whole file | decoded |
| 1068 | library | Tawfiq Al-Sayegh | 12 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/012.mp3 | 206 | 2001.68 | whole file | decoded |
| 1069 | library | Khalid Al-Qahtani | 56 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/056.mp3 | 206 | 689.84 | whole file | decoded |
| 1070 | library | Islam Sobhi | 89 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/089.mp3 | 206 | 186.34 | whole file | decoded |
| 1071 | library | Raad Al-Kurdi | 19 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/019.mp3 | 206 | 1716.58 | whole file | decoded |
| 1072 | library | Ahmed Al-Nufais | 20 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/020.mp3 | 206 | 1860 | whole file | decoded |
| 1073 | library | Mansour Al-Salimi | 20 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/020.mp3 | 206 | 1597.6 | whole file | decoded |
| 1074 | library | Salah Bukhatir | 20 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/020.mp3 | 206 | 1285.93 | whole file | decoded |
| 1075 | library | Abdulaziz Al-Zahrani | 20 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/020.mp3 | 206 | 2035.28 | whole file | decoded |
| 1076 | library | Abdul Basit Abdus Samad | 20 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/020.mp3 | 206 | 1914.13 | whole file | decoded |
| 1077 | library | Wadee Al-Yamani | 56 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/056.mp3 | 206 | 678.14 | whole file | decoded |
| 1078 | library | Abdullah Basfar | 20 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/020.mp3 | 206 | 1457.56 | whole file | decoded |
| 1079 | library | Salman Al-Otaibi | 97 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/097.mp3 | 206 | 28.51 | whole file | decoded |
| 1080 | library | Abdul Rahman Al-Sudais | 56 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/056.mp3 | 206 | 422.9 | whole file | decoded |
| 1081 | library | Yasser Al-Qurashi | 20 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/020.mp3 | 206 | 1599.07 | whole file | decoded |
| 1082 | library | Mahmoud Khalil Al-Husary | 56 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/056.mp3 | 206 | 995.56 | whole file | decoded |
| 1083 | library | Mustafa Ismail | 20 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/020.mp3 | 206 | 1550.3 | whole file | decoded |
| 1084 | library | Muhammad Siddiq Al-Minshawi | 20 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/020.mp3 | 206 | 1626.65 | whole file | decoded |
| 1085 | library | Mishary Rashid Alafasy | 89 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/089.mp3 | 206 | 212.98 | whole file | decoded |
| 1086 | library | Saud Al-Shuraim | 20 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/020.mp3 | 206 | 1023.15 | whole file | decoded |
| 1087 | library | Ali Jaber | 20 | https://cdn.mp3quran.net/audio/ali-jaber/r1/020.mp3 | 206 | 1433.03 | whole file | decoded |
| 1088 | library | Maher Al-Muaiqly | 89 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/089.mp3 | 206 | 155.1 | whole file | decoded |
| 1089 | library | Yasser Al-Dosari | 19 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/019.mp3 | 206 | 1138.47 | whole file | decoded |
| 1090 | library | Saad Al-Ghamdi | 56 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/056.mp3 | 206 | 505.1 | whole file | decoded |
| 1091 | library | Nasser Al-Qatami | 56 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/056.mp3 | 206 | 534 | whole file | decoded |
| 1092 | library | Muhammad Ayyub | 56 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/056.mp3 | 206 | 782.76 | whole file | decoded |
| 1093 | library | Fares Abbad | 93 | https://cdn.mp3quran.net/audio/fares-abbad/r1/093.mp3 | 206 | 50.02 | whole file | decoded |
| 1094 | library | Idris Abkar | 89 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/089.mp3 | 206 | 155.92 | whole file | decoded |
| 1095 | library | Khalid Al-Jalil | 20 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/020.mp3 | 206 | 1251.19 | whole file | decoded |
| 1096 | library | Mahmoud Ali Al-Banna | 56 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/056.mp3 | 206 | 514.06 | whole file | decoded |
| 1097 | library | Ahmed Naina | 19 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/019.mp3 | 206 | 1417.88 | whole file | decoded |
| 1098 | library | Ali Al-Hudhaifi | 56 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/056.mp3 | 206 | 725.1 | whole file | decoded |
| 1099 | library | Bandar Baleela | 20 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/020.mp3 | 206 | 1606.11 | whole file | decoded |
| 1100 | library | Muhammad Jibreel | 20 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/020.mp3 | 206 | 1434.21 | whole file | decoded |
| 1101 | library | Abdullah Awad Al-Juhany | 56 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/056.mp3 | 206 | 392.37 | whole file | decoded |
| 1102 | library | Muhammad Rifaat | 54 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/054.mp3 | 206 | 1700.79 | whole file | decoded |
| 1103 | library | Salah Al-Budair | 20 | https://cdn.mp3quran.net/audio/salah-budair/r1/020.mp3 | 206 | 1278.07 | whole file | decoded |
| 1104 | library | Adil Al-Kalbani | 56 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/056.mp3 | 206 | 481.84 | whole file | decoded |
| 1105 | library | Ibrahim Al-Akhdar | 56 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/056.mp3 | 206 | 764.39 | whole file | decoded |
| 1106 | library | Hazza Al-Balushi | 97 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/097.mp3 | 206 | 34.41 | whole file | decoded |
| 1107 | library | Ahmed Al-Ajmi | 93 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/093.mp3 | 206 | 47.73 | whole file | decoded |
| 1108 | library | Hani Al-Rifai | 20 | https://cdn.mp3quran.net/audio/hani-rifai/r1/020.mp3 | 206 | 1512.07 | whole file | decoded |
| 1109 | library | Tawfiq Al-Sayegh | 56 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/056.mp3 | 206 | 483.63 | whole file | decoded |
| 1110 | library | Raad Al-Kurdi | 20 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/020.mp3 | 206 | 1720.84 | whole file | decoded |
| 1111 | library | Islam Sobhi | 93 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/093.mp3 | 206 | 61.47 | whole file | decoded |
| 1112 | library | Muhammad Al-Luhaidan | 56 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/056.mp3 | 206 | 530.52 | whole file | decoded |
| 1113 | library | Ahmed Al-Nufais | 56 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/056.mp3 | 206 | 667.53 | whole file | decoded |
| 1114 | library | Khalid Al-Qahtani | 89 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/089.mp3 | 206 | 201.46 | whole file | decoded |
| 1115 | library | Abdullah Basfar | 56 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/056.mp3 | 206 | 563.16 | whole file | decoded |
| 1116 | library | Mansour Al-Salimi | 56 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/056.mp3 | 206 | 629.97 | whole file | decoded |
| 1117 | library | Salah Bukhatir | 56 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/056.mp3 | 206 | 543.87 | whole file | decoded |
| 1118 | library | Abdulaziz Al-Zahrani | 56 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/056.mp3 | 206 | 652.41 | whole file | decoded |
| 1119 | library | Salman Al-Otaibi | 103 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/103.mp3 | 206 | 20.12 | whole file | decoded |
| 1120 | library | Wadee Al-Yamani | 89 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/089.mp3 | 206 | 193 | whole file | decoded |
| 1121 | library | Abdul Basit Abdus Samad | 56 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/056.mp3 | 206 | 621.12 | whole file | decoded |
| 1122 | library | Yasser Al-Qurashi | 56 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/056.mp3 | 206 | 670.99 | whole file | decoded |
| 1123 | library | Abdul Rahman Al-Sudais | 93 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/093.mp3 | 206 | 42.45 | whole file | decoded |
| 1124 | library | Muhammad Siddiq Al-Minshawi | 56 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/056.mp3 | 206 | 627.18 | whole file | decoded |
| 1125 | library | Mustafa Ismail | 56 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/056.mp3 | 206 | 630.55 | whole file | decoded |
| 1126 | library | Abu Bakr Al-Shatri | 89 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/089.mp3 | 206 | 173.14 | whole file | decoded |
| 1127 | library | Muhammad Ayyub | 89 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/089.mp3 | 206 | 215.77 | whole file | decoded |
| 1128 | library | Mahmoud Khalil Al-Husary | 89 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/089.mp3 | 206 | 324.61 | whole file | decoded |
| 1129 | library | Ali Jaber | 56 | https://cdn.mp3quran.net/audio/ali-jaber/r1/056.mp3 | 206 | 510.01 | whole file | decoded |
| 1130 | library | Maher Al-Muaiqly | 93 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/093.mp3 | 206 | 49.1 | whole file | decoded |
| 1131 | library | Saad Al-Ghamdi | 89 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/089.mp3 | 206 | 173.11 | whole file | decoded |
| 1132 | library | Mishary Rashid Alafasy | 93 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/093.mp3 | 206 | 65.12 | whole file | decoded |
| 1133 | library | Saud Al-Shuraim | 56 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/056.mp3 | 206 | 396.44 | whole file | decoded |
| 1134 | library | Yasser Al-Dosari | 20 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/020.mp3 | 206 | 1455.31 | whole file | decoded |
| 1135 | library | Idris Abkar | 93 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/093.mp3 | 206 | 52.35 | whole file | decoded |
| 1136 | library | Fares Abbad | 94 | https://cdn.mp3quran.net/audio/fares-abbad/r1/094.mp3 | 206 | 31.27 | whole file | decoded |
| 1137 | library | Nasser Al-Qatami | 89 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/089.mp3 | 206 | 333.84 | whole file | decoded |
| 1138 | library | Khalid Al-Jalil | 56 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/056.mp3 | 206 | 552.07 | whole file | decoded |
| 1139 | library | Ali Al-Hudhaifi | 89 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/089.mp3 | 206 | 206.08 | whole file | decoded |
| 1140 | library | Muhammad Jibreel | 56 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/056.mp3 | 206 | 490.48 | whole file | decoded |
| 1141 | library | Ahmed Naina | 20 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/020.mp3 | 206 | 1835.48 | whole file | decoded |
| 1142 | library | Bandar Baleela | 56 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/056.mp3 | 206 | 490.45 | whole file | decoded |
| 1143 | library | Muhammad Rifaat | 69 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/069.mp3 | 206 | 696.67 | whole file | decoded |
| 1144 | library | Mahmoud Ali Al-Banna | 89 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/089.mp3 | 206 | 201.08 | whole file | decoded |
| 1145 | library | Abdullah Awad Al-Juhany | 89 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/089.mp3 | 206 | 141.96 | whole file | decoded |
| 1146 | library | Salah Al-Budair | 56 | https://cdn.mp3quran.net/audio/salah-budair/r1/056.mp3 | 206 | 460.39 | whole file | decoded |
| 1147 | library | Adil Al-Kalbani | 89 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/089.mp3 | 206 | 152.41 | whole file | decoded |
| 1148 | library | Abu Bakr Al-Shatri | 93 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/093.mp3 | 206 | 54.65 | whole file | decoded |
| 1149 | library | Ahmed Al-Ajmi | 94 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/094.mp3 | 206 | 26.7 | whole file | decoded |
| 1150 | library | Hazza Al-Balushi | 103 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/103.mp3 | 206 | 20.22 | whole file | decoded |
| 1151 | library | Hani Al-Rifai | 56 | https://cdn.mp3quran.net/audio/hani-rifai/r1/056.mp3 | 206 | 538.07 | whole file | decoded |
| 1152 | library | Muhammad Al-Luhaidan | 89 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/089.mp3 | 206 | 162.43 | whole file | decoded |
| 1153 | library | Tawfiq Al-Sayegh | 89 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/089.mp3 | 206 | 177.48 | whole file | decoded |
| 1154 | library | Ibrahim Al-Akhdar | 89 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/089.mp3 | 206 | 231.23 | whole file | decoded |
| 1155 | library | Raad Al-Kurdi | 56 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/056.mp3 | 206 | 675.81 | whole file | decoded |
| 1156 | library | Islam Sobhi | 94 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/094.mp3 | 206 | 44.21 | whole file | decoded |
| 1157 | library | Ahmed Al-Nufais | 89 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/089.mp3 | 206 | 223.45 | whole file | decoded |
| 1158 | library | Mansour Al-Salimi | 93 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/093.mp3 | 206 | 62.2 | whole file | decoded |
| 1159 | library | Khalid Al-Qahtani | 93 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/093.mp3 | 206 | 48.51 | whole file | decoded |
| 1160 | library | Salah Bukhatir | 89 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/089.mp3 | 206 | 171.18 | whole file | decoded |
| 1161 | library | Abdulaziz Al-Zahrani | 93 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/093.mp3 | 206 | 55.54 | whole file | decoded |
| 1162 | library | Abdul Basit Abdus Samad | 94 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/094.mp3 | 206 | 39.11 | whole file | decoded |
| 1163 | library | Abdullah Basfar | 89 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/089.mp3 | 206 | 173.57 | whole file | decoded |
| 1164 | library | Salman Al-Otaibi | 109 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/109.mp3 | 206 | 41.07 | whole file | decoded |
| 1165 | library | Yasser Al-Qurashi | 89 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/089.mp3 | 206 | 208.49 | whole file | decoded |
| 1166 | library | Wadee Al-Yamani | 93 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/093.mp3 | 206 | 60.62 | whole file | decoded |
| 1167 | library | Abdul Rahman Al-Sudais | 94 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/094.mp3 | 206 | 25.78 | whole file | decoded |
| 1168 | library | Mahmoud Khalil Al-Husary | 93 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/093.mp3 | 206 | 94.28 | whole file | decoded |
| 1169 | library | Mustafa Ismail | 89 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/089.mp3 | 206 | 212.54 | whole file | decoded |
| 1170 | library | Ali Jaber | 89 | https://cdn.mp3quran.net/audio/ali-jaber/r1/089.mp3 | 206 | 166.01 | whole file | decoded |
| 1171 | library | Saud Al-Shuraim | 89 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/089.mp3 | 206 | 123.31 | whole file | decoded |
| 1172 | library | Muhammad Ayyub | 93 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/093.mp3 | 206 | 70.64 | whole file | decoded |
| 1173 | library | Mishary Rashid Alafasy | 94 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/094.mp3 | 206 | 43.02 | whole file | decoded |
| 1174 | library | Muhammad Siddiq Al-Minshawi | 89 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/089.mp3 | 206 | 227.82 | whole file | decoded |
| 1175 | library | Yasser Al-Dosari | 56 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/056.mp3 | 206 | 532.61 | whole file | decoded |
| 1176 | library | Saad Al-Ghamdi | 93 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/093.mp3 | 206 | 54.1 | whole file | decoded |
| 1177 | library | Idris Abkar | 94 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/094.mp3 | 206 | 31.71 | whole file | decoded |
| 1178 | library | Maher Al-Muaiqly | 94 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/094.mp3 | 206 | 56.57 | whole file | decoded |
| 1179 | library | Khalid Al-Jalil | 93 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/093.mp3 | 206 | 47.54 | whole file | decoded |
| 1180 | library | Nasser Al-Qatami | 93 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/093.mp3 | 206 | 48.98 | whole file | decoded |
| 1181 | library | Muhammad Rifaat | 72 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/072.mp3 | 206 | 1597.5 | whole file | decoded |
| 1182 | library | Fares Abbad | 97 | https://cdn.mp3quran.net/audio/fares-abbad/r1/097.mp3 | 206 | 35.79 | whole file | decoded |
| 1183 | library | Mahmoud Ali Al-Banna | 94 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/094.mp3 | 206 | 42.08 | whole file | decoded |
| 1184 | library | Bandar Baleela | 89 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/089.mp3 | 206 | 210.39 | whole file | decoded |
| 1185 | library | Ahmed Naina | 56 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/056.mp3 | 206 | 773.75 | whole file | decoded |
| 1186 | library | Ali Al-Hudhaifi | 93 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/093.mp3 | 206 | 65.46 | whole file | decoded |
| 1187 | library | Muhammad Jibreel | 89 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/089.mp3 | 206 | 175.76 | whole file | decoded |
| 1188 | library | Salah Al-Budair | 89 | https://cdn.mp3quran.net/audio/salah-budair/r1/089.mp3 | 206 | 165.07 | whole file | decoded |
| 1189 | library | Adil Al-Kalbani | 97 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/097.mp3 | 206 | 33.73 | whole file | decoded |
| 1190 | library | Abdullah Awad Al-Juhany | 93 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/093.mp3 | 206 | 47.5 | whole file | decoded |
| 1191 | library | Hazza Al-Balushi | 109 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/109.mp3 | 206 | 35.9 | whole file | decoded |
| 1192 | library | Ahmed Al-Ajmi | 97 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/097.mp3 | 206 | 33.16 | whole file | decoded |
| 1193 | library | Abu Bakr Al-Shatri | 97 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/097.mp3 | 206 | 42.11 | whole file | decoded |
| 1194 | library | Muhammad Al-Luhaidan | 93 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/093.mp3 | 206 | 53.6 | whole file | decoded |
| 1195 | library | Hani Al-Rifai | 89 | https://cdn.mp3quran.net/audio/hani-rifai/r1/089.mp3 | 206 | 166.06 | whole file | decoded |
| 1196 | library | Tawfiq Al-Sayegh | 93 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/093.mp3 | 206 | 46.42 | whole file | decoded |
| 1197 | library | Ibrahim Al-Akhdar | 93 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/093.mp3 | 206 | 69.45 | whole file | decoded |
| 1198 | library | Khalid Al-Qahtani | 94 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/094.mp3 | 206 | 28.73 | whole file | decoded |
| 1199 | library | Ahmed Al-Nufais | 94 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/094.mp3 | 206 | 44.23 | whole file | decoded |
| 1200 | library | Islam Sobhi | 97 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/097.mp3 | 206 | 40.55 | whole file | decoded |
| 1201 | library | Raad Al-Kurdi | 89 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/089.mp3 | 206 | 239.31 | whole file | decoded |
| 1202 | library | Mansour Al-Salimi | 94 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/094.mp3 | 206 | 36.47 | whole file | decoded |
| 1203 | library | Abdullah Basfar | 93 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/093.mp3 | 206 | 53.53 | whole file | decoded |
| 1204 | library | Salah Bukhatir | 93 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/093.mp3 | 206 | 53.24 | whole file | decoded |
| 1205 | library | Abdulaziz Al-Zahrani | 94 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/094.mp3 | 206 | 32.5 | whole file | decoded |
| 1206 | library | Wadee Al-Yamani | 94 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/094.mp3 | 206 | 36.5 | whole file | decoded |
| 1207 | library | Yasser Al-Qurashi | 94 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/094.mp3 | 206 | 40.65 | whole file | decoded |
| 1208 | library | Salman Al-Otaibi | 110 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/110.mp3 | 206 | 29.87 | whole file | decoded |
| 1209 | library | Abdul Basit Abdus Samad | 97 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/097.mp3 | 206 | 41.1 | whole file | decoded |
| 1210 | library | Mahmoud Khalil Al-Husary | 97 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/097.mp3 | 206 | 66.8 | whole file | decoded |
| 1211 | library | Abdul Rahman Al-Sudais | 97 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/097.mp3 | 206 | 34.12 | whole file | decoded |
| 1212 | library | Mustafa Ismail | 93 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/093.mp3 | 206 | 70.07 | whole file | decoded |
| 1213 | library | Saud Al-Shuraim | 93 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/093.mp3 | 206 | 36.92 | whole file | decoded |
| 1214 | library | Muhammad Ayyub | 94 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/094.mp3 | 206 | 48.17 | whole file | decoded |
| 1215 | library | Ali Jaber | 93 | https://cdn.mp3quran.net/audio/ali-jaber/r1/093.mp3 | 206 | 54.02 | whole file | decoded |
| 1216 | library | Yasser Al-Dosari | 93 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/093.mp3 | 206 | 47.07 | whole file | decoded |
| 1217 | library | Muhammad Siddiq Al-Minshawi | 93 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/093.mp3 | 206 | 69.94 | whole file | decoded |
| 1218 | library | Maher Al-Muaiqly | 97 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/097.mp3 | 206 | 33.09 | whole file | decoded |
| 1219 | library | Saad Al-Ghamdi | 94 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/094.mp3 | 206 | 33.1 | whole file | decoded |
| 1220 | library | Idris Abkar | 97 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/097.mp3 | 206 | 32.81 | whole file | decoded |
| 1221 | library | Fares Abbad | 103 | https://cdn.mp3quran.net/audio/fares-abbad/r1/103.mp3 | 206 | 19.72 | whole file | decoded |
| 1222 | library | Nasser Al-Qatami | 94 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/094.mp3 | 206 | 31.61 | whole file | decoded |
| 1223 | library | Mishary Rashid Alafasy | 97 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/097.mp3 | 206 | 45.17 | whole file | decoded |
| 1224 | library | Khalid Al-Jalil | 94 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/094.mp3 | 206 | 33.8 | whole file | decoded |
| 1225 | library | Muhammad Rifaat | 73 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/073.mp3 | 206 | 902.93 | whole file | decoded |
| 1226 | library | Ahmed Naina | 89 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/089.mp3 | 206 | 192.48 | whole file | decoded |
| 1227 | library | Ali Al-Hudhaifi | 94 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/094.mp3 | 206 | 43.53 | whole file | decoded |
| 1228 | library | Bandar Baleela | 94 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/094.mp3 | 206 | 43.05 | whole file | decoded |
| 1229 | library | Mahmoud Ali Al-Banna | 97 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/097.mp3 | 206 | 38.07 | whole file | decoded |
| 1230 | library | Muhammad Jibreel | 93 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/093.mp3 | 206 | 56.85 | whole file | decoded |
| 1231 | library | Abdullah Awad Al-Juhany | 94 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/094.mp3 | 206 | 24.96 | whole file | decoded |
| 1232 | library | Adil Al-Kalbani | 103 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/103.mp3 | 206 | 17.59 | whole file | decoded |
| 1233 | library | Hazza Al-Balushi | 110 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/110.mp3 | 206 | 25.74 | whole file | decoded |
| 1234 | library | Ibrahim Al-Akhdar | 94 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/094.mp3 | 206 | 45.21 | whole file | decoded |
| 1235 | library | Ahmed Al-Ajmi | 103 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/103.mp3 | 206 | 15.71 | whole file | decoded |
| 1236 | library | Abu Bakr Al-Shatri | 103 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/103.mp3 | 206 | 22.91 | whole file | decoded |
| 1237 | library | Muhammad Al-Luhaidan | 94 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/094.mp3 | 206 | 36.55 | whole file | decoded |
| 1238 | library | Hani Al-Rifai | 93 | https://cdn.mp3quran.net/audio/hani-rifai/r1/093.mp3 | 206 | 57.08 | whole file | decoded |
| 1239 | library | Tawfiq Al-Sayegh | 94 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/094.mp3 | 206 | 27.19 | whole file | decoded |
| 1240 | library | Salah Al-Budair | 93 | https://cdn.mp3quran.net/audio/salah-budair/r1/093.mp3 | 206 | 48.22 | whole file | decoded |
| 1241 | library | Islam Sobhi | 103 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/103.mp3 | 206 | 22.99 | whole file | decoded |
| 1242 | library | Khalid Al-Qahtani | 97 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/097.mp3 | 206 | 34.35 | whole file | decoded |
| 1243 | library | Mansour Al-Salimi | 97 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/097.mp3 | 206 | 43.89 | whole file | decoded |
| 1244 | library | Ahmed Al-Nufais | 97 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/097.mp3 | 206 | 46.76 | whole file | decoded |
| 1245 | library | Abdullah Basfar | 94 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/094.mp3 | 206 | 33.21 | whole file | decoded |
| 1246 | library | Salah Bukhatir | 97 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/097.mp3 | 206 | 38.53 | whole file | decoded |
| 1247 | library | Raad Al-Kurdi | 93 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/093.mp3 | 206 | 75.42 | whole file | decoded |
| 1248 | library | Abdulaziz Al-Zahrani | 97 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/097.mp3 | 206 | 36.36 | whole file | decoded |
| 1249 | library | Wadee Al-Yamani | 97 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/097.mp3 | 206 | 40.46 | whole file | decoded |
| 1250 | library | Salman Al-Otaibi | 112 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/112.mp3 | 206 | 24.75 | whole file | decoded |
| 1251 | library | Abdul Basit Abdus Samad | 103 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/103.mp3 | 206 | 23.12 | whole file | decoded |
| 1252 | library | Yasser Al-Qurashi | 97 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/097.mp3 | 206 | 43.24 | whole file | decoded |
| 1253 | library | Muhammad Siddiq Al-Minshawi | 94 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/094.mp3 | 206 | 44.47 | whole file | decoded |
| 1254 | library | Abdul Rahman Al-Sudais | 103 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/103.mp3 | 206 | 16.17 | whole file | decoded |
| 1255 | library | Saud Al-Shuraim | 94 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/094.mp3 | 206 | 22.06 | whole file | decoded |
| 1256 | library | Mustafa Ismail | 94 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/094.mp3 | 206 | 47.52 | whole file | decoded |
| 1257 | library | Ali Jaber | 94 | https://cdn.mp3quran.net/audio/ali-jaber/r1/094.mp3 | 206 | 32.03 | whole file | decoded |
| 1258 | library | Muhammad Ayyub | 97 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/097.mp3 | 206 | 49.68 | whole file | decoded |
| 1259 | library | Mahmoud Khalil Al-Husary | 103 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/103.mp3 | 206 | 39.66 | whole file | decoded |
| 1260 | library | Mishary Rashid Alafasy | 103 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/103.mp3 | 206 | 27.43 | whole file | decoded |
| 1261 | library | Yasser Al-Dosari | 94 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/094.mp3 | 206 | 26.75 | whole file | decoded |
| 1262 | library | Saad Al-Ghamdi | 97 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/097.mp3 | 206 | 38.11 | whole file | decoded |
| 1263 | library | Idris Abkar | 103 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/103.mp3 | 206 | 19.3 | whole file | decoded |
| 1264 | library | Khalid Al-Jalil | 97 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/097.mp3 | 206 | 35.97 | whole file | decoded |
| 1265 | library | Fares Abbad | 109 | https://cdn.mp3quran.net/audio/fares-abbad/r1/109.mp3 | 206 | 36.6 | whole file | decoded |
| 1266 | library | Nasser Al-Qatami | 97 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/097.mp3 | 206 | 52.64 | whole file | decoded |
| 1267 | library | Maher Al-Muaiqly | 103 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/103.mp3 | 206 | 21.1 | whole file | decoded |
| 1268 | library | Muhammad Rifaat | 76 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/076.mp3 | 206 | 1402.23 | whole file | decoded |
| 1269 | library | Muhammad Jibreel | 94 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/094.mp3 | 206 | 34.8 | whole file | decoded |
| 1270 | library | Ali Al-Hudhaifi | 97 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/097.mp3 | 206 | 44.85 | whole file | decoded |
| 1271 | library | Mahmoud Ali Al-Banna | 103 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/103.mp3 | 206 | 23.07 | whole file | decoded |
| 1272 | library | Abdullah Awad Al-Juhany | 97 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/097.mp3 | 206 | 30.65 | whole file | decoded |
| 1273 | library | Bandar Baleela | 97 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/097.mp3 | 206 | 47.12 | whole file | decoded |
| 1274 | library | Salah Al-Budair | 94 | https://cdn.mp3quran.net/audio/salah-budair/r1/094.mp3 | 206 | 32.18 | whole file | decoded |
| 1275 | library | Ahmed Naina | 93 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/093.mp3 | 206 | 62.6 | whole file | decoded |
| 1276 | library | Ahmed Al-Ajmi | 109 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/109.mp3 | 206 | 33.03 | whole file | decoded |
| 1277 | library | Adil Al-Kalbani | 109 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/109.mp3 | 206 | 31.54 | whole file | decoded |
| 1278 | library | Abu Bakr Al-Shatri | 109 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/109.mp3 | 206 | 36.55 | whole file | decoded |
| 1279 | library | Hani Al-Rifai | 94 | https://cdn.mp3quran.net/audio/hani-rifai/r1/094.mp3 | 206 | 39.05 | whole file | decoded |
| 1280 | library | Hazza Al-Balushi | 112 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/112.mp3 | 206 | 16.44 | whole file | decoded |
| 1281 | library | Tawfiq Al-Sayegh | 97 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/097.mp3 | 206 | 36.13 | whole file | decoded |
| 1282 | library | Ibrahim Al-Akhdar | 97 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/097.mp3 | 206 | 46.91 | whole file | decoded |
| 1283 | library | Islam Sobhi | 109 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/109.mp3 | 206 | 33.49 | whole file | decoded |
| 1284 | library | Khalid Al-Qahtani | 103 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/103.mp3 | 206 | 17.58 | whole file | decoded |
| 1285 | library | Muhammad Al-Luhaidan | 97 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/097.mp3 | 206 | 40.18 | whole file | decoded |
| 1286 | library | Raad Al-Kurdi | 94 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/094.mp3 | 206 | 44.23 | whole file | decoded |
| 1287 | library | Salah Bukhatir | 103 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/103.mp3 | 206 | 16.72 | whole file | decoded |
| 1288 | library | Mansour Al-Salimi | 103 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/103.mp3 | 206 | 30.62 | whole file | decoded |
| 1289 | library | Ahmed Al-Nufais | 103 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/103.mp3 | 206 | 27.12 | whole file | decoded |
| 1290 | library | Abdullah Basfar | 97 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/097.mp3 | 206 | 37.13 | whole file | decoded |
| 1291 | library | Abdulaziz Al-Zahrani | 103 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/103.mp3 | 206 | 25.89 | whole file | decoded |
| 1292 | library | Wadee Al-Yamani | 103 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/103.mp3 | 206 | 22.07 | whole file | decoded |
| 1293 | library | Salman Al-Otaibi | 113 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/113.mp3 | 206 | 32.48 | whole file | decoded |
| 1294 | library | Abdul Basit Abdus Samad | 109 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/109.mp3 | 206 | 41.1 | whole file | decoded |
| 1295 | library | Mustafa Ismail | 97 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/097.mp3 | 206 | 46.48 | whole file | decoded |
| 1296 | library | Saud Al-Shuraim | 97 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/097.mp3 | 206 | 22.92 | whole file | decoded |
| 1297 | library | Abdul Rahman Al-Sudais | 109 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/109.mp3 | 206 | 29.07 | whole file | decoded |
| 1298 | library | Yasser Al-Qurashi | 103 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/103.mp3 | 206 | 24.77 | whole file | decoded |
| 1299 | library | Yasser Al-Dosari | 97 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/097.mp3 | 206 | 48.01 | whole file | decoded |
| 1300 | library | Muhammad Ayyub | 103 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/103.mp3 | 206 | 29.78 | whole file | decoded |
| 1301 | library | Mishary Rashid Alafasy | 109 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/109.mp3 | 206 | 54.28 | whole file | decoded |
| 1302 | library | Maher Al-Muaiqly | 109 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/109.mp3 | 206 | 34.08 | whole file | decoded |
| 1303 | library | Saad Al-Ghamdi | 103 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/103.mp3 | 206 | 22.1 | whole file | decoded |
| 1304 | library | Nasser Al-Qatami | 103 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/103.mp3 | 206 | 14.34 | whole file | decoded |
| 1305 | library | Khalid Al-Jalil | 103 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/103.mp3 | 206 | 22.39 | whole file | decoded |
| 1306 | library | Idris Abkar | 109 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/109.mp3 | 206 | 36.31 | whole file | decoded |
| 1307 | library | Fares Abbad | 110 | https://cdn.mp3quran.net/audio/fares-abbad/r1/110.mp3 | 206 | 25.36 | whole file | decoded |
| 1308 | library | Muhammad Siddiq Al-Minshawi | 97 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/097.mp3 | 206 | 48.86 | whole file | decoded |
| 1309 | library | Mahmoud Khalil Al-Husary | 109 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/109.mp3 | 206 | 65.13 | whole file | decoded |
| 1310 | library | Mahmoud Ali Al-Banna | 109 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/109.mp3 | 206 | 33.08 | whole file | decoded |
| 1311 | library | Muhammad Rifaat | 77 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/077.mp3 | 206 | 372.75 | whole file | decoded |
| 1312 | library | Muhammad Jibreel | 97 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/097.mp3 | 206 | 38.09 | whole file | decoded |
| 1313 | library | Bandar Baleela | 103 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/103.mp3 | 206 | 26.17 | whole file | decoded |
| 1314 | library | Ali Al-Hudhaifi | 103 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/103.mp3 | 206 | 26.58 | whole file | decoded |
| 1315 | library | Ahmed Naina | 94 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/094.mp3 | 206 | 39.06 | whole file | decoded |
| 1316 | library | Adil Al-Kalbani | 110 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/110.mp3 | 206 | 22.32 | whole file | decoded |
| 1317 | library | Ibrahim Al-Akhdar | 103 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/103.mp3 | 206 | 27.11 | whole file | decoded |
| 1318 | library | Ali Jaber | 97 | https://cdn.mp3quran.net/audio/ali-jaber/r1/097.mp3 | 206 | 34.01 | whole file | decoded |
| 1319 | library | Salah Al-Budair | 97 | https://cdn.mp3quran.net/audio/salah-budair/r1/097.mp3 | 206 | 34.13 | whole file | decoded |
| 1320 | library | Abdullah Awad Al-Juhany | 103 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/103.mp3 | 206 | 18.67 | whole file | decoded |
| 1321 | library | Tawfiq Al-Sayegh | 103 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/103.mp3 | 206 | 18.16 | whole file | decoded |
| 1322 | library | Hani Al-Rifai | 97 | https://cdn.mp3quran.net/audio/hani-rifai/r1/097.mp3 | 206 | 42.06 | whole file | decoded |
| 1323 | library | Abu Bakr Al-Shatri | 110 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/110.mp3 | 206 | 27.61 | whole file | decoded |
| 1324 | library | Hazza Al-Balushi | 113 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/113.mp3 | 206 | 26.34 | whole file | decoded |
| 1325 | library | Ahmed Al-Ajmi | 110 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/110.mp3 | 206 | 19.78 | whole file | decoded |
| 1326 | library | Muhammad Al-Luhaidan | 103 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/103.mp3 | 206 | 22.41 | whole file | decoded |
| 1327 | library | Islam Sobhi | 110 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/110.mp3 | 206 | 28.48 | whole file | decoded |
| 1328 | library | Khalid Al-Qahtani | 109 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/109.mp3 | 206 | 40.65 | whole file | decoded |
| 1329 | library | Raad Al-Kurdi | 97 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/097.mp3 | 206 | 53.84 | whole file | decoded |
| 1330 | library | Mansour Al-Salimi | 109 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/109.mp3 | 206 | 45.01 | whole file | decoded |
| 1331 | library | Salah Bukhatir | 109 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/109.mp3 | 206 | 29 | whole file | decoded |
| 1332 | library | Ahmed Al-Nufais | 109 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/109.mp3 | 206 | 50.18 | whole file | decoded |
| 1333 | library | Abdullah Basfar | 103 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/103.mp3 | 206 | 24.15 | whole file | decoded |
| 1334 | library | Abdulaziz Al-Zahrani | 109 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/109.mp3 | 206 | 39.39 | whole file | decoded |
| 1335 | library | Wadee Al-Yamani | 109 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/109.mp3 | 206 | 43.13 | whole file | decoded |
| 1336 | library | Abdul Basit Abdus Samad | 110 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/110.mp3 | 206 | 28.09 | whole file | decoded |
| 1337 | library | Yasser Al-Qurashi | 109 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/109.mp3 | 206 | 50.11 | whole file | decoded |
| 1338 | library | Mahmoud Khalil Al-Husary | 110 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/110.mp3 | 206 | 48.96 | whole file | decoded |
| 1339 | library | Muhammad Siddiq Al-Minshawi | 103 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/103.mp3 | 206 | 27.41 | whole file | decoded |
| 1340 | library | Abdul Rahman Al-Sudais | 110 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/110.mp3 | 206 | 23.51 | whole file | decoded |
| 1341 | library | Salman Al-Otaibi | 114 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/114.mp3 | 206 | 51.08 | whole file | decoded |
| 1342 | library | Mustafa Ismail | 103 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/103.mp3 | 206 | 28.72 | whole file | decoded |
| 1343 | library | Muhammad Ayyub | 109 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/109.mp3 | 206 | 56.53 | whole file | decoded |
| 1344 | library | Ali Jaber | 103 | https://cdn.mp3quran.net/audio/ali-jaber/r1/103.mp3 | 206 | 22.02 | whole file | decoded |
| 1345 | library | Mishary Rashid Alafasy | 110 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/110.mp3 | 206 | 34.95 | whole file | decoded |
| 1346 | library | Maher Al-Muaiqly | 110 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/110.mp3 | 206 | 25.09 | whole file | decoded |
| 1347 | library | Yasser Al-Dosari | 103 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/103.mp3 | 206 | 17.11 | whole file | decoded |
| 1348 | library | Saad Al-Ghamdi | 109 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/109.mp3 | 206 | 40.1 | whole file | decoded |
| 1349 | library | Nasser Al-Qatami | 109 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/109.mp3 | 206 | 35.55 | whole file | decoded |
| 1350 | library | Saud Al-Shuraim | 103 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/103.mp3 | 206 | 15.55 | whole file | decoded |
| 1351 | library | Idris Abkar | 110 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/110.mp3 | 206 | 30.85 | whole file | decoded |
| 1352 | library | Fares Abbad | 112 | https://cdn.mp3quran.net/audio/fares-abbad/r1/112.mp3 | 206 | 15.83 | whole file | decoded |
| 1353 | library | Khalid Al-Jalil | 109 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/109.mp3 | 206 | 30.07 | whole file | decoded |
| 1354 | library | Mahmoud Ali Al-Banna | 110 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/110.mp3 | 206 | 28.06 | whole file | decoded |
| 1355 | library | Muhammad Jibreel | 103 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/103.mp3 | 206 | 25.63 | whole file | decoded |
| 1356 | library | Muhammad Rifaat | 78 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/078.mp3 | 206 | 1277.79 | whole file | decoded |
| 1357 | library | Ahmed Naina | 97 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/097.mp3 | 206 | 38.25 | whole file | decoded |
| 1358 | library | Ali Al-Hudhaifi | 109 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/109.mp3 | 206 | 51.59 | whole file | decoded |
| 1359 | library | Bandar Baleela | 109 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/109.mp3 | 206 | 46.11 | whole file | decoded |
| 1360 | library | Abdullah Awad Al-Juhany | 109 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/109.mp3 | 206 | 23.76 | whole file | decoded |
| 1361 | library | Adil Al-Kalbani | 112 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/112.mp3 | 206 | 13.02 | whole file | decoded |
| 1362 | library | Abu Bakr Al-Shatri | 112 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/112.mp3 | 206 | 20.35 | whole file | decoded |
| 1363 | library | Salah Al-Budair | 103 | https://cdn.mp3quran.net/audio/salah-budair/r1/103.mp3 | 206 | 19.61 | whole file | decoded |
| 1364 | library | Ahmed Al-Ajmi | 112 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/112.mp3 | 206 | 10.48 | whole file | decoded |
| 1365 | library | Ibrahim Al-Akhdar | 109 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/109.mp3 | 206 | 55.69 | whole file | decoded |
| 1366 | library | Hazza Al-Balushi | 114 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/114.mp3 | 206 | 33.73 | whole file | decoded |
| 1367 | library | Muhammad Al-Luhaidan | 109 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/109.mp3 | 206 | 45.09 | whole file | decoded |
| 1368 | library | Hani Al-Rifai | 103 | https://cdn.mp3quran.net/audio/hani-rifai/r1/103.mp3 | 206 | 29.07 | whole file | decoded |
| 1369 | library | Tawfiq Al-Sayegh | 109 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/109.mp3 | 206 | 35.89 | whole file | decoded |
| 1370 | library | Khalid Al-Qahtani | 110 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/110.mp3 | 206 | 23.8 | whole file | decoded |
| 1371 | library | Raad Al-Kurdi | 103 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/103.mp3 | 206 | 23.95 | whole file | decoded |
| 1372 | library | Ahmed Al-Nufais | 110 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/110.mp3 | 206 | 38.58 | whole file | decoded |
| 1373 | library | Mansour Al-Salimi | 110 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/110.mp3 | 206 | 30.88 | whole file | decoded |
| 1374 | library | Salah Bukhatir | 110 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/110.mp3 | 206 | 20.61 | whole file | decoded |
| 1375 | library | Islam Sobhi | 112 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/112.mp3 | 206 | 36.19 | whole file | decoded |
| 1376 | library | Abdulaziz Al-Zahrani | 110 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/110.mp3 | 206 | 25.65 | whole file | decoded |
| 1377 | library | Salman Al-Otaibi | 3 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/003.mp3 | 206 | 4629.25 | whole file | decoded |
| 1378 | library | Wadee Al-Yamani | 110 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/110.mp3 | 206 | 28.19 | whole file | decoded |
| 1379 | library | Yasser Al-Qurashi | 110 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/110.mp3 | 206 | 30.52 | whole file | decoded |
| 1380 | library | Abdul Basit Abdus Samad | 113 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/113.mp3 | 206 | 29.13 | whole file | decoded |
| 1381 | library | Mahmoud Khalil Al-Husary | 112 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/112.mp3 | 206 | 34.7 | whole file | decoded |
| 1382 | library | Abdullah Basfar | 109 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/109.mp3 | 206 | 36.74 | whole file | decoded |
| 1383 | library | Muhammad Ayyub | 110 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/110.mp3 | 206 | 35.27 | whole file | decoded |
| 1384 | library | Abdul Rahman Al-Sudais | 112 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/112.mp3 | 206 | 14.05 | whole file | decoded |
| 1385 | library | Muhammad Siddiq Al-Minshawi | 109 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/109.mp3 | 206 | 45.83 | whole file | decoded |
| 1386 | library | Ali Jaber | 109 | https://cdn.mp3quran.net/audio/ali-jaber/r1/109.mp3 | 206 | 38.01 | whole file | decoded |
| 1387 | library | Mustafa Ismail | 109 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/109.mp3 | 206 | 43.45 | whole file | decoded |
| 1388 | library | Saad Al-Ghamdi | 110 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/110.mp3 | 206 | 28.11 | whole file | decoded |
| 1389 | library | Yasser Al-Dosari | 109 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/109.mp3 | 206 | 35.63 | whole file | decoded |
| 1390 | library | Saud Al-Shuraim | 109 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/109.mp3 | 206 | 23.47 | whole file | decoded |
| 1391 | library | Maher Al-Muaiqly | 112 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/112.mp3 | 206 | 17.1 | whole file | decoded |
| 1392 | library | Mishary Rashid Alafasy | 112 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/112.mp3 | 206 | 21.71 | whole file | decoded |
| 1393 | library | Idris Abkar | 112 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/112.mp3 | 206 | 15.02 | whole file | decoded |
| 1394 | library | Fares Abbad | 113 | https://cdn.mp3quran.net/audio/fares-abbad/r1/113.mp3 | 206 | 24.79 | whole file | decoded |
| 1395 | library | Nasser Al-Qatami | 110 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/110.mp3 | 206 | 18.65 | whole file | decoded |
| 1396 | library | Muhammad Rifaat | 79 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/079.mp3 | 206 | 835.8 | whole file | decoded |
| 1397 | library | Khalid Al-Jalil | 110 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/110.mp3 | 206 | 28.11 | whole file | decoded |
| 1398 | library | Mahmoud Ali Al-Banna | 112 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/112.mp3 | 206 | 17.07 | whole file | decoded |
| 1399 | library | Bandar Baleela | 110 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/110.mp3 | 206 | 32.08 | whole file | decoded |
| 1400 | library | Ahmed Naina | 103 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/103.mp3 | 206 | 24.93 | whole file | decoded |
| 1401 | library | Ali Al-Hudhaifi | 110 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/110.mp3 | 206 | 32.58 | whole file | decoded |
| 1402 | library | Abdullah Awad Al-Juhany | 110 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/110.mp3 | 206 | 21.36 | whole file | decoded |
| 1403 | library | Muhammad Jibreel | 109 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/109.mp3 | 206 | 32.22 | whole file | decoded |
| 1404 | library | Adil Al-Kalbani | 113 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/113.mp3 | 206 | 21.43 | whole file | decoded |
| 1405 | library | Ibrahim Al-Akhdar | 110 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/110.mp3 | 206 | 34.61 | whole file | decoded |
| 1406 | library | Muhammad Al-Luhaidan | 110 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/110.mp3 | 206 | 28.4 | whole file | decoded |
| 1407 | library | Ahmed Al-Ajmi | 113 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/113.mp3 | 206 | 19.13 | whole file | decoded |
| 1408 | library | Hani Al-Rifai | 109 | https://cdn.mp3quran.net/audio/hani-rifai/r1/109.mp3 | 206 | 41.06 | whole file | decoded |
| 1409 | library | Abu Bakr Al-Shatri | 113 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/113.mp3 | 206 | 28.79 | whole file | decoded |
| 1410 | library | Salah Al-Budair | 109 | https://cdn.mp3quran.net/audio/salah-budair/r1/109.mp3 | 206 | 28.32 | whole file | decoded |
| 1411 | library | Hazza Al-Balushi | 8 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/008.mp3 | 206 | 1656.62 | whole file | decoded |
| 1412 | library | Tawfiq Al-Sayegh | 110 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/110.mp3 | 206 | 25.86 | whole file | decoded |
| 1413 | library | Mansour Al-Salimi | 112 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/112.mp3 | 206 | 18.55 | whole file | decoded |
| 1414 | library | Raad Al-Kurdi | 109 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/109.mp3 | 206 | 51.38 | whole file | decoded |
| 1415 | library | Khalid Al-Qahtani | 112 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/112.mp3 | 206 | 14.89 | whole file | decoded |
| 1416 | library | Abdulaziz Al-Zahrani | 112 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/112.mp3 | 206 | 20.85 | whole file | decoded |
| 1417 | library | Islam Sobhi | 113 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/113.mp3 | 206 | 25.56 | whole file | decoded |
| 1418 | library | Salah Bukhatir | 112 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/112.mp3 | 206 | 14.05 | whole file | decoded |
| 1419 | library | Ahmed Al-Nufais | 112 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/112.mp3 | 206 | 23.3 | whole file | decoded |
| 1420 | library | Abdullah Basfar | 110 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/110.mp3 | 206 | 27.59 | whole file | decoded |
| 1421 | library | Wadee Al-Yamani | 112 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/112.mp3 | 206 | 18.58 | whole file | decoded |
| 1422 | library | Abdul Basit Abdus Samad | 114 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/114.mp3 | 206 | 35.09 | whole file | decoded |
| 1423 | library | Abdul Rahman Al-Sudais | 113 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/113.mp3 | 206 | 23.04 | whole file | decoded |
| 1424 | library | Mahmoud Khalil Al-Husary | 113 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/113.mp3 | 206 | 48.18 | whole file | decoded |
| 1425 | library | Salman Al-Otaibi | 10 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/010.mp3 | 206 | 2033.75 | whole file | decoded |
| 1426 | library | Yasser Al-Qurashi | 112 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/112.mp3 | 206 | 19.21 | whole file | decoded |
| 1427 | library | Muhammad Ayyub | 112 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/112.mp3 | 206 | 24.48 | whole file | decoded |
| 1428 | library | Muhammad Siddiq Al-Minshawi | 110 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/110.mp3 | 206 | 33.31 | whole file | decoded |
| 1429 | library | Mustafa Ismail | 110 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/110.mp3 | 206 | 37.02 | whole file | decoded |
| 1430 | library | Saud Al-Shuraim | 110 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/110.mp3 | 206 | 18.95 | whole file | decoded |
| 1431 | library | Ali Jaber | 110 | https://cdn.mp3quran.net/audio/ali-jaber/r1/110.mp3 | 206 | 28 | whole file | decoded |
| 1432 | library | Yasser Al-Dosari | 110 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/110.mp3 | 206 | 20.22 | whole file | decoded |
| 1433 | library | Mishary Rashid Alafasy | 113 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/113.mp3 | 206 | 33.07 | whole file | decoded |
| 1434 | library | Saad Al-Ghamdi | 112 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/112.mp3 | 206 | 18.1 | whole file | decoded |
| 1435 | library | Maher Al-Muaiqly | 113 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/113.mp3 | 206 | 25.09 | whole file | decoded |
| 1436 | library | Nasser Al-Qatami | 112 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/112.mp3 | 206 | 10.95 | whole file | decoded |
| 1437 | library | Khalid Al-Jalil | 112 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/112.mp3 | 206 | 20.22 | whole file | decoded |
| 1438 | library | Idris Abkar | 113 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/113.mp3 | 206 | 24.58 | whole file | decoded |
| 1439 | library | Fares Abbad | 114 | https://cdn.mp3quran.net/audio/fares-abbad/r1/114.mp3 | 206 | 29.57 | whole file | decoded |
| 1440 | library | Muhammad Rifaat | 81 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/081.mp3 | 206 | 448.37 | whole file | decoded |
| 1441 | library | Ahmed Naina | 109 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/109.mp3 | 206 | 37.57 | whole file | decoded |
| 1442 | library | Mahmoud Ali Al-Banna | 113 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/113.mp3 | 206 | 26.07 | whole file | decoded |
| 1443 | library | Bandar Baleela | 112 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/112.mp3 | 206 | 19.98 | whole file | decoded |
| 1444 | library | Muhammad Jibreel | 110 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/110.mp3 | 206 | 28.79 | whole file | decoded |
| 1445 | library | Ali Al-Hudhaifi | 112 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/112.mp3 | 206 | 23.06 | whole file | decoded |
| 1446 | library | Abdullah Awad Al-Juhany | 112 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/112.mp3 | 206 | 13.45 | whole file | decoded |
| 1447 | library | Ahmed Al-Ajmi | 114 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/114.mp3 | 206 | 22.16 | whole file | decoded |
| 1448 | library | Salah Al-Budair | 110 | https://cdn.mp3quran.net/audio/salah-budair/r1/110.mp3 | 206 | 27.1 | whole file | decoded |
| 1449 | library | Abu Bakr Al-Shatri | 114 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/114.mp3 | 206 | 31.43 | whole file | decoded |
| 1450 | library | Hazza Al-Balushi | 13 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/013.mp3 | 206 | 1002.61 | whole file | decoded |
| 1451 | library | Adil Al-Kalbani | 114 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/114.mp3 | 206 | 26.29 | whole file | decoded |
| 1452 | library | Ibrahim Al-Akhdar | 112 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/112.mp3 | 206 | 23.19 | whole file | decoded |
| 1453 | library | Muhammad Al-Luhaidan | 112 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/112.mp3 | 206 | 19.15 | whole file | decoded |
| 1454 | library | Islam Sobhi | 114 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/114.mp3 | 206 | 34.33 | whole file | decoded |
| 1455 | library | Hani Al-Rifai | 110 | https://cdn.mp3quran.net/audio/hani-rifai/r1/110.mp3 | 206 | 33.07 | whole file | decoded |
| 1456 | library | Ahmed Al-Nufais | 113 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/113.mp3 | 206 | 39.16 | whole file | decoded |
| 1457 | library | Khalid Al-Qahtani | 113 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/113.mp3 | 206 | 22.54 | whole file | decoded |
| 1458 | library | Mansour Al-Salimi | 113 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/113.mp3 | 206 | 28.81 | whole file | decoded |
| 1459 | library | Raad Al-Kurdi | 110 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/110.mp3 | 206 | 33.15 | whole file | decoded |
| 1460 | library | Salah Bukhatir | 113 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/113.mp3 | 206 | 23.25 | whole file | decoded |
| 1461 | library | Abdullah Basfar | 112 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/112.mp3 | 206 | 18.19 | whole file | decoded |
| 1462 | library | Abdulaziz Al-Zahrani | 113 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/113.mp3 | 206 | 29.13 | whole file | decoded |
| 1463 | library | Tawfiq Al-Sayegh | 112 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/112.mp3 | 206 | 15.39 | whole file | decoded |
| 1464 | library | Abdul Basit Abdus Samad | 3 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/003.mp3 | 206 | 5269.14 | whole file | decoded |
| 1465 | library | Salman Al-Otaibi | 11 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/011.mp3 | 206 | 2193.01 | whole file | decoded |
| 1466 | library | Yasser Al-Qurashi | 113 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/113.mp3 | 206 | 29.42 | whole file | decoded |
| 1467 | library | Wadee Al-Yamani | 113 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/113.mp3 | 206 | 27.5 | whole file | decoded |
| 1468 | library | Mahmoud Khalil Al-Husary | 114 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/114.mp3 | 206 | 56.77 | whole file | decoded |
| 1469 | library | Muhammad Siddiq Al-Minshawi | 112 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/112.mp3 | 206 | 18.92 | whole file | decoded |
| 1470 | library | Abdul Rahman Al-Sudais | 114 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/114.mp3 | 206 | 25.1 | whole file | decoded |
| 1471 | library | Muhammad Ayyub | 113 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/113.mp3 | 206 | 35.29 | whole file | decoded |
| 1472 | library | Mustafa Ismail | 112 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/112.mp3 | 206 | 26.31 | whole file | decoded |
| 1473 | library | Ali Jaber | 112 | https://cdn.mp3quran.net/audio/ali-jaber/r1/112.mp3 | 206 | 19.02 | whole file | decoded |
| 1474 | library | Saad Al-Ghamdi | 113 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/113.mp3 | 206 | 29.1 | whole file | decoded |
| 1475 | library | Yasser Al-Dosari | 112 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/112.mp3 | 206 | 11.42 | whole file | decoded |
| 1476 | library | Mishary Rashid Alafasy | 114 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/114.mp3 | 206 | 50.05 | whole file | decoded |
| 1477 | library | Maher Al-Muaiqly | 114 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/114.mp3 | 206 | 30.08 | whole file | decoded |
| 1478 | library | Saud Al-Shuraim | 112 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/112.mp3 | 206 | 12.36 | whole file | decoded |
| 1479 | library | Idris Abkar | 114 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/114.mp3 | 206 | 36.39 | whole file | decoded |
| 1480 | library | Nasser Al-Qatami | 113 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/113.mp3 | 206 | 19.02 | whole file | decoded |
| 1481 | library | Fares Abbad | 3 | https://cdn.mp3quran.net/audio/fares-abbad/r1/003.mp3 | 206 | 3718.87 | whole file | decoded |
| 1482 | library | Khalid Al-Jalil | 113 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/113.mp3 | 206 | 25.94 | whole file | decoded |
| 1483 | library | Bandar Baleela | 113 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/113.mp3 | 206 | 31.63 | whole file | decoded |
| 1484 | library | Muhammad Rifaat | 82 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/082.mp3 | 206 | 635.25 | whole file | decoded |
| 1485 | library | Ahmed Naina | 110 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/110.mp3 | 206 | 32.61 | whole file | decoded |
| 1486 | library | Ali Al-Hudhaifi | 113 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/113.mp3 | 206 | 32.9 | whole file | decoded |
| 1487 | library | Muhammad Jibreel | 112 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/112.mp3 | 206 | 19.29 | whole file | decoded |
| 1488 | library | Salah Al-Budair | 112 | https://cdn.mp3quran.net/audio/salah-budair/r1/112.mp3 | 206 | 17.54 | whole file | decoded |
| 1489 | library | Mahmoud Ali Al-Banna | 114 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/114.mp3 | 206 | 33.08 | whole file | decoded |
| 1490 | library | Abdullah Awad Al-Juhany | 113 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/113.mp3 | 206 | 22.88 | whole file | decoded |
| 1491 | library | Adil Al-Kalbani | 3 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/003.mp3 | 206 | 3489.77 | whole file | decoded |
| 1492 | library | Ibrahim Al-Akhdar | 113 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/113.mp3 | 206 | 34.76 | whole file | decoded |
| 1493 | library | Hazza Al-Balushi | 14 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/014.mp3 | 206 | 995.11 | whole file | decoded |
| 1494 | library | Muhammad Al-Luhaidan | 113 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/113.mp3 | 206 | 28.03 | whole file | decoded |
| 1495 | library | Tawfiq Al-Sayegh | 113 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/113.mp3 | 206 | 24.48 | whole file | decoded |
| 1496 | library | Abu Bakr Al-Shatri | 3 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/003.mp3 | 206 | 4189.07 | whole file | decoded |
| 1497 | library | Hani Al-Rifai | 112 | https://cdn.mp3quran.net/audio/hani-rifai/r1/112.mp3 | 206 | 25.08 | whole file | decoded |
| 1498 | library | Ahmed Al-Ajmi | 3 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/003.mp3 | 206 | 4313.27 | whole file | decoded |
| 1499 | library | Islam Sobhi | 3 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/003.mp3 | 206 | 4461.95 | whole file | decoded |
| 1500 | library | Raad Al-Kurdi | 112 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/112.mp3 | 206 | 18.81 | whole file | decoded |
| 1501 | library | Salah Bukhatir | 114 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/114.mp3 | 206 | 32.08 | whole file | decoded |
| 1502 | library | Khalid Al-Qahtani | 114 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/114.mp3 | 206 | 30.01 | whole file | decoded |
| 1503 | library | Mansour Al-Salimi | 114 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/114.mp3 | 206 | 45.69 | whole file | decoded |
| 1504 | library | Ahmed Al-Nufais | 114 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/114.mp3 | 206 | 48.82 | whole file | decoded |
| 1505 | library | Abdulaziz Al-Zahrani | 114 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/114.mp3 | 206 | 36.75 | whole file | decoded |
| 1506 | library | Wadee Al-Yamani | 114 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/114.mp3 | 206 | 39.02 | whole file | decoded |
| 1507 | library | Abdullah Basfar | 113 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/113.mp3 | 206 | 28.59 | whole file | decoded |
| 1508 | library | Abdul Basit Abdus Samad | 4 | https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/004.mp3 | 206 | 5283.14 | whole file | decoded |
| 1509 | library | Abdul Rahman Al-Sudais | 3 | https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/003.mp3 | 206 | 3369.53 | whole file | decoded |
| 1510 | library | Mahmoud Khalil Al-Husary | 3 | https://cdn.mp3quran.net/audio/mahmoud-husary/r1/003.mp3 | 206 | 6888.29 | whole file | decoded |
| 1511 | library | Muhammad Siddiq Al-Minshawi | 113 | https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/113.mp3 | 206 | 29.97 | whole file | decoded |
| 1512 | library | Mustafa Ismail | 113 | https://cdn.mp3quran.net/audio/mustafa-ismail/r1/113.mp3 | 206 | 38.2 | whole file | decoded |
| 1513 | library | Salman Al-Otaibi | 14 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/014.mp3 | 206 | 1062.52 | whole file | decoded |
| 1514 | library | Muhammad Ayyub | 114 | https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/114.mp3 | 206 | 52.27 | whole file | decoded |
| 1515 | library | Yasser Al-Dosari | 113 | https://cdn.mp3quran.net/audio/yasser-dosari/r1/113.mp3 | 206 | 20.77 | whole file | decoded |
| 1516 | library | Saud Al-Shuraim | 113 | https://cdn.mp3quran.net/audio/saud-shuraim/r1/113.mp3 | 206 | 18.58 | whole file | decoded |
| 1517 | library | Saad Al-Ghamdi | 114 | https://cdn.mp3quran.net/audio/saad-ghamdi/r1/114.mp3 | 206 | 36.1 | whole file | decoded |
| 1518 | library | Yasser Al-Qurashi | 114 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/114.mp3 | 206 | 42.54 | whole file | decoded |
| 1519 | library | Ali Jaber | 113 | https://cdn.mp3quran.net/audio/ali-jaber/r1/113.mp3 | 206 | 29.02 | whole file | decoded |
| 1520 | library | Mishary Rashid Alafasy | 3 | https://cdn.mp3quran.net/audio/mishary-alafasy/r1/003.mp3 | 206 | 4649.87 | whole file | decoded |
| 1521 | library | Nasser Al-Qatami | 114 | https://cdn.mp3quran.net/audio/nasser-qatami/r1/114.mp3 | 206 | 40.7 | whole file | decoded |
| 1522 | library | Maher Al-Muaiqly | 3 | https://cdn.mp3quran.net/audio/maher-muaiqly/r1/003.mp3 | 206 | 3619.1 | whole file | decoded |
| 1523 | library | Idris Abkar | 3 | https://cdn.mp3quran.net/audio/idrees-abkar/r1/003.mp3 | 206 | 4701.88 | whole file | decoded |
| 1524 | library | Fares Abbad | 4 | https://cdn.mp3quran.net/audio/fares-abbad/r1/004.mp3 | 206 | 3811.63 | whole file | decoded |
| 1525 | library | Mahmoud Ali Al-Banna | 4 | https://cdn.mp3quran.net/audio/mahmoud-banna/r1/004.mp3 | 206 | 4717.06 | whole file | decoded |
| 1526 | library | Muhammad Jibreel | 113 | https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/113.mp3 | 206 | 28.32 | whole file | decoded |
| 1527 | library | Ali Al-Hudhaifi | 114 | https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/114.mp3 | 206 | 43.96 | whole file | decoded |
| 1528 | library | Bandar Baleela | 114 | https://cdn.mp3quran.net/audio/bandar-baleela/r1/114.mp3 | 206 | 38.27 | whole file | decoded |
| 1529 | library | Ahmed Naina | 112 | https://cdn.mp3quran.net/audio/ahmad-naina/r1/112.mp3 | 206 | 22.16 | whole file | decoded |
| 1530 | library | Salah Al-Budair | 113 | https://cdn.mp3quran.net/audio/salah-budair/r1/113.mp3 | 206 | 31.1 | whole file | decoded |
| 1531 | library | Khalid Al-Jalil | 114 | https://cdn.mp3quran.net/audio/khalid-jalil/r1/114.mp3 | 206 | 33.15 | whole file | decoded |
| 1532 | library | Abdullah Awad Al-Juhany | 114 | https://cdn.mp3quran.net/audio/abdullah-juhani/r1/114.mp3 | 206 | 27.51 | whole file | decoded |
| 1533 | library | Ibrahim Al-Akhdar | 114 | https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/114.mp3 | 206 | 49.24 | whole file | decoded |
| 1534 | library | Adil Al-Kalbani | 4 | https://cdn.mp3quran.net/audio/adel-kalbani/r1/004.mp3 | 206 | 3629.84 | whole file | decoded |
| 1535 | library | Ahmed Al-Ajmi | 4 | https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/004.mp3 | 206 | 4816.92 | whole file | decoded |
| 1536 | library | Hazza Al-Balushi | 15 | https://cdn.mp3quran.net/audio/hazza-balushi/r1/015.mp3 | 206 | 783.39 | whole file | decoded |
| 1537 | library | Abu Bakr Al-Shatri | 4 | https://cdn.mp3quran.net/audio/abubakr-shatri/r1/004.mp3 | 206 | 4392.83 | whole file | decoded |
| 1538 | library | Hani Al-Rifai | 113 | https://cdn.mp3quran.net/audio/hani-rifai/r1/113.mp3 | 206 | 34.06 | whole file | decoded |
| 1539 | library | Muhammad Al-Luhaidan | 114 | https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/114.mp3 | 206 | 35.29 | whole file | decoded |
| 1540 | library | Tawfiq Al-Sayegh | 114 | https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/114.mp3 | 206 | 30.96 | whole file | decoded |
| 1541 | library | Muhammad Rifaat | 83 | https://cdn.mp3quran.net/audio/muhammad-refaat/r1/083.mp3 | 206 | 1195.55 | whole file | decoded |
| 1542 | library | Khalid Al-Qahtani | 4 | https://cdn.mp3quran.net/audio/khalid-qahtani/r1/004.mp3 | 206 | 4335.83 | whole file | decoded |
| 1543 | library | Mansour Al-Salimi | 3 | https://cdn.mp3quran.net/audio/mansour-salimi/r1/003.mp3 | 206 | 4823.04 | whole file | decoded |
| 1544 | library | Ahmed Al-Nufais | 3 | https://cdn.mp3quran.net/audio/ahmad-nufais/r1/003.mp3 | 206 | 4998.5 | whole file | decoded |
| 1545 | library | Salah Bukhatir | 3 | https://cdn.mp3quran.net/audio/salah-bukhatir/r1/003.mp3 | 206 | 3894.02 | whole file | decoded |
| 1546 | library | Abdullah Basfar | 114 | https://cdn.mp3quran.net/audio/abdullah-basfar/r1/114.mp3 | 206 | 39.74 | whole file | decoded |
| 1547 | library | Islam Sobhi | 4 | https://cdn.mp3quran.net/audio/islam-sobhi/r1/004.mp3 | 206 | 4051.34 | whole file | decoded |
| 1548 | library | Abdulaziz Al-Zahrani | 4 | https://cdn.mp3quran.net/audio/abdulaziz-zahrani/r1/004.mp3 | 206 | 5024.05 | whole file | decoded |
| 1549 | library | Salman Al-Otaibi | 32 | https://cdn.mp3quran.net/audio/salman-otaibi/r1/032.mp3 | 206 | 481.47 | whole file | decoded |
| 1550 | library | Wadee Al-Yamani | 3 | https://cdn.mp3quran.net/audio/wadee-yamani/r1/003.mp3 | 206 | 4585.33 | whole file | decoded |
| 1551 | library | Yasser Al-Qurashi | 3 | https://cdn.mp3quran.net/audio/yasser-qurashi/r1/003.mp3 | 206 | 4986.73 | whole file | decoded |
| 1552 | library | Raad Al-Kurdi | 113 | https://cdn.mp3quran.net/audio/raad-kurdi/r1/113.mp3 | 206 | 34.3 | whole file | decoded |
