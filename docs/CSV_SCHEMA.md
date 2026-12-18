# CSV Schema Reference

`samples/dataset.csv` provides a RFC 4180-compatible UTF-8 CSV representation of the exact same 6 exercise records and 25 columns as `samples/dataset.json`.

## Column Header Order

```csv
exerciseId,name,originalFileName,aliases,pillar,collection,folderName,videoFile,background,aspectRatio,bodyPart,primaryMuscles,secondaryMuscles,hasMuscleHighlight,equipment,difficulty,category,movementPattern,forceType,mechanics,isUnilateral,tags,isActive,description,instructions
```

## Type Encoding Rules (Verified Against `samples/dataset.csv`)

| Data Type | Fields | CSV Representation | Parsing Guidance |
| --- | --- | --- | --- |
| **String** | `exerciseId`, `name`, `originalFileName`, `pillar`, `collection`, `folderName`, `videoFile`, `bodyPart`, `difficulty`, `category`, `movementPattern`, `forceType`, `mechanics` | Standard CSV string (quoted when containing commas or quotes). | Read directly as string. |
| **Nullable String** | `background`, `aspectRatio` | Empty cell (`""`) when `null` in JSON; string value otherwise (e.g., `"white"`, `"1:1"`). | Convert empty string `""` back to `null`. |
| **String Array** | `aliases`, `primaryMuscles`, `secondaryMuscles`, `equipment`, `tags`, `description`, `instructions` | JSON-encoded array inside a double-quoted CSV cell with doubled inner quotes (`""`). | Parse cell string with `JSON.parse(cell)`. |
| **Boolean** | `hasMuscleHighlight`, `isUnilateral`, `isActive` | Title-case string `"True"` or `"False"`. | Normalize with `cell.trim().toLowerCase() === "true"`. |

## Example Parsing (Node.js)

```js
function parseCsvCellValue(field, rawValue) {
  const arrayFields = new Set([
    "aliases",
    "primaryMuscles",
    "secondaryMuscles",
    "equipment",
    "tags",
    "description",
    "instructions",
  ]);
  const booleanFields = new Set(["hasMuscleHighlight", "isUnilateral", "isActive"]);
  const nullableFields = new Set(["background", "aspectRatio"]);

  if (arrayFields.has(field)) return JSON.parse(rawValue);
  if (booleanFields.has(field)) return rawValue.trim().toLowerCase() === "true";
  if (nullableFields.has(field)) return rawValue === "" ? null : rawValue;
  return rawValue;
}
```

## Consistency Guarantee

`scripts/validate-csv.js` and `scripts/validate-dataset.js` verify cell-by-cell equivalence between `samples/dataset.csv` and `samples/dataset.json` across all 25 columns without modifying either file.
