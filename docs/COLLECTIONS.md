# Collections

Workout Motions organizes exercises into **collections** (`collection`) paired with dedicated asset folders (`folderName`) and high-level `pillar` labels.

## Verified Public Sample Collections (6 Collections)

The 6 approved records in `samples/dataset.json` map 1-to-1 to the 6 collections showcased in both the Workout Motions catalog comparison and `preview/`:

| Collection (`collection`) | Catalog Comparison Label | Collection Type | Folder (`folderName`) | Pillar (`pillar`) | Sample Background | Sample Aspect Ratio | Sample Record Count |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `Dark Mode Gym` | Dark Background | Gym & Strength | `01_gym_dark_mode` | `1. Gym & Strength` | `dark-charcoal` | `1:1` | 1 (`LCL-01-004`) |
| `Male Grey Gym` | White Background | Gym & Strength | `03_gym_male_grey` | `1. Gym & Strength` | `white` | `1:1` | 1 (`LCL-03-052`) |
| `Male Red Vertical Gym` | Male Character | Gym & Strength | `02_gym_male_red_vertical` | `1. Gym & Strength` | `null` | `null` | 1 (`LCL-02-038`) |
| `Home Female 400` | Female Character | Home & Bodyweight | `05_home_female_400` | `3. Home & Bodyweight` | `white` | `1:1` | 1 (`LCL-05-008`) |
| `Office Workouts` | Office | Workplace Mobility | `11_office_workouts` | `11. Office Workouts` | `white` | `1:1` | 1 (`LCL-11-045`) |
| `Face Yoga` | Face | Facial Fitness | `12_face_yoga` | `12. Face Yoga` | `white` | `1:1` | 1 (`LCL-12-005`) |

> **Important Note on Naming:** The production catalog UI labels `Male Grey Gym` as *White Background* (matching its `"white"` background value), `Dark Mode Gym` as *Dark Background*, `Male Red Vertical Gym` as *Male Character*, `Home Female 400` as *Female Character*, `Office Workouts` as *Office*, and `Face Yoga` as *Face*. The dataset itself uses the exact `collection` strings shown in the first column above.

## Additional Commercial Collections Referenced in Existing Materials

The production Workout Motions website (`src/data/packages.ts` and `src/data/preview-exercises.csv`) references additional collections in the full commercial library (not included in the 6-record public media sample):

- `Functional Male Grey` (`04_functional_male_grey`, pillar `2. Functional Training`)
- `Yoga Female` (`08_yoga_female`, pillar `3. Yoga & Flexibility`)
- Complete Studio commercial packages list **12 exercise collections** across **4 Fitness Pillars** (*Gym & Strength*, *Home & Bodyweight*, *Yoga & Pilates*, *Wellness & Recovery*).

## Integration Guidance

- Group user-facing views using `exercise.collection`.
- Resolve media paths using `exercise.videoFile` directly (do not hardcode collection-to-folder mappings separately when `videoFile` already includes the folder prefix).
- Calculate collection exercise counts dynamically from your loaded JSON array.
