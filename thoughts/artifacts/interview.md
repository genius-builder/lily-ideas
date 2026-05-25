## Jonas, ML System Design Interview - April 15, 9:00 AM

**[Speaker 1]**
[cite_start]Hey, good morning, Jonas. [cite: 1]

**[Speaker 2]**
Hi, good morning. [cite_start]How are you? [cite: 1]

**[Speaker 1]**
Hi, I'm good. [cite_start]How are you doing? [cite: 1]

**[Speaker 2]**
Yes, not too bad. [cite_start]Thanks. [cite: 2]

**[Speaker 3]**
[cite_start]So, for today's interview, we will be mainly focused on ML system design. [cite: 2] [cite_start]But before we go to the interview, I just want to make sure that we get some time to know each other. [cite: 3] [cite_start]Yeah, why don't you introduce yourself, and then I will also share my background just for some context. [cite: 4, 5]

**[Speaker 2]**
[cite_start]Yeah, of course. [cite: 5, 6] [cite_start]I have two Masters: one in mechanical engineering, and one in remote sensing and AI. [cite: 6] [cite_start]Since graduating from the second Masters, I've worked first in autonomous driving. [cite: 7] [cite_start]You know, the classic machine learning tasks of object detection and so on. [cite: 8] [cite_start]And also LiDAR-image fusion type stuff when I worked for a mobile robotics startup, where I was the first machine learning engineer and I built everything. [cite: 9] [cite_start]Data ingestion pipelines to the actual modeling itself and also deployment—the whole ML life cycle, I suppose. [cite: 10] [cite_start]And then most recently I was working for a health tech company that was mainly working on medical imaging departments, so detecting certain anatomically relevant landmarks or estimating certain things. [cite: 11, 12] [cite_start]So, yeah, that’s a very... mainly in the computer vision space I've been working. [cite: 13] But in this recent bit... Jonas, a very little summary about myself. [cite_start]So, where are you currently based? [cite: 14]

**[Speaker 3]**
[cite_start]I'm currently actually on vacation. [cite: 15] [cite_start]I'm currently in Munich. [cite: 15]

**[Speaker 2]**
Oh, in Munich. [cite_start]So you... like, are you? [cite: 15]

**[Speaker 3]**
[cite_start]I'm back in the Bay Area on Tuesday. [cite: 16]

**[Speaker 2]**
[cite_start]Oh, okay, so you are based in the Bay Area, you're just traveling to Germany? [cite: 17] [cite_start]Okay, yes. [cite: 17] [cite_start]You mentioned that you're currently working for a medical company that is also based in the Bay Area. [cite: 18]

**[Speaker 3]**
[cite_start]Well, I don't work for them anymore. [cite: 19] [cite_start]I've left my job there. [cite: 19]

**[Speaker 2]**
[cite_start]Oh, okay, so you're taking a break now? [cite: 20] [cite_start]Okay, I see. [cite: 20]

**[Speaker 3]**
[cite_start]Yeah, I'm taking a break, and I'm kind of in between moving back and forth in the Bay Area and Europe right now. [cite: 20] [cite_start]But yeah, also simultaneously looking for apartments near Palo Alto. [cite: 21] [cite_start]A lot of things happening, apparently, which is quite... yeah, I'm keeping myself busy, basically. [cite: 22, 23]

**[Speaker 1]**
[cite_start]I see, so your previous company—are they in Germany? [cite: 23] [cite_start]You're trying to move to the Bay Area right now. [cite: 24]

**[Speaker 2]**
[cite_start]I have a visa. [cite: 24] [cite_start]My partner is a doctor at Stanford. [cite: 25] [cite_start]So, that's why I have been functioning to come to the Bay Area. [cite: 25, 26]

