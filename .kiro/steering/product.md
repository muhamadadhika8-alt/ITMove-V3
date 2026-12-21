# Product Steering — IT Move

## Purpose
IT Move helps university students break up long sitting periods with short, approachable movement sessions.

## Users
University students, especially Informatics/Computer Science students who spend extended periods studying or working at a computer.

## Product principles
- Indonesian-first UI, mobile-first interaction.
- Encourage consistency without guilt, pressure, or medical claims.
- Privacy by default: camera only during explicit sessions; no face recognition; no raw video storage/upload.
- Be honest about AI confidence and supported exercises.
- Distinguish experimental camera-counted repetitions from manual guided repetitions.
- Custom exercises support user-defined name, repetition target, instructions, and optional reference media; reference media does not train or automatically verify AI.
- Accessible, calm, polished design; avoid generic template aesthetics and excessive decoration.

## Core experience
Onboarding → home/countdown → reminder → exercise selection/instructions → camera-based or manual repetition counting → result → history.

## Supported exercise verification policy
The current implementation is summarized in `README.md`, `MVP-SPEC.md`, and `docs/TEST-EXECUTION-REPORT.md`. Every camera session attempts Holistic Landmarker for body, face/head-neck orientation, and both hands. Automatic counting is supported for Squat, Sit-to-Stand, Jumping Jack, plus experimental Fist & Finger Spread heuristic. Other movements use explicit manual repetition input until a specific classifier is validated. Never present pose landmarks as proof of perfect form or medical safety.
