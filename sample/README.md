# Workout Motions — Sample Dataset & 3D MP4 Videos

This directory contains the official **Workout Motions** free sample dataset and matching 3D exercise MP4 videos for private evaluation, local development, and integration testing.

## What Is Included

- **6 structured exercise records** using the full 25-field Workout Motions schema:
  - `sample.json` — Structured JSON array of the 6 sample exercises.
  - `sample.csv` — Matching tabular CSV dataset containing the exact same 6 exercise records.
- **6 real 3D MP4 exercise animations** in `videos/`:
  - `videos/aeroplan_leg_backward_stretch.mp4` (`LCL-05-008` — Aeroplan Leg Backward Stretch)
  - `videos/barbell_back_squat.mp4` (`LCL-01-004` — barbell_back_squat)
  - `videos/cable_tricep_pushdown_v_bar_attachment.mp4` (`LCL-02-038` — Cable Tricep Pushdown (V-Bar attachment)))
  - `videos/dumbbell_spider_curl.mp4` (`LCL-03-052` — Dumbbell Spider Curl)
  - `videos/seated_shoulder_rotate.mp4` (`LCL-11-045` — Seated Shoulder Rotate)
  - `videos/cheek_firming_press.mp4` (`LCL-12-005` — Cheek Firming Press)

## Accessing the Videos

Each record in `sample.json` and `sample.csv` includes a `videoFile` field pointing directly to its matching MP4 file relative to the repository root (for example, `sample/videos/barbell_back_squat.mp4`).

From the repository root, you can load `sample/sample.json` and play the corresponding video via `./${exercise.videoFile}` (or `./sample/videos/<filename>.mp4`).

## Relationship to the Full Dataset

This 6-exercise sample is a small, representative slice of the complete **Workout Motions** library, which includes **1,500+ structured exercises** across **12 exercise collections** with synchronized JSON & CSV datasets and 3D MP4 animations.

- **Official Website:** [https://workoutmotions.com](https://workoutmotions.com)
- **Exercise Catalog:** [https://workoutmotions.com/catalog](https://workoutmotions.com/catalog)
- **Pricing & Commercial Packages:** [https://workoutmotions.com/pricing](https://workoutmotions.com/pricing)
- **Developer Integration:** [https://workoutmotions.com/developer-integration](https://workoutmotions.com/developer-integration)

## Licensing & Usage Restrictions

The files in `sample/` are provided strictly under the **Evaluation-Only License** defined in [`../LICENSE.md`](../LICENSE.md):

- **Permitted:** Private testing, evaluation, inspecting metadata and schema, local development, integration testing, and private/internal non-production prototypes.
- **Prohibited:** Commercial use, production deployment, publicly accessible demos, paid products or subscriptions, redistribution, resale, sublicensing, or repackaging as a competing exercise library.

For commercial or production use, purchase an applicable commercial license at [https://workoutmotions.com/pricing](https://workoutmotions.com/pricing). Full commercial license terms are available at [https://workoutmotions.com/license](https://workoutmotions.com/license).