**[Speaker 3]**
[cite_start]Oh, I see, okay, that makes sense. [cite: 26] [cite_start]Yeah, a little bit about my background. [cite: 27] [cite_start]So for me, I have been in the autonomous driving field for, like, I think, seven or eight years right now. [cite: 28] [cite_start]So, previously, I was in Ford—the Greenfield lab at Stanford—for four and a half years where I was mainly working inside data generation. [cite: 29, 30] [cite_start]Because data itself is very expensive, right? [cite: 31] [cite_start]We need to find out where to diversify it. [cite: 31] [cite_start]So we had a few papers published in CVPR and ICCV on this. [cite: 32] [cite_start]This is mainly on the computer vision side, and I think two or two and a half years ago, me and my team joined Latitude, which is a subsidiary under Ford right now. [cite: 33, 34] [cite_start]Since then, I've been mainly focused on a little bit different project: Vision-Language Models, building data agents, etc. [cite: 35, 36] [cite_start]So, that's what we do for the off-board model team. [cite: 36] [cite_start]Our goal is mainly to come up with a solution for training models off-board, meaning offline, not in the vehicle, so we don't care much about efficiency. [cite: 37, 38] [cite_start]We want to train something more sophisticated offline to be an intelligent component. [cite: 39] So, for today's interview, we will be mainly focused. [cite_start]Before we dive into the interview, do you have any questions for me? [cite: 40]

**[Speaker 2]**
[cite_start]Not so far, if I think of anything I'll let you know. [cite: 41]

**[Speaker 3]**
[cite_start]Yeah, let me know if you have any questions. [cite: 41] [cite_start]We will also maybe save some time at the end in case you have any questions through the interview. [cite: 42, 43] [cite_start]So for the ML system design interview, what we will do is that I will give you a question and you can walk me through your thinking process. [cite: 44, 45] [cite_start]We welcome employees to use coding agents and AI tools when we do day-to-day work, right? [cite: 46] [cite_start]But during the interview, we don't allow people to use any AI assistant, just want to be clear with you upfront. [cite: 47] Yeah. Okay. [cite_start]So, I think if you open up the calendar invite, there's a HackerRank link, right? [cite: 48, 49] [cite_start]I'm going to join it right now. [cite: 49]

**[Speaker 2]**
[cite_start]Access to my display, I guess, right? [cite: 50]

**[Speaker 3]**
[cite_start]Once you log in, maybe you can share your screen? [cite: 51] Okay, yeah. [cite_start]Okay. [cite: 51]

**[Speaker 1]**
[cite_start]Yeah, sounds good. [cite: 52] [cite_start]So, this is a whiteboard. [cite: 52] [cite_start]What we will do is that we will design an intelligent auto-labeling system. [cite: 53] [cite_start]The goal is to provide a data solution to help the model continuously improve. [cite: 54] [cite_start]Let's say you have a large-scale dataset of half a million driving sequences from different cameras collected from the fleet. [cite: 55, 56, 57] [cite_start]You need to think about a solution to auto-label this dataset. [cite: 57] [cite_start]The auto-labeling can be, let's say, 3D bounding boxes, semantic masks, or scene descriptions—like describing what the scene contains, right? [cite: 58, 59] [cite_start]This kind of like tags, basically. [cite: 60]

**[Speaker 2]**
[cite_start]Weather, for example? [cite: 60]

**[Speaker 3]**
[cite_start]Not exactly like metadata tags. [cite: 61] [cite_start]It's more like a scene caption. [cite: 61] Do we have any pedestrians crossing the road? [cite_start]A more informative scene caption. [cite: 62] So you can think about it, right? [cite_start]What kind of auto-labeling system you want to provide? [cite: 63] [cite_start]What is the most valuable thing for you to do, what data you want to go with? [cite: 64] [cite_start]Take some time to think about it, and then you can walk through your thinking process. [cite: 65] [cite_start]It's also nice to draw some diagrams to show the high-level view, but that's up to you. [cite: 66, 67]

**[Speaker 1]**
[cite_start]Okay, that sounds great. [cite: 68] [cite_start]Let me take a brief second. [cite: 68] [cite_start]You said it's not the infrastructure... so we are going to do the modeling side, it's not more about the infrastructure? [cite: 68, 69, 70]

**[Speaker 3]**
[cite_start]We can go from the model first, and then you can think about once we have a functional pipeline, how you want to scale it up to facilitate half a million or one million video sequences. [cite: 70, 71]

**[Speaker 2]**
[cite_start]Okay, that makes sense. [cite: 72] [cite_start]So, half a million sequences. [cite: 72] [cite_start]Can we assume that the data from each car is the same or does the sensor suite change? [cite: 73, 74]

**[Speaker 1]**
[cite_start]There wouldn't be any sensor suite changes. [cite: 75] [cite_start]They will have a uniform sensor configuration across all the fleet. [cite: 75]

