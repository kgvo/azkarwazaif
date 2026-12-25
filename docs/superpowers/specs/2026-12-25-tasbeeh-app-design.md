# Tasbeeh & Daily Duas PWA - Design Specification

**Date:** 2026-12-25  
**Topic:** Islamic Tasbeeh and Duas Progressive Web App (PWA)

## Overview
A mobile-optimized Progressive Web App designed for daily Islamic tasbeehat, post-namaz supplications, Surah Al-Kawthar, Dua Husain, and special post-Isha wazifa, featuring pristine Arabic typography (Amiri & Nastaliq) and interactive tap counters.

## Requirements & Scope
- **Post-Namaz:** Darood-e-Ibrahimi (x12), Ayatul Kursi (x1) + Wala Yauduhu Hifzuhuma (x21).
- **Kawthar & Dua Husain:** Surah Al-Kawthar (x12), complete Dua Husain (x3).
- **Daily Tasbeehat (100x each):** Short Durood, Astaghfirullah, Hawqala/Istia'adha, Kalimah Tayyibah (99 + 1).
- **Before Sleep:** Tasbeeh Fatimah Zahra (33/33/34).
- **After Isha Wazifa (1001x):** A'udhu billah, Bismillah, and Bismillah al-Wasi'u jalla jalaluhu (with 11x Durood first and last).
- **Features:** Clean Arabic scripts without confusing diacritics where requested, interactive counters with completion alerts, and PWA offline capability.

## Architecture
- Single-file PWA architecture (`index.html`) using HTML5, CSS3, and Vanilla JavaScript.
- Embedded Google Fonts (Amiri & Noto Nastaliq Urdu) for authentic rendering.
- State management via JavaScript memory/localStorage.
