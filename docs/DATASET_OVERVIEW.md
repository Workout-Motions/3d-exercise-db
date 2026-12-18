# Dataset Overview

The Workout Motions exercise dataset pairs structured, developer-ready exercise metadata with 3D workout animation MP4 files. Each exercise record contains **25 verified fields** covering identifiers, collection grouping, anatomical targeting, training classification, biomechanical metadata, descriptions, and step-by-step instructions.

## Public Sample Scope vs. Commercial Library

- **This public repository (`samples/`):** Contains **6 verified sample records** across **6 collections**, paired with their 6 approved MP4 videos (`public/assets/`) and 6 JPEG thumbnails (`public/thumbnails/`). It is designed for schema evaluation, tooling validation, and collection previewing.
- **Full commercial packages ([workoutmotions.com](https://workoutmotions.com/)):** The production Workout Motions product catalog describes a commercial library of 1,500+ 3D exercise videos across 12 collections and 4 high-level fitness pillars (*Gym & Strength*, *Home & Bodyweight*, *Yoga & Pilates*, *Wellness & Recovery*), delivered in JSON and CSV formats under a commercial license.

## Core Design Principles

1. **Consistent 25-Field Record Structure:** Both JSON and CSV formats expose the exact same 25 columns/properties in the same canonical order.
2. **Relative Asset Mapping:** Every record includes `folderName` (the collection directory) and `videoFile` (the authoritative relative path from the assets root, e.g. `01_gym_dark_mode/workout/barbell_back_squat.mp4`).
3. **Preserved Original Values:** Exercise identifiers (`exerciseId`), collection names (`collection`), filenames (`originalFileName`), and nullable attributes (`background`, `aspectRatio`) are preserved verbatim without silent mutations.
4. **Static-First Portability:** Applications can bundle `dataset.json` locally or host it alongside the media directory on any static CDN or GitHub Pages site without requiring a backend database.

## Verified Sample Statistics (6 Records)

| Metric | Observed Value in `samples/dataset.json` |
| --- | --- |
| Total records | 6 |
| Active records (`isActive: true`) | 6 |
| Distinct collections | 6 |
| Distinct `bodyPart` values | 4 (`legs`, `arms`, `shoulders`, `face`) |
| Distinct `difficulty` values | 2 (`beginner`, `intermediate`) |
| Distinct `category` values | 3 (`strength`, `flexibility`, `mobility`) |
| Distinct `movementPattern` values | 4 (`hinge`, `squat`, `isolation`, `rotation`) |
| Records with `hasMuscleHighlight: true` | 0 |
| Records with `isUnilateral: true` | 1 (`LCL-05-008`) |

Run `node scripts/generate-statistics.js` at any time to compute live statistics directly from `samples/dataset.json`.
