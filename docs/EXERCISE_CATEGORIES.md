# Exercise Categories & Difficulty Levels

Each record in the Workout Motions dataset classifies training intent using `category`, `difficulty`, `forceType`, `mechanics`, and `isUnilateral`.

## Categories (`category`)

Observed values in `samples/dataset.json`:

| Category | Sample Count | Verified Sample Records | Description |
| --- | --- | --- | --- |
| `strength` | 4 | `LCL-01-004`, `LCL-02-038`, `LCL-03-052`, `LCL-12-005` | Resistance and muscular strength exercises across gym, bodyweight, and isometric movements. |
| `flexibility` | 1 | `LCL-05-008` | Static stretching and range-of-motion elongation exercises. |
| `mobility` | 1 | `LCL-11-045` | Controlled joint-range drills such as seated shoulder rotations. |

*(Additional categories such as `cardio` appear in broader Workout Motions metadata materials.)*

## Difficulty Levels (`difficulty`)

Observed values in `samples/dataset.json`:

| Difficulty | Sample Count | Verified Sample Records |
| --- | --- | --- |
| `beginner` | 5 | `LCL-05-008`, `LCL-02-038`, `LCL-03-052`, `LCL-11-045`, `LCL-12-005` |
| `intermediate` | 1 | `LCL-01-004` |

*(Higher-skill movements in commercial packages also use `advanced`.)*

## Mechanics & Force Types

| Field | Observed Values in Sample | Meaning |
| --- | --- | --- |
| `mechanics` | `compound` (2), `isolation` (4) | Multi-joint vs. single-joint movement classification. |
| `forceType` | `push` (2), `pull` (1), `static` (3) | Primary directional force or isometric/static hold. |
| `isUnilateral` | `true` (1), `false` (5) | Whether the movement loads or stretches one side at a time. |
