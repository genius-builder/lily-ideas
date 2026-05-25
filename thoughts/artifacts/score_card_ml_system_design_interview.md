Summary
Good candidate for L4, room to grow for L5.
Tushar quickly sketched an off-board 3D auto-labeling pipeline: run a 2D detector w DinoV3 feature extractor → lift 2D boxes to LiDAR ROI via geometry → 3D head outputs (cx,cy,cz,w,h,l). Clear dataflow. He preferred perspective-view (PV) over BEV mainly because of limited BEV familiarity. He did not address calibration issues inherent to a 2D-gated design, multi-cam temporal fusion depth was also limited, which he acknowledged.

Pros
Good communication and alignment. Clarified output (3D boxes + class), asked about inputs (video vs single frames) and modalities (camera, lidar, radar); aligned with “off-board, accuracy-first.”
Quick end-to-end architecture sketch
Good backbone rationale: Justified DINOv3 over DINOv2 (better dense features; stronger transfer across tasks) and pairing with a DETR-style head.
After prompting, named next steps for small/long-range: higher-res collection, SAHI-style tiling, NMS compression, larger backbone changes.
After prompting, for the “child running across the road” long-tail case: suggested hard-example mining/weighting.
Very receptive, iterate fast: Took prompts well, refined ideas on the spot, and produced next-step experiments.
Cons
Identified long-tail need but didn’t land concrete data curation design or metrics.
Limited BEV depth; underdeveloped multi-camera temporal fusion design.
No fallback if the 2D stage misses (major design risk: no LiDAR-first proposals for 3D offline autolabeling, despite of camera-lidar sensor data availability)
No concrete plan for intrinsics/extrinsics checks (while relying on accurate camera parameters for lifting).
After prompting, iterations beyond small/long-range ODD were thin (ablation plan, acceptance criteria, cost reduction not covered).