**[Speaker 2]**
[cite_start]Okay, cool. [cite: 76] [cite_start]And we have camera only or camera and LiDAR? [cite: 77]

**[Speaker 3]**
[cite_start]We will have access to both camera and the LiDAR because we are off-board, right? [cite: 78] [cite_start]But you can think about the trade-offs. [cite: 79] [cite_start]You can do a camera-only solution or a camera-LiDAR fusion solution. [cite: 79, 80] [cite_start]Different sensor configurations give you different advantages and disadvantages. [cite: 80]

**[Speaker 2]**
[cite_start]Yes, okay. [cite: 81] [cite_start]And you also said 0.5 million sequences, just so I can keep track of what we discussed. [cite: 81, 82] [cite_start]Uniform system, okay. [cite: 82] [cite_start]So, you said we can have bounding boxes and scene captions—does that mean we ideally want all three, or is there a sequence? [cite: 83, 84, 85]

**[Speaker 3]**
[cite_start]You can think about the value you are providing. [cite: 85] [cite_start]If you provide 3D bounding boxes, then the downstream model can be a 3D detection model, right? [cite: 86] [cite_start]That's very critical for obstacle avoidance. [cite: 86] [cite_start]But think about efficiency. [cite: 87] [cite_start]What does it mean to have scene captions or semantic segmentation? [cite: 88] [cite_start]If you have a quarter to implement and deliver, what would you want to focus on, or would you have a solution that can solve all this? [cite: 89, 90] [cite_start]I'm just giving you some example and context. [cite: 90]

**[Speaker 2]**
[cite_start]Yes, okay, I'm just trying to scope. [cite: 91] [cite_start]Can we assume we have a quarter for this? [cite: 92] [cite_start]Okay, so one quarter. [cite: 92] [cite_start]I suppose in terms of complexity, bounding boxes exist and segmentation might require at least a larger decoder. [cite: 93, 94, 95] [cite_start]For the captioning, I guess we can use some off-the-shelf models which have joint image and language. [cite: 98, 99] The question is, does it work well for autonomous driving? [cite_start]I'm not convinced it does, so I suspect that might be the hardest problem because we also introduce capturing the data and training some joint embedding model like CLIP for autonomous driving. [cite: 100, 101, 102] [cite_start]We might also care about the location, like grounding. [cite: 103, 105] [cite_start]"There's a red car in front of this blue car," and this is actually even harder than just telling the caption. [cite: 105, 106] [cite_start]So, in this one quarter, my gut intuition is to focus on the core problem, which would be bounding box detection. [cite: 107, 108] [cite_start]Maybe once we have that, we can learn bounding box detection and potentially joint tasks. [cite: 108, 109] [cite_start]Do we have any labeled data at all before I build these tasks—bounding boxes or segmentation? [cite: 110, 111]

**[Speaker 3]**
[cite_start]What are the pros and cons for you to train a joint 3D object detection and semantic segmentation model here? [cite: 112, 113]

**[Speaker 2]**
[cite_start]I'm just thinking that we might get more rich feedback signals. [cite: 114, 115] [cite_start]In bounding box detection, the losses can be kind of sparse, whereas with segmentation you get more dense features which might be more meaningful. [cite: 115, 116, 117] [cite_start]Also, I guess it might generalize better in the future if you have this joint task. [cite: 117, 118] [cite_start]That's just my intuition. [cite: 119]

**[Speaker 3]**
[cite_start]No worries. [cite: 119] [cite_start]When we think about joint learning tasks versus separate training, you want to think about performance. [cite: 120] [cite_start]Again, we are an off-board model; we want to maximize the performance before thinking about efficiency. [cite: 121] [cite_start]But okay, let's say we want to focus on 3D object detection here. [cite: 121, 122] [cite_start]What's the model you want to work with and what's the data flow? [cite: 122] [cite_start]We can dive a little bit deeper. [cite: 123]

**[Speaker 1]**
[cite_start]That makes sense. [cite: 124] [cite_start]A model that could be used... if you want to use camera and LiDAR, something like BEVFusion comes to mind. [cite: 124, 125, 126] [cite_start]Should I dive into this model? [cite: 127]

**[Speaker 3]**
[cite_start]Maybe you can name a few 3D detectors and we can think about the pros and cons. [cite: 129] [cite_start]Why do you choose BEVFusion over others? [cite: 130]

