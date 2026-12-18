# Muscle Groups & Body Parts

Workout Motions records separate broad anatomical grouping (`bodyPart`) from granular muscle targeting (`primaryMuscles[]` and `secondaryMuscles[]`).

## Body Parts (`bodyPart`)

Observed values in `samples/dataset.json`:

| `bodyPart` | Sample Count | Sample Exercises |
| --- | --- | --- |
| `legs` | 2 | `LCL-05-008` (Aeroplan Leg Backward Stretch), `LCL-01-004` (barbell_back_squat) |
| `arms` | 2 | `LCL-02-038` (Cable Tricep Pushdown (V-Bar attachment))), `LCL-03-052` (Dumbbell Spider Curl) |
| `shoulders` | 1 | `LCL-11-045` (Seated Shoulder Rotate) |
| `face` | 1 | `LCL-12-005` (Cheek Firming Press) |

## Primary & Secondary Muscles (`primaryMuscles[]`, `secondaryMuscles[]`)

All muscles stored in `samples/dataset.json` use lowercase anatomical naming:

| Exercise ID | Body Part | `primaryMuscles` | `secondaryMuscles` |
| --- | --- | --- | --- |
| `LCL-05-008` | `legs` | `hamstrings`, `gluteus maximus` | `gluteus medius`, `erector spinae`, `iliopsoas` |
| `LCL-01-004` | `legs` | `quadriceps`, `gluteus maximus` | `hamstrings`, `adductors`, `erector spinae`, `rectus abdominis` |
| `LCL-02-038` | `arms` | `triceps brachii` | `anconeus`, `forearm flexors` |
| `LCL-03-052` | `arms` | `biceps brachii` | `brachialis`, `brachioradialis`, `forearm flexors` |
| `LCL-11-045` | `shoulders` | `rotator cuff`, `deltoids` | `rhomboids`, `pectoralis major`, `trapezius` |
| `LCL-12-005` | `face` | `buccinator`, `zygomaticus major` | `orbicularis oris`, `risorius` |

## Muscle Highlight Flag (`hasMuscleHighlight`)

`hasMuscleHighlight` is a boolean indicating whether the source video includes explicit animated muscle-highlight overlays. In the 6 public sample records, `hasMuscleHighlight` is `false`.
