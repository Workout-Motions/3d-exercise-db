# Workout Motions

[![Dataset Validation](https://img.shields.io/badge/validation-25--field%20schema%20verified-047857)](./docs/DATA_VALIDATION.md)
[![Free Sample](https://img.shields.io/badge/free%20sample-6%20exercises%20%7C%206%20collections-0f172a)](./samples/dataset.json)
[![Formats](https://img.shields.io/badge/formats-JSON%20%2B%20CSV%20%2B%20MP4-059669)](./docs/DATASET_OVERVIEW.md)
[![Sample Terms](https://img.shields.io/badge/sample%20assets-evaluation%20%26%20testing%20only-b45309)](./LICENSE.md)

**Workout Motions** provides studio-grade **3D exercise animation assets** and **structured exercise metadata** built for developers, fitness apps, and digital wellness platforms.

This repository is the **free 6-exercise sample dataset** (6 MP4 animations across 6 collections with synchronized JSON, CSV, JSON Schema, validation scripts, and an interactive preview) so you can test the data structure locally before licensing the **complete 1,500+ exercise commercial collection** on [Workout Motions](https://workoutmotions.com).

[![Explore Live Preview](https://img.shields.io/badge/Explore_Live_Preview-047857?style=for-the-badge)](https://workoutmotionsofficial.github.io/workout-motions-free-exercise-dataset/preview/) [![Explore Full Collection](https://img.shields.io/badge/Explore_Full_Collection-059669?style=for-the-badge)](https://workoutmotions.com) [![View Source Code](https://img.shields.io/badge/View_Source_Code-0f172a?style=for-the-badge)](https://github.com/workoutmotionsofficial/workout-motions-free-exercise-dataset) [![Contact Support](https://img.shields.io/badge/Contact_Support-334155?style=for-the-badge)](mailto:support@workoutmotions.com)

🌐 **Visit our official website:** https://workoutmotions.com

---

## Navigation

[Overview](#project-overview) · [What Makes It Useful](#what-makes-workout-motions-useful) · [Perfect For](#perfect-for) · [Explore Collections](#explore-our-free-exercise-collection) · [Comparison](#collection-comparison-overview) · [Metadata](#exercise-metadata-25-verified-fields) · [Taxonomies](#dataset-taxonomies) · [Examples](#json--csv-examples) · [Local Usage](#local-usage) · [Validation](#dataset-validation) · [Licensing](#licensing--sample-terms) · [Contributing](#contributing)

---

## What Makes Workout Motions Useful?

- 🎬 **6 free 3D exercise animation videos** ([`public/assets/`](./public/assets/)) with matching JPEG thumbnails ([`public/thumbnails/`](./public/thumbnails/)).
- 📄 **Matching JSON and CSV exercise records** ([`samples/dataset.json`](./samples/dataset.json) and [`samples/dataset.csv`](./samples/dataset.csv)) with 100% parity.
- 🧩 **Structured 25-field exercise metadata schema** preserving identifiers, collections, descriptions, and instructions.
- ✅ **JSON Schema for data structure validation** ([`schemas/exercise.schema.json`](./schemas/exercise.schema.json), Draft 2020-12).
- 🛠️ **Dataset validation scripts** ([`scripts/`](./scripts/)) to audit syntax, field types, asset paths, and JSON/CSV consistency.
- 🖥️ **Interactive exercise preview** ([`preview/`](./preview/)) for browsing all six collections and inspecting exercise metadata.
- 💪 **Exercise names, muscle information, equipment, and movement metadata** where available.
- 📁 **Developer-friendly dataset organization** ready to inspect, validate, and prototype locally without a backend.
- 🏋️ **Suitable for fitness apps, workout platforms, and exercise-related development projects.**

## Perfect For

- Fitness app developers
- Workout and exercise platform builders
- Health and wellness technology companies
- Personal training applications
- Fitness research and data projects
- AI-powered fitness application developers

---

## Project Overview

This free developer starter repository provides everything you need to evaluate, validate, and prototype with the **Workout Motions** structured exercise data model:

- **6 Free MP4 Exercise Animations:** Approved sample 3D workout videos ([`public/assets/`](./public/assets/)) with matching JPEG thumbnails ([`public/thumbnails/`](./public/thumbnails/)).
- **6 Matching JSON Exercise Records:** Synchronized sample dataset in [`samples/dataset.json`](./samples/dataset.json).
- **6 Matching CSV Exercise Records:** Tabular counterpart in [`samples/dataset.csv`](./samples/dataset.csv) with 100% field parity.
- **25-Field JSON Schema:** Formal JSON Schema Draft 2020-12 definition in [`schemas/exercise.schema.json`](./schemas/exercise.schema.json).
- **Exercise Metadata & Developer Documentation:** Complete field references, taxonomies, and validation guides in [`docs/`](./docs/).
- **Read-Only Validation Tooling:** Zero-dependency Node.js scripts ([`scripts/`](./scripts/)) verifying syntax, field types, uniqueness, asset paths, and JSON/CSV parity.
- **Interactive Collection Preview:** Static GitHub Pages web showcase ([`preview/`](./preview/)) featuring a 6-card collection comparison view, 6-per-page exercise gallery, synchronized metadata panel, and smart lazy video loading.

> **Free Sample vs. Complete Collection:** This free repository includes **6 exercise records** spanning **6 collections** (`21.47 MiB` of MP4 assets and `170.1 KiB` of thumbnails) strictly for **private testing, evaluation, preview, local development, integration testing, and private/internal non-production prototypes** (publicly accessible demos and commercial or production use are prohibited). Visit **[https://workoutmotions.com](https://workoutmotions.com)** to purchase the applicable commercial license covering the complete **1,500+ exercise collection** across 12 collections.

---

# Explore Our Free Exercise Collection

Preview **Workout Motions** directly inside this README using a native GitHub MP4 video player—or launch the [Live Interactive Preview](https://workoutmotionsofficial.github.io/workout-motions-free-exercise-dataset/preview/) to inspect all six sample collections, full 25-field exercise metadata, and step-by-step instructions.

<div align="center">
<table>
<tr>
<td width="640" align="center" valign="top">

<br />

<sup><strong>DARK MODE GYM</strong> · Dark Background · Gym &amp; Strength</sup>

<h2>Barbell Back Squat</h2>

https://github.com/user-attachments/assets/591f157b-02ed-47d1-9440-2bb78673723d

<hr />

<p>
<sub>Original dataset name: <code>barbell_back_squat</code> · Video: <code>barbell_back_squat.mp4</code> · Poster: <a href="./public/thumbnails/01_gym_dark_mode/workout/barbell_back_squat.jpg"><code>barbell_back_squat.jpg</code></a></sub>
</p>

<p>
<kbd>Strength</kbd> <kbd>Legs</kbd> <kbd>Intermediate</kbd>
</p>

<sub><strong>Primary Muscles:</strong> quadriceps, gluteus maximus · <strong>Equipment:</strong> barbell, weight plates, squat rack</sub>

<br /><br />

</td>
</tr>
</table>
</div>

---

## Collection Comparison Overview

The interactive preview compares **six verified Workout Motions collections** derived directly from the dataset's `collection` field:

| Collection | Catalog Comparison Title | Collection Type | Sample Count | Formats |
| --- | --- | --- | --- | --- |
| `Dark Mode Gym` | Dark Background | Gym & Strength | 1 | MP4, JSON, CSV |
| `Male Grey Gym` | White Background | Gym & Strength | 1 | MP4, JSON, CSV |
| `Male Red Vertical Gym` | Male Character | Gym & Strength | 1 | MP4, JSON, CSV |
| `Home Female 400` | Female Character | Home & Bodyweight | 1 | MP4, JSON, CSV |
| `Office Workouts` | Office | Workplace Mobility | 1 | MP4, JSON, CSV |
| `Face Yoga` | Face | Facial Fitness | 1 | MP4, JSON, CSV |

See [`docs/COLLECTIONS.md`](./docs/COLLECTIONS.md) for collection relationships and naming details.

---

## Dataset Features

- **25-Field Canonical Schema:** Consistent field order across both JSON objects and CSV columns.
- **Preserved Identifiers & Folder Mapping:** Every record maps directly from `videoFile` to its MP4 file without modifying original names or IDs.
- **Nullable-Safe Fields:** Explicitly documents nullable fields (`background`, `aspectRatio`) as `string | null` in JSON and empty strings in CSV.
- **Rich Coaching Content:** Includes multi-paragraph `description[]`, ordered `instructions[]`, `aliases[]`, and `tags[]`.
- **Zero-Dependency Validation:** Audit any conforming JSON/CSV dataset with built-in Node.js modules only.

---

## Exercise Metadata (25 Verified Fields)

| Category | Fields |
| --- | --- |
| **Identification** | `exerciseId`, `name`, `originalFileName`, `aliases[]`, `isActive` |
| **Collection & Media** | `pillar`, `collection`, `folderName`, `videoFile`, `background`, `aspectRatio`, `hasMuscleHighlight` |
| **Anatomy** | `bodyPart`, `primaryMuscles[]`, `secondaryMuscles[]` |
| **Training Classification** | `equipment[]`, `difficulty`, `category`, `movementPattern`, `forceType`, `mechanics`, `isUnilateral` |
| **Discovery & Coaching** | `tags[]`, `description[]`, `instructions[]` |

Full field definitions and types are documented in [`docs/JSON_SCHEMA.md`](./docs/JSON_SCHEMA.md) and [`docs/CSV_SCHEMA.md`](./docs/CSV_SCHEMA.md).

---

## Dataset Taxonomies

Verified values observed in the 6 free sample records (`samples/dataset.json`):

- **Exercise Categories (`category`):** `strength` (4), `flexibility` (1), `mobility` (1) — see [`docs/EXERCISE_CATEGORIES.md`](./docs/EXERCISE_CATEGORIES.md)
- **Body Parts (`bodyPart`):** `legs` (2), `arms` (2), `shoulders` (1), `face` (1) — see [`docs/MUSCLE_GROUPS.md`](./docs/MUSCLE_GROUPS.md)
- **Primary Muscle Groups (`primaryMuscles[]`):** `gluteus maximus` (2), `hamstrings` (1), `quadriceps` (1), `triceps brachii` (1), `biceps brachii` (1), `rotator cuff` (1), `deltoids` (1), `buccinator` (1), `zygomaticus major` (1) — see [`docs/MUSCLE_GROUPS.md`](./docs/MUSCLE_GROUPS.md)
- **Equipment (`equipment[]`):** `bodyweight` (2), `barbell` (1), `weight plates` (1), `squat rack` (1), `cable machine` (1), `V-bar attachment` (1), `dumbbells` (1), `incline bench` (1), `chair` (1) — see [`docs/EQUIPMENT.md`](./docs/EQUIPMENT.md)
- **Difficulty Levels (`difficulty`):** `beginner` (5), `intermediate` (1) — see [`docs/EXERCISE_CATEGORIES.md`](./docs/EXERCISE_CATEGORIES.md)
- **Movement Patterns (`movementPattern`):** `isolation` (3), `hinge` (1), `squat` (1), `rotation` (1) — see [`docs/MOVEMENT_PATTERNS.md`](./docs/MOVEMENT_PATTERNS.md)

---

## JSON & CSV Examples

### JSON Example (`samples/dataset.json`)

```json
{
  "exerciseId": "LCL-03-052",
  "name": "Dumbbell Spider Curl",
  "originalFileName": "Dumbbell Spider Curl",
  "aliases": ["Prone Incline Dumbbell Curl", "Chest-Supported Dumbbell Curl"],
  "pillar": "1. Gym & Strength",
  "collection": "Male Grey Gym",
  "folderName": "03_gym_male_grey",
  "videoFile": "03_gym_male_grey/workout/dumbbell_spider_curl.mp4",
  "background": "white",
  "aspectRatio": "1:1",
  "bodyPart": "arms",
  "primaryMuscles": ["biceps brachii"],
  "secondaryMuscles": ["brachialis", "brachioradialis", "forearm flexors"],
  "hasMuscleHighlight": false,
  "equipment": ["dumbbells", "incline bench"],
  "difficulty": "beginner",
  "category": "strength",
  "movementPattern": "isolation",
  "forceType": "pull",
  "mechanics": "isolation",
  "isUnilateral": false,
  "tags": ["upper body", "biceps peak", "strict isolation", "arm hypertrophy", "dumbbell training"],
  "isActive": true,
  "description": [
    "A chest-supported dumbbell curl performed face-down on an incline bench to completely eliminate body momentum and maximize peak contraction of the biceps. Primarily targets the biceps brachii, assisted by the brachialis and forearm flexors."
  ],
  "instructions": [
    "Lie face-down on a 45-degree incline bench with your upper chest near the top edge and feet planted firmly.",
    "Hold dumbbells with palms facing forward and let your arms hang straight down perpendicular to the floor.",
    "Keep your upper arms stationary and curl both dumbbells upward toward your shoulders.",
    "Pause briefly at the top to squeeze your biceps hard.",
    "Lower the dumbbells slowly back to full extension without swinging."
  ]
}
```

### CSV Example (`samples/dataset.csv`)

```csv
exerciseId,name,originalFileName,aliases,pillar,collection,folderName,videoFile,background,aspectRatio,bodyPart,primaryMuscles,secondaryMuscles,hasMuscleHighlight,equipment,difficulty,category,movementPattern,forceType,mechanics,isUnilateral,tags,isActive,description,instructions
LCL-03-052,Dumbbell Spider Curl,Dumbbell Spider Curl,"[""Prone Incline Dumbbell Curl"", ""Chest-Supported Dumbbell Curl""]",1. Gym & Strength,Male Grey Gym,03_gym_male_grey,03_gym_male_grey/workout/dumbbell_spider_curl.mp4,white,1:1,arms,"[""biceps brachii""]","[""brachialis"", ""brachioradialis"", ""forearm flexors""]",False,"[""dumbbells"", ""incline bench""]",beginner,strength,isolation,pull,isolation,False,"[""upper body"", ""biceps peak"", ""strict isolation"", ""arm hypertrophy"", ""dumbbell training""]",True,"[""A chest-supported dumbbell curl performed face-down on an incline bench to completely eliminate body momentum and maximize peak contraction of the biceps. Primarily targets the biceps brachii, assisted by the brachialis and forearm flexors.""]","[""Lie face-down on a 45-degree incline bench with your upper chest near the top edge and feet planted firmly."", ""Hold dumbbells with palms facing forward and let your arms hang straight down perpendicular to the floor."", ""Keep your upper arms stationary and curl both dumbbells upward toward your shoulders."", ""Pause briefly at the top to squeeze your biceps hard."", ""Lower the dumbbells slowly back to full extension without swinging.""]"
```

---

## Local Usage

Clone or download the repository, then start any static HTTP server from the repository root to launch the interactive preview:

```bash
npx serve .
```

Open `http://localhost:3000/preview/` in your browser. For full setup and GitHub Pages deployment steps, read [`docs/GETTING_STARTED.md`](./docs/GETTING_STARTED.md).

---

## Dataset Validation

Run the read-only validation scripts using Node.js (v18+):

```bash
node scripts/validate-json.js
node scripts/validate-csv.js
node scripts/validate-dataset.js
node scripts/generate-statistics.js
```

All validation scripts verify data integrity without modifying or rewriting `samples/dataset.json` or `samples/dataset.csv`. See [`docs/DATA_VALIDATION.md`](./docs/DATA_VALIDATION.md) for full details.

---

## Documentation Index

- [`docs/GETTING_STARTED.md`](./docs/GETTING_STARTED.md)
- [`docs/DATASET_OVERVIEW.md`](./docs/DATASET_OVERVIEW.md)
- [`docs/JSON_SCHEMA.md`](./docs/JSON_SCHEMA.md)
- [`docs/CSV_SCHEMA.md`](./docs/CSV_SCHEMA.md)
- [`docs/COLLECTIONS.md`](./docs/COLLECTIONS.md)
- [`docs/EXERCISE_CATEGORIES.md`](./docs/EXERCISE_CATEGORIES.md)
- [`docs/MUSCLE_GROUPS.md`](./docs/MUSCLE_GROUPS.md)
- [`docs/EQUIPMENT.md`](./docs/EQUIPMENT.md)
- [`docs/MOVEMENT_PATTERNS.md`](./docs/MOVEMENT_PATTERNS.md)
- [`docs/DATA_VALIDATION.md`](./docs/DATA_VALIDATION.md)
- [`docs/LICENSING.md`](./docs/LICENSING.md)

---

## Licensing & Sample Terms

- **Free sample assets (`samples/dataset.json`, `samples/dataset.csv`, `public/assets/`, `public/thumbnails/`):** Provided strictly for **private testing, evaluation, preview, local development, integration testing, and private/internal non-production prototypes and demonstrations**. **Publicly accessible demos containing sample videos or dataset assets are not permitted.** Publishing sample assets in released applications, websites, commercial products, or production environments, or reselling/redistributing them, is prohibited. Commercial use requires purchasing the applicable Workout Motions commercial license. See [`LICENSE.md`](./LICENSE.md) and [`docs/LICENSING.md`](./docs/LICENSING.md).
- **Developer tools & documentation (`schemas/`, `scripts/`, `preview/`, `docs/`, `README.md`):** Maintained separately from the sample media and dataset; specific licensing terms are pending a separate decision by Workout Motions.
- **Full commercial collection (1,500+ exercises):** Licensed separately through **[https://workoutmotions.com](https://workoutmotions.com)** and governed exclusively by **[https://workoutmotions.com/license](https://workoutmotions.com/license)**.

---

## Contributing

Contributions to documentation, validation scripts, and the static preview showcase are welcome. Please read [`CONTRIBUTING.md`](./CONTRIBUTING.md) and [`SECURITY.md`](./SECURITY.md) before opening a pull request.

## Contact

- **Official Website:** [https://workoutmotions.com](https://workoutmotions.com)
- **Support & Licensing:** [support@workoutmotions.com](mailto:support@workoutmotions.com)
