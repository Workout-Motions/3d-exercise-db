# Equipment

The `equipment` field is always a `string[]` array listing every equipment item needed or referenced by an exercise. Bodyweight exercises store `["bodyweight"]` rather than an empty array.

## Observed Equipment Values in `samples/dataset.json`

| Equipment Item | Sample Count | Exercises Using Item |
| --- | --- | --- |
| `bodyweight` | 2 | `LCL-05-008`, `LCL-12-005` |
| `barbell` | 1 | `LCL-01-004` |
| `weight plates` | 1 | `LCL-01-004` |
| `squat rack` | 1 | `LCL-01-004` |
| `cable machine` | 1 | `LCL-02-038` |
| `V-bar attachment` | 1 | `LCL-02-038` |
| `dumbbells` | 1 | `LCL-03-052` |
| `incline bench` | 1 | `LCL-03-052` |
| `chair` | 1 | `LCL-11-045` |

## Implementation Notes

- Expect multi-item arrays for compound gym setups (for example, `["barbell", "weight plates", "squat rack"]`).
- Treat `equipment` case-insensitively when grouping or formatting labels (note `"V-bar attachment"` uses uppercase `"V"` while other entries are lowercase).
