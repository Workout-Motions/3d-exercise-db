# Licensing & Usage Boundaries (DRAFT)

> **Draft Notice:** This document summarizes the licensing boundary between public evaluation materials in this repository and commercially licensed Workout Motions packages. Final legal terms remain subject to approval by Workout Motions (`support@workoutmotions.com`) before publication.

## 1. Public Documentation, Schema & Tooling

- Covers `README.md`, `docs/`, `schemas/exercise.schema.json`, `scripts/*.js`, and the static showcase code in `preview/`.
- Intended for developer reference, dataset validation, and evaluating collection structure.
- Draft repository license: see [`LICENSE.md`](../LICENSE.md) (pending owner confirmation).

## 2. Publicly Approved Sample Data & Preview Assets

- Covers the **6 approved sample records** in `samples/dataset.json` and `samples/dataset.csv`, the **6 sample MP4 animations** in `public/assets/`, and the **6 JPEG thumbnails** in `public/thumbnails/`.
- Provided strictly for evaluation, schema testing, and previewing the Workout Motions asset format.
- Must **not** be resold, sublicensed, or redistributed as a standalone exercise library or dataset product.

## 3. Commercially Licensed Content (Not Included Here)

- The complete library of 3D exercise videos and master JSON/CSV datasets is licensed commercially through **[workoutmotions.com](https://workoutmotions.com/)**.
- Existing website license documentation ([workoutmotions.com/license](https://workoutmotions.com/license)) describes commercial packages (*Gym Starter*, *Pro Home & Gym*, *Complete Studio*) as granting lifetime commercial usage rights to purchased assets within the customer's own apps, websites, and fitness platforms, while prohibiting resale, redistribution, sublicensing, or standalone raw-file sharing.

## 4. Private Customer Deliverables & Protected Assets (Excluded)

This public repository explicitly excludes and protects:

- Complete commercial video collections
- Paid customer ZIP packages
- Private object storage (R2) URLs and bucket configurations
- Cloudflare, Razorpay, PayPal, and Resend credentials
- `.env` / `.dev.vars` files, customer records, and production website configuration

For commercial licensing inquiries or custom enterprise rights, contact **[support@workoutmotions.com](mailto:support@workoutmotions.com)**.
