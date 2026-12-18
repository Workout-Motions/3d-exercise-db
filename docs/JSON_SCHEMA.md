# JSON Schema Reference

The formal JSON Schema is defined in [`schemas/exercise.schema.json`](../schemas/exercise.schema.json) (JSON Schema Draft 2020-12). Every record in `samples/dataset.json` adheres strictly to this 25-field structure with `additionalProperties: false`.

## Complete 25-Field Specification

| # | Field Name | JSON Type | Nullable | Required | Description |
| --- | --- | --- | --- | --- | --- |
| 1 | `exerciseId` | `string` | No | Yes | Stable unique identifier (e.g., `"LCL-01-004"`). |
| 2 | `name` | `string` | No | Yes | Primary exercise name as stored in the dataset. |
| 3 | `originalFileName` | `string` | No | Yes | Original source filename label. |
| 4 | `aliases` | `string[]` | No | Yes | Alternative names or common synonyms. |
| 5 | `pillar` | `string` | No | Yes | Pillar label stored in the record (e.g., `"1. Gym & Strength"`). |
| 6 | `collection` | `string` | No | Yes | Collection name (e.g., `"Dark Mode Gym"`). |
| 7 | `folderName` | `string` | No | Yes | Collection asset folder name (e.g., `"01_gym_dark_mode"`). |
| 8 | `videoFile` | `string` | No | Yes | Relative MP4 path from the assets root (e.g., `"01_gym_dark_mode/workout/barbell_back_squat.mp4"`). |
| 9 | `background` | `string \| null` | **Yes** | Yes | Visual background label (`"white"`, `"dark-charcoal"`) or `null` if unspecified. |
| 10 | `aspectRatio` | `string \| null` | **Yes** | Yes | Frame aspect ratio (`"1:1"`, etc.) or `null` if unspecified. |
| 11 | `bodyPart` | `string` | No | Yes | Primary anatomical region (`"legs"`, `"arms"`, `"shoulders"`, `"face"`). |
| 12 | `primaryMuscles` | `string[]` | No | Yes | Primary target muscles (non-empty array). |
| 13 | `secondaryMuscles` | `string[]` | No | Yes | Assisting or stabilizing muscles. |
| 14 | `hasMuscleHighlight` | `boolean` | No | Yes | Whether the video includes explicit muscle-highlight overlays. |
| 15 | `equipment` | `string[]` | No | Yes | Required equipment list (e.g., `["barbell", "weight plates", "squat rack"]` or `["bodyweight"]`). |
| 16 | `difficulty` | `string` | No | Yes | Difficulty level (e.g., `"beginner"`, `"intermediate"`). |
| 17 | `category` | `string` | No | Yes | Exercise category (e.g., `"strength"`, `"flexibility"`, `"mobility"`). |
| 18 | `movementPattern` | `string` | No | Yes | Movement pattern (e.g., `"squat"`, `"hinge"`, `"isolation"`, `"rotation"`). |
| 19 | `forceType` | `string` | No | Yes | Force direction/type (e.g., `"push"`, `"pull"`, `"static"`). |
| 20 | `mechanics` | `string` | No | Yes | Joint mechanics (`"compound"`, `"isolation"`). |
| 21 | `isUnilateral` | `boolean` | No | Yes | `true` for single-side movements; `false` otherwise. |
| 22 | `tags` | `string[]` | No | Yes | Descriptive tags for grouping and classification. |
| 23 | `isActive` | `boolean` | No | Yes | Indicates whether the record is active in the dataset. |
| 24 | `description` | `string[]` | No | Yes | Summary description paragraph(s). |
| 25 | `instructions` | `string[]` | No | Yes | Ordered execution steps. |

## Example JSON Record (`LCL-01-004`)

```json
{
  "exerciseId": "LCL-01-004",
  "name": "barbell_back_squat",
  "originalFileName": "barbell_back_squat",
  "aliases": ["Back Squat", "Barbell Squat"],
  "pillar": "1. Gym & Strength",
  "collection": "Dark Mode Gym",
  "folderName": "01_gym_dark_mode",
  "videoFile": "01_gym_dark_mode/workout/barbell_back_squat.mp4",
  "background": "dark-charcoal",
  "aspectRatio": "1:1",
  "bodyPart": "legs",
  "primaryMuscles": ["quadriceps", "gluteus maximus"],
  "secondaryMuscles": ["hamstrings", "adductors", "erector spinae", "rectus abdominis"],
  "hasMuscleHighlight": false,
  "equipment": ["barbell", "weight plates", "squat rack"],
  "difficulty": "intermediate",
  "category": "strength",
  "movementPattern": "squat",
  "forceType": "push",
  "mechanics": "compound",
  "isUnilateral": false,
  "tags": ["lower body", "leg strength", "quad focused", "glute development", "barbell training", "free weights"],
  "isActive": true,
  "description": [
    "A primary lower-body compound lift for developing overall leg strength, muscle mass, and full-body stability. It primarily targets the quadriceps and gluteus maximus while heavily recruiting the hamstrings, adductors, and spinal erectors."
  ],
  "instructions": [
    "Position the barbell across your upper back in a squat rack, grip it firmly, and unrack by standing tall.",
    "Take two controlled steps back and set your feet roughly shoulder-width apart with toes slightly turned out.",
    "Inhale deeply into your torso, brace your core, and keep your spine neutral.",
    "Bend at the hips and knees to descend until your thighs are at least parallel to the floor.",
    "Drive through your whole foot to stand back up to the starting position while maintaining a steady torso angle."
  ]
}
```

## Notes for Implementers

- Always handle `background === null` and `aspectRatio === null` gracefully (as seen in `LCL-02-038`).
- Treat `videoFile` as the complete relative path under your media root—do not prepend `folderName`, because `folderName` is already the leading segment of `videoFile`.
- Preserve `name` as stored when matching records, and optionally format underscores if displaying human-friendly headings in UI.