**[Speaker 1]**
[cite_start]Yeah, great. [cite: 131] [cite_start]There's also BEVFormer, but that is camera-only, so not quite comparable. [cite: 131, 132, 133] [cite_start]Because we are off-board, we want to leverage all the data we have, including LiDAR and camera. [cite: 133, 134, 137] [cite_start]That's why I was thinking intuitively of a fusion model. [cite: 138] So I thought BEVFusion as opposed to BEVFormer. [cite_start]Does that make sense? [cite: 139, 140]

**[Speaker 3]**
[cite_start]First, the latest version of BEVFormer already supports camera-LiDAR fusion as of December 2024. [cite: 141] [cite_start]Maybe you are reading a previous version. [cite: 142] [cite_start]But let's think about it. [cite: 145] [cite_start]What's the trade-off between a fusion-based approach versus a camera-only approach? [cite: 146, 147]

**[Speaker 2]**
[cite_start]Well, LiDAR has depth whereas cameras do not. [cite: 150] [cite_start]A fusion approach leverages both modalities—dense camera data and sparse LiDAR data—which makes sense to have both given the compute we have off-board. [cite: 152, 153]

**[Speaker 3]**
[cite_start]So, the two solutions you picked are both BEV (Bird's Eye View) solutions. [cite: 154] [cite_start]Have you considered if we need something from the perspective view for auto-labeling? [cite: 155, 157, 158]

**[Speaker 1]**
[cite_start]I'm not sure what you mean by perspective view—you mean directly labeling in the camera image? [cite: 160] [cite_start]In theory, you could, but in practice, you might have consistency issues between different images if you predict them individually. [cite: 161, 162, 163, 164] [cite_start]Having some joint representation makes it easier to back-project into the image. [cite: 165, 166]

**[Speaker 3]**
[cite_start]When you think about it from an auto-labeling perspective, we want to label data from different ranges. [cite: 167, 168] [cite_start]Why would we need both Bird's Eye View and perspective view here? [cite: 169, 170]

**[Speaker 1]**
[cite_start]I'm not entirely sure, but I guess we can do both and use them in a late fusion style using boxes from the images and from a BEV detector. [cite: 173, 174]

**[Speaker 3]**
[cite_start]No worries. [cite: 175] [cite_start]Since you have more familiarity with Bird's Eye View solutions, let's dive deeper there. [cite: 175, 176] [cite_start]Originally, you proposed BEVFusion. [cite: 178] [cite_start]What is the main challenge when you try to do camera-LiDAR fusion? [cite: 178, 179]

**[Speaker 1]**
[cite_start]I guess the approach is to voxelize your point clouds. [cite: 180, 181] [cite_start]Then you have camera images and you use a depth estimation model to project pixels into the camera frame and transform them into the world. [cite: 182, 183, 184, 185] [cite_start]This way you join them in this representation. [cite: 185] [cite_start]Then it's basically like a traditional object detector using either an anchor-based approach or a center-point approach. [cite: 188] [cite_start]That's the general idea I'm most familiar with. [cite: 189]

**[Speaker 3]**
[cite_start]Which is the view transformation component. [cite: 190, 191] [cite_start]BEVFusion is more CNN-based, while BEVFormer is a Transformer approach. [cite: 191, 192] [cite_start]Why do you think the Transformer approach using queries can be more helpful than a CNN-based approach? [cite: 192]

**[Speaker 1]**
[cite_start]Transformers have less inductive bias and are more flexible. [cite: 194, 196, 197] [cite_start]You can also get temporal consistency between adjacent frames more easily when you have a Transformer. [cite: 198, 199]

**[Speaker 3]**
[cite_start]Let's say we double the amount of reference points per BEV query from four to eight. [cite: 200, 201] [cite_start]What would you predict would happen for your model? [cite: 201]

**[Speaker 1]**
[cite_start]I guess you would have more tokens, which would increase computational requirements, likely n-squared. [cite: 210, 211, 212]

**[Speaker 3]**
[cite_start]Accuracy is our top priority since we are off-board. [cite: 214, 215] [cite_start]If you could afford one upgrade to improve accuracy, would you increase the number of reference points from four to eight, or increase the BEV grid resolution from 180x180 to 240x240? [cite: 216, 217, 218]

**[Speaker 1]**
[cite_start]Accuracy in terms of the bounding boxes? [cite: 219] [cite_start]I'm guessing the BEV resolution might be more valuable. [cite: 220, 221]

**[Speaker 3]**
[cite_start]Let's think about the evaluation metrics. [cite: 228] [cite_start]How would you plan to use different metrics to drive the model to converge better? [cite: 231]

**[Speaker 1]**
[cite_start]You mean the loss function or evaluating the final bounding boxes? [cite: 233]

**[Speaker 3]**
[cite_start]Two parts: one is how you evaluate the model to be better gradually during experiments, and the other is the overall system metrics for the auto-labeling pipeline. [cite: 235, 236]

**[Speaker 1]**
[cite_start]For bounding box detection, the obvious one is mean Average Precision (mAP). [cite: 244, 245] [cite_start]But this doesn't quite capture temporal stuff. [cite: 246] [cite_start]Other datasets like nuScenes have their own metrics like NDS (nuScenes Detection Score). [cite: 248]

**[Speaker 3]**
[cite_start]If you have a quarter of time and want to continuously improve your model, what would you prioritize after mAP? [cite: 252, 253, 254]

**[Speaker 1]**
[cite_start]I would look at individual class performances. [cite: 256] [cite_start]Some might be worse, and I'd potentially get more data for those classes. [cite: 256, 257] [cite_start]I’d also look at variables like weather conditions or time of day using metadata to figure out what data I want to get more of to train on. [cite: 257, 261, 262, 263, 264]

**[Speaker 3]**
[cite_start]Beyond these metrics, we want a way to automatically detect rare scenarios or extreme weather conditions. [cite: 266, 267] [cite_start]How would you design a method for us to automatically detect these rare scenarios so the model can refresh weekly? [cite: 267, 268]

**[Speaker 1]**
[cite_start]For out-of-distribution detection, you could take your current training data embeddings and cluster them. [cite: 269, 270, 271, 272] [cite_start]Then you find new raw data, embed it, and see if it falls outside those clusters. [cite: 272, 273, 274, 275] [cite_start]If it is out-of-distribution, our auto-labeling pipeline might not be able to label it, so we could have a human-in-the-loop scenario. [cite: 277, 278, 279]

**[Speaker 3]**
[cite_start]Which feature extractor would you use for the embeddings? [cite: 280]

**[Speaker 1]**
[cite_start]You could use a pure image encoder, or if we have something in-house like a Vision-Language Model (VLM), we could describe a scenario like "a big truck blocking a crossroad" in natural language and query the raw data using a CLIP-style encoder. [cite: 281, 283, 284, 285, 286]

**[Speaker 3]**
[cite_start]Last question: regarding the auto-labeling system, how can we improve global consistency using a tracker? [cite: 291, 292, 293, 294]

**[Speaker 1]**
[cite_start]If we predict object IDs, we can track them over time to guide evaluation and have tracking metrics. [cite: 296, 297] [cite_start]We could also track input and output distributions, and if the input images change significantly, we know there is new data coming in and we should retrain our model. [cite: 302, 303, 304]

**[Speaker 3]**
[cite_start]Thank you for walking through the system. [cite: 306] [cite_start]I want to leave some time for any questions you have for me. [cite: 306, 308]

**[Speaker 2]**
[cite_start]How do you, as the off-board model team, interface with the onboard teams? [cite: 310] [cite_start]I guess they are like the customer. [cite: 310]

**[Speaker 3]**
[cite_start]The onboard team is one of the stakeholders, along with the autonomy behavior and mapping teams. [cite: 313, 314, 315] [cite_start]We provide different auto-labels to facilitate them. [cite: 316] [cite_start]These practical production questions, like how we address out-of-distribution data, are things we face every day. [cite: 318, 319] [cite_start]On off-board teams, we have a lot of freedom, but you have to choose your battles on what to focus on. [cite: 329, 330]

**[Speaker 1]**
[cite_start]Yeah, definitely a lot of challenges when dealing with long-tail distributions and figuring out what's valuable. [cite: 331, 332]

**[Speaker 3]**
[cite_start]It was a very pleasant meeting today. [cite: 334] Thank you. [cite_start]Take care. [cite: 334]

**[Speaker 1]**
[cite_start]Thank you, bye. [cite: 335]