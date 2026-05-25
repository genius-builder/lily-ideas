Good L4 candidate, not yet L5.

ML System Design Question:  design an auto-labeling system for large scale 500K driving sequences, there are different choices of what to label (3D boxes, segmentation, scene captions). He chose 3D boxes.

Jonas has good communication skills, discussed with me on different autolabeling options and importance, then Jonas picked BEVFusion for camera-LiDAR 3D auto-labeling. Good high-level knowledge (fusion rationale, OOD detection via embeddings, CLIP-based data mining). Fell short on ml depth on perception, after probing:  model knowledge is a bit outdated, requires scaffolding to dive into different component, he couldn't articulate PV vs BEV trade-off for range coverage, no concrete autolabeling pipeline sketch or continuous improvement loop. 

Pros
- Clarified sensor uniformity, modality availability, label type priorities, existing data before diving in.
- Reasonable prioritization: 3D boxes first, acknowledged captioning/grounding as harder.
- Okay joint learning intuition: segmentation gives denser gradients vs sparse box losses; multi-task may generalize better. But he wasn't aware that joint training of segmentation and 3D object detection mainly degraded performance, which reveals limited knowledge in production. 
- OOD detection: embed training data, cluster, flag new data outside clusters, route to human-in-the-loop.
- use CLIP-style encoder to query raw data with natural language ("big truck blocking crossroad").
- Evaluation: mAP + per-class breakdown + metadata slicing (weather, time of day) to guide data collection.

Cons
- Outdated model knowledge: said BEVFormer is camera-only; I corrected (latest version supports fusion, Mar. 2025).
- Couldn't articulate PV vs BEV for auto-labeling range coverage. 
- Weak on view transformation internals (LSS vs deformable attention). High-level description only.
- Reference points vs BEV resolution question: guessed without substantive reasoning. No spatial resolution vs sampling density discussion.
- Tracking answer thin: No specific tracker design, temporal smoothing, or how tracking refines noisy per-frame detections.
- No end-to-end pipeline architecture sketched. Discussion stayed at model selection level.
- No continuously improvement (no confidence thresholds, pseudo-labels, teacher-student).