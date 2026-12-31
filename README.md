# Workout Motions — 3D Exercise Database & Workout Animation Library

[![Exercises](https://img.shields.io/badge/exercises-1%2C500%2B%20structured%20exercises-047857)](https://workoutmotions.com/catalog)
[![Animations](https://img.shields.io/badge/animations-1%2C500%2B%203D%20MP4%20videos-059669)](https://workoutmotions.com/?utm_source=github&utm_medium=referral&utm_campaign=3d_exercise_db)
[![Collections](https://img.shields.io/badge/collections-12%20exercise%20collections-0f172a)](https://workoutmotions.com/catalog)
[![Formats](https://img.shields.io/badge/formats-JSON%20%2B%20CSV-2563eb)](https://workoutmotions.com/developer-integration)
[![License](https://img.shields.io/badge/license-Commercial%20%26%20Repository%20Terms-b45309)](./LICENSE.md)

**Workout Motions** is a comprehensive and developer-friendly **3D exercise animation library** featuring over **1,500+ structured fitness exercises**. It provides high-quality 3D workout animations alongside detailed exercise metadata, including targeted body parts, primary and secondary muscles, required equipment, difficulty levels, and movement classifications.

Designed for developers, fitness startups, workout platforms, and health technology businesses, Workout Motions delivers production-ready exercise assets with synchronized **JSON and CSV datasets**, making it easier to build interactive workout applications, personalized training experiences, digital fitness products, and advanced exercise platforms.

[⭐](https://fonts.gstatic.com/s/e/notoemoji/17.0/2b50/72.png) **Star this repo** to bookmark the free 3D exercise JSON/CSV + MP4 sample for your next fitness app.

Looking for modern **3d animated alternative to static ExerciseDB/GIF exercise database?** Workout Motions delivers 1500+ looped HD mp4 animations with a 25-field JSON & CSV schema- one-time commercial license from $49.

Explore the library: https://workoutmotions.com/catalog

Compare packages: https://workoutmotions.com/pricing?utm_source=github&utm_medium=referral&utm_campaign=3d_exercise_db

[![Official Website](https://img.shields.io/badge/Official_Website-059669?style=for-the-badge)](https://workoutmotions.com/?utm_source=github&utm_medium=referral&utm_campaign=3d_exercise_db) [![Pricing & Packages](https://img.shields.io/badge/Pricing_%26_Packages-047857?style=for-the-badge)](https://workoutmotions.com/pricing?utm_source=github&utm_medium=referral&utm_campaign=3d_exercise_db) [![Exercise Catalog](https://img.shields.io/badge/Exercise_Catalog-0f172a?style=for-the-badge)](https://workoutmotions.com/catalog) [![Developer Integration](https://img.shields.io/badge/Developer_Integration-1e293b?style=for-the-badge)](https://workoutmotions.com/developer-integration) [![Contact Support](https://img.shields.io/badge/Contact_Support-334155?style=for-the-badge)](mailto:support@workoutmotions.com)

---

## Navigation

[Quick Start](#quick-start) · [Library Statistics](#library-statistics) · [What Makes Workout Motions Different?](#what-makes-workout-motions-different) · [Video Preview](#video-preview) · [Exercise Collection Overview](#exercise-collection-overview) · [Dataset Structure](#dataset-structure) · [Commercial Packages](#commercial-packages) · [Developer Resources](#developer-resources) · [Licensing](#licensing)

---

## Quick Start

Explore the working 6-exercise sample directly in this repository:

- **Sample Guide:** [`sample/README.md`](./sample/README.md)
- **JSON Dataset:** [`sample/sample.json`](./sample/sample.json)
- **CSV Dataset:** [`sample/sample.csv`](./sample/sample.csv)
- **MP4 Animations:** [`sample/videos/`](./sample/videos/)

The sample dataset and 3D MP4 animations can be integrated directly into native Android applications using **Java** or **Kotlin**.

### Android Manifest Permission

Add the `INTERNET` permission to `AndroidManifest.xml` so the app can fetch `sample.json` and stream the MP4 video:

```xml
<uses-permission android:name="android.permission.INTERNET" />
```

### Android (Java)

```java
import android.net.Uri;
import android.os.Bundle;
import android.util.Log;
import android.widget.MediaController;
import android.widget.VideoView;
import androidx.appcompat.app.AppCompatActivity;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.concurrent.Executors;

public class ExerciseQuickStartActivity extends AppCompatActivity {
    private static final String BASE_RAW_URL =
            "https://raw.githubusercontent.com/Workout-Motions/3d-exercise-db/main/";
    private static final String SAMPLE_JSON_URL =
            "https://raw.githubusercontent.com/Workout-Motions/3d-exercise-db/main/sample/sample.json";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_exercise);

        VideoView videoView = findViewById(R.id.videoView);

        Executors.newSingleThreadExecutor().execute(() -> {
            HttpURLConnection conn = null;
            try {
                conn = (HttpURLConnection) new URL(SAMPLE_JSON_URL).openConnection();
                conn.setRequestMethod("GET");

                int status = conn.getResponseCode();
                if (status != HttpURLConnection.HTTP_OK) {
                    Log.e("WorkoutMotions", "HTTP error: " + status);
                    return;
                }

                StringBuilder sb = new StringBuilder();
                try (BufferedReader reader = new BufferedReader(
                        new InputStreamReader(conn.getInputStream()))) {
                    String line;
                    while ((line = reader.readLine()) != null) {
                        sb.append(line);
                    }
                }

                JSONArray exercises = new JSONArray(sb.toString());
                JSONObject target = null;
                for (int i = 0; i < exercises.length(); i++) {
                    JSONObject item = exercises.getJSONObject(i);
                    if ("LCL-01-004".equals(item.optString("exerciseId"))) {
                        target = item;
                        break;
                    }
                }

                if (target == null) {
                    Log.e("WorkoutMotions", "Exercise LCL-01-004 not found.");
                    return;
                }

                String name = target.getString("name");
                JSONArray primaryMuscles = target.getJSONArray("primaryMuscles");
                JSONArray equipment = target.getJSONArray("equipment");
                String videoFile = target.getString("videoFile");
                String videoUrl = BASE_RAW_URL + videoFile;
                Log.d("WorkoutMotions", name + " | " + primaryMuscles + " | " + equipment);

                runOnUiThread(() -> {
                    MediaController controller = new MediaController(this);
                    controller.setAnchorView(videoView);
                    videoView.setMediaController(controller);
                    videoView.setVideoURI(Uri.parse(videoUrl));
                    videoView.setOnPreparedListener(mp -> videoView.start());
                });
            } catch (Exception e) {
                Log.e("WorkoutMotions", "Failed to load sample exercise", e);
            } finally {
                if (conn != null) {
                    conn.disconnect();
                }
            }
        });
    }
}
```

### Android (Kotlin)

```kotlin
import android.net.Uri
import android.os.Bundle
import android.util.Log
import android.widget.MediaController
import android.widget.VideoView
import androidx.appcompat.app.AppCompatActivity
import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.Executors

class ExerciseQuickStartActivity : AppCompatActivity() {
    private val baseRawUrl =
        "https://raw.githubusercontent.com/Workout-Motions/3d-exercise-db/main/"
    private val sampleJsonUrl =
        "https://raw.githubusercontent.com/Workout-Motions/3d-exercise-db/main/sample/sample.json"

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_exercise)

        val videoView = findViewById<VideoView>(R.id.videoView)

        Executors.newSingleThreadExecutor().execute {
            var conn: HttpURLConnection? = null
            try {
                val connection = (URL(sampleJsonUrl).openConnection() as HttpURLConnection).apply {
                    requestMethod = "GET"
                }
                conn = connection

                if (connection.responseCode != HttpURLConnection.HTTP_OK) {
                    Log.e("WorkoutMotions", "HTTP error: ${connection.responseCode}")
                    return@execute
                }

                val body = connection.inputStream.bufferedReader().use { it.readText() }
                val exercises = JSONArray(body)

                var target: JSONObject? = null
                for (i in 0 until exercises.length()) {
                    val item = exercises.getJSONObject(i)
                    if (item.optString("exerciseId") == "LCL-01-004") {
                        target = item
                        break
                    }
                }

                if (target == null) {
                    Log.e("WorkoutMotions", "Exercise LCL-01-004 not found.")
                    return@execute
                }

                val name = target.getString("name")
                val primaryMuscles = target.getJSONArray("primaryMuscles")
                val equipment = target.getJSONArray("equipment")
                val videoFile = target.getString("videoFile")
                val videoUrl = baseRawUrl + videoFile
                Log.d("WorkoutMotions", "$name | $primaryMuscles | $equipment")

                runOnUiThread {
                    val controller = MediaController(this)
                    controller.setAnchorView(videoView)
                    videoView.setMediaController(controller)
                    videoView.setVideoURI(Uri.parse(videoUrl))
                    videoView.setOnPreparedListener { videoView.start() }
                }
            } catch (e: Exception) {
                Log.e("WorkoutMotions", "Failed to load sample exercise", e)
            } finally {
                conn?.disconnect()
            }
        }
    }
}
```

See [`sample/README.md`](./sample/README.md) for details on the included files and evaluation-only usage terms.

---

## Library Statistics

| Metric | Specification |
| --- | --- |
| **Structured Exercises** | **1,500+** structured exercises |
| **3D Workout Animations** | **1,500+** professional 3D workout animations |
| **Exercise Collections** | **12** organized exercise collections |
| **Dataset Formats** | **JSON** and **CSV** metadata |
| **Muscle Data** | Detailed **primary** and **secondary** muscle information |
| **Training Metadata** | **Equipment** and **difficulty** metadata |
| **Movement Taxonomy** | Multiple **exercise categories** and **movement patterns** |

---

## Why Choose Workout Motions?

Workout Motions brings together premium 3D exercise animations and structured fitness data in one developer-ready library. Instead of spending time sourcing exercise videos, building metadata databases, and organizing workout assets, developers can integrate a professionally organized exercise library into their products.

- 🎬 **Premium 3D Exercise Animations:** High-quality, professionally produced 3D workout videos featuring consistent characters, clear movement demonstrations, and polished visual presentation for modern fitness applications.

- 🧠 **Comprehensive Exercise Intelligence:** Structured exercise records containing essential information such as exercise names, body parts, muscle groups, equipment, difficulty levels, and movement patterns.

- 💪 **Detailed Muscle Targeting:** Primary and secondary muscle classifications help power targeted workout recommendations, muscle-group filters, training plans, and recovery-focused features.

- 🏋️ **Complete Equipment Classification:** Clearly defined equipment information makes it easier to build home workouts, gym routines, bodyweight programs, and equipment-based exercise filters.

- 📊 **Difficulty-Based Organization:** Beginner, intermediate, and advanced classifications support personalized workout experiences and progressive training programs.

- 🎨 **12 Curated Exercise Collections:** Explore multiple collections featuring different 3D characters, visual environments, animation styles, and exercise categories to suit a variety of fitness product designs.

- 📁 **Synchronized JSON & CSV Datasets:** Access structured exercise metadata in both JSON and CSV formats, with consistent identifiers and video-file mappings for convenient integration into applications, databases, and development workflows.

- ⚡ **Developer-Ready Architecture:** Consistent exercise identifiers, organized media assets, predictable data structures, and documented schemas help reduce integration effort and accelerate development.

- 📱 **Built for Modern Fitness Products:** Suitable for workout applications, personal training platforms, exercise libraries, fitness dashboards, coaching software, and digital health experiences.

- 💼 **Commercial Licensing Available:** Choose a package based on your project requirements, with commercial usage rights for your own applications and products. No recurring license renewal fees.

### Build Your Fitness Product Without Building an Exercise Library From Scratch.

Get professionally organized 3D exercise animations and structured fitness data in one place.

**Explore the library:** https://workoutmotions.com/catalog

**Compare packages:** https://workoutmotions.com/pricing?utm_source=github&utm_medium=referral&utm_campaign=3d_exercise_db

---

## Video Preview

Preview a Workout Motions 3D exercise animation directly below:

<div align="center">
<table>
<tr>
<td width="640" align="center" valign="top">

<br />

<sup>Gym &amp; Strength</sup>

<h2>Barbell Back Squat</h2>

https://github.com/user-attachments/assets/591f157b-02ed-47d1-9440-2bb78673723d

<hr />

<p>
<kbd>Strength</kbd> <kbd>Legs</kbd> <kbd>Intermediate</kbd> <kbd>Squat</kbd>
</p>

<sub><strong>Primary Muscles:</strong> quadriceps, gluteus maximus · <strong>Equipment:</strong> barbell, weight plates, squat rack</sub>

<br /><br />

</td>
</tr>
</table>
</div>

Explore the full library and additional previews in the [Exercise Catalog](https://workoutmotions.com/catalog).

---

## Exercise Collection Overview

The Workout Motions library contains **12 organized exercise collections** covering different visual styles, characters, environments, and exercise categories across four fitness pillars:

| Fitness Pillar | Collections | Focus Areas |
|---|:---:|---|
| **Gym & Strength** | **4 Collections** | Barbell, dumbbell, cable, machine, and functional strength training |
| **Home & Bodyweight** | **3 Collections** | Bodyweight, home workouts, and anatomical movement visuals |
| **Yoga & Pilates** | **3 Collections** | Flexibility, posture, core control, and mat/wall routines |
| **Wellness & Recovery** | **2 Collections** | Workplace mobility, desk stretches, and facial fitness |

**Total: 12 Exercise Collections**

## Dataset Structure

Below is an **illustrative schema example** showing the structure of an exercise record in the JSON dataset *(schema example only — not a complete dataset download)*:

```json
{
  "exerciseId": "LCL-01-004",
  "name": "barbell_back_squat",
  "originalFileName": "barbell_back_squat",
  "aliases": [
    "Back Squat",
    "Barbell Squat"
  ],
  "pillar": "1. Gym & Strength",
  "collection": "Dark Mode Gym",
  "folderName": "01_gym_dark_mode",
  "videoFile": "01_gym_dark_mode/workout/barbell_back_squat.mp4",
  "background": "dark-charcoal",
  "aspectRatio": "1:1",
  "bodyPart": "legs",
  "primaryMuscles": [
    "quadriceps",
    "gluteus maximus"
  ],
  "secondaryMuscles": [
    "hamstrings",
    "adductors",
    "erector spinae",
    "rectus abdominis"
  ],
  "hasMuscleHighlight": false,
  "equipment": [
    "barbell",
    "weight plates",
    "squat rack"
  ],
  "difficulty": "intermediate",
  "category": "strength",
  "movementPattern": "squat",
  "forceType": "push",
  "mechanics": "compound",
  "isUnilateral": false,
  "tags": [
    "lower body",
    "leg strength",
    "quad focused",
    "glute development",
    "barbell training",
    "free weights"
  ],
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

Both **JSON** and **CSV** formats are included in commercial packages with consistent field mapping to the 3D MP4 video files. See the [Developer Integration Guide](https://workoutmotions.com/developer-integration) for integration details.

---

## Commercial Packages

Workout Motions is available in four commercial packages designed for different product stages and content needs:

| Package | Included Exercises | Price | Highlights |
| --- | --- | --- | --- |
| **Gym Starter** | **400+ exercises** | **$49 one-time** | 3D strength training animations, JSON & CSV datasets, Commercial License |
| **Pro Home & Gym** | **800+ exercises** | **$149 one-time** | Gym and home workout animations, JSON & CSV datasets, Commercial License |
| **Complete Studio** | **1,500+ exercises** | **$299 one-time** | All 12 exercise collections, Master JSON & CSV datasets, Commercial License |


Package details, pricing, and commercial licensing terms are available on the official website:

👉 **[Commercial Packages & Pricing](https://workoutmotions.com/pricing?utm_source=github&utm_medium=referral&utm_campaign=3d_exercise_db)**

---

## Developer Resources

- **[Official Website](https://workoutmotions.com/?utm_source=github&utm_medium=referral&utm_campaign=3d_exercise_db)** — Overview of the Workout Motions 3D exercise library
- **[Commercial Packages & Pricing](https://workoutmotions.com/pricing?utm_source=github&utm_medium=referral&utm_campaign=3d_exercise_db)** — Compare Gym Starter, Pro Home & Gym, Complete Studio, and Enterprise White-Label
- **Developer Integration:** [https://workoutmotions.com/developer-integration](https://workoutmotions.com/developer-integration)
- **Commercial License:** [https://workoutmotions.com/license](https://workoutmotions.com/license)
- **Exercise Catalog:** [https://workoutmotions.com/catalog](https://workoutmotions.com/catalog)

---

## Licensing

- **Commercial Use:** Governed by the official Workout Motions commercial license at [https://workoutmotions.com/license](https://workoutmotions.com/license).
- **Repository Terms:** See [`LICENSE.md`](./LICENSE.md) for the existing repository terms.
- **Support & Licensing Inquiries:** [support@workoutmotions.com](mailto:support@workoutmotions.com)
