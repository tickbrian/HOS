'use strict';
const MUSCLES=['Chest','Back','Front delts','Side delts','Rear delts','Biceps','Triceps','Quadriceps','Hamstrings','Glutes','Calves','Core','Forearms','Traps','Adductors'];
// Stable exercise IDs preserve history when programs change. Weight conventions are explicit.
const exerciseRows=[
['incline-db','Incline DB Press','Dumbbell','Chest','Front delts,Triceps','Set the bench at a modest incline; lower under control; keep wrists stacked.',5,'per hand'],
['flat-db','Flat DB Press','Dumbbell','Chest','Front delts,Triceps','Keep feet planted and shoulder blades supported; press smoothly.',5,'per hand'],
['pec-deck','Pec Deck Fly','Machine','Chest','Front delts','Adjust seat so arms are near chest height; avoid forcing a deep stretch.',10,'machine'],
['lateral-db','DB Lateral Raise','Dumbbell','Side delts','Traps','Raise in a comfortable arc with soft elbows; avoid swinging.',5,'per hand'],
['pushdown','Cable Triceps Pushdown','Cable','Triceps','','Keep elbows near sides; extend without leaning on the stack.',10,'stack'],
['pulldown','Lat Pulldown','Cable','Back','Biceps,Rear delts','Pull elbows down toward ribs; avoid excessive backward lean.',10,'stack'],
['row','Seated Mid Row','Machine','Back','Biceps,Rear delts','Keep torso steady; drive elbows back and control the return.',10,'machine'],
['reverse-pec','Reverse Pec Deck','Machine','Rear delts','Back,Traps','Set handles at shoulder height; move through a controlled arc.',10,'machine'],
['curl-db','DB Bicep Curl','Dumbbell','Biceps','Forearms','Keep upper arms still; lower slowly.',5,'per hand'],
['hammer-db','DB Hammer Curl','Dumbbell','Biceps,Forearms','','Use neutral grip; avoid swinging.',5,'per hand'],
['leg-press','Leg Press','Machine','Quadriceps,Glutes','Hamstrings','Keep back supported; use a comfortable depth without rounding pelvis.',20,'machine'],
['leg-curl','Seated Leg Curl','Machine','Hamstrings','','Align knee with pivot; control both directions.',10,'machine'],
['leg-ext','Leg Extension','Machine','Quadriceps','','Align knee with pivot; extend smoothly without kicking.',10,'machine'],
['calf-db','Standing DB Calf Raise','Dumbbell','Calves','','Use support for balance; rise and lower slowly.',5,'per hand'],
['crunch-cable','Cable Crunch','Cable','Core','','Curl ribs toward pelvis; avoid pulling with arms.',10,'stack'],
['shoulder-db','DB Shoulder Press','Dumbbell','Front delts','Side delts,Triceps','Keep ribs stacked and press in a comfortable shoulder path.',5,'per hand'],
['rdl-db','DB Romanian Deadlift','Dumbbell','Hamstrings,Glutes','Back,Forearms','Soft knees; hinge hips back; keep weights close and spine neutral.',5,'per hand'],
['knee-raise','Captain’s Chair Knee Raise','Bodyweight','Core','','Control the pelvis; avoid swinging.',0,'bodyweight'],
['chest-machine','Machine Chest Press','Machine','Chest','Front delts,Triceps','Set handles near chest level; press without shrugging.',10,'machine'],
['shoulder-machine','Machine Shoulder Press','Machine','Front delts','Side delts,Triceps','Adjust seat and use a comfortable range.',10,'machine'],
['bench-bar','Barbell Bench Press','Barbell','Chest','Front delts,Triceps','Use safeties or spotter; keep feet planted and lower with control.',5,'total'],
['incline-bar','Incline Barbell Press','Barbell','Chest','Front delts,Triceps','Use safeties or spotter; keep wrists stacked.',5,'total'],
['fly-cable','Cable Fly','Cable','Chest','Front delts','Use a soft elbow bend and controlled range.',5,'per side'],
['pushup','Push-up','Bodyweight','Chest','Triceps,Front delts,Core','Maintain a straight torso; scale with an elevated surface.',0,'bodyweight'],
['dip','Assisted Dip','Machine','Triceps,Chest','Front delts','Use a comfortable depth; avoid shoulder pain.',5,'assistance'],
['pullup','Pull-up','Bodyweight','Back','Biceps,Forearms','Avoid swinging; control the descent.',0,'bodyweight'],
['assisted-pull','Assisted Pull-up','Machine','Back','Biceps','Set appropriate assistance; pull elbows down.',5,'assistance'],
['row-db','One-arm DB Row','Dumbbell','Back','Biceps,Rear delts','Brace against bench; pull elbow toward hip.',5,'per hand'],
['row-bar','Barbell Row','Barbell','Back','Biceps,Rear delts,Core','Hinge and brace; keep bar close.',5,'total'],
['row-cable','Seated Cable Row','Cable','Back','Biceps,Rear delts','Stay steady; avoid rocking.',10,'stack'],
['face-pull','Cable Face Pull','Cable','Rear delts,Traps','Back','Pull toward face with controlled elbows.',5,'stack'],
['pullover','Straight-arm Pulldown','Cable','Back','Triceps','Keep elbows nearly fixed and ribs down.',5,'stack'],
['lateral-cable','Cable Lateral Raise','Cable','Side delts','Traps','Raise smoothly without torso lean.',5,'stack'],
['rear-db','DB Rear Delt Fly','Dumbbell','Rear delts','Traps,Back','Hinge or use chest support; avoid shrugging.',5,'per hand'],
['shrug','DB Shrug','Dumbbell','Traps','Forearms','Lift shoulders vertically without rolling.',5,'per hand'],
['curl-cable','Cable Bicep Curl','Cable','Biceps','Forearms','Keep elbows steady and control lowering.',5,'stack'],
['curl-preacher','Preacher Curl','Machine','Biceps','Forearms','Keep upper arms supported; avoid forcing elbow extension.',5,'machine'],
['curl-bar','Barbell Curl','Barbell','Biceps','Forearms','Maintain a stable torso; avoid swinging.',5,'total'],
['triceps-over','Overhead Cable Triceps Extension','Cable','Triceps','','Keep elbows comfortable; move at elbow.',5,'stack'],
['triceps-db','DB Overhead Triceps Extension','Dumbbell','Triceps','','Brace and avoid painful shoulder positions.',5,'total'],
['squat-bar','Barbell Squat','Barbell','Quadriceps,Glutes','Core,Back','Use rack safeties; brace; choose comfortable depth.',5,'total'],
['goblet','Goblet Squat','Dumbbell','Quadriceps,Glutes','Core','Hold weight close; sit between hips with control.',5,'total'],
['hack','Hack Squat','Machine','Quadriceps,Glutes','Hamstrings','Keep feet stable and back supported.',10,'machine'],
['split','DB Split Squat','Dumbbell','Quadriceps,Glutes','Hamstrings,Core','Use stable stance; lower with control; reps per side.',5,'per hand'],
['lunge','DB Reverse Lunge','Dumbbell','Quadriceps,Glutes','Hamstrings,Core','Step back softly; keep balance; reps per side.',5,'per hand'],
['rdl-bar','Barbell Romanian Deadlift','Barbell','Hamstrings,Glutes','Back,Forearms','Hinge hips back with soft knees; maintain neutral spine.',5,'total'],
['deadlift','Barbell Deadlift','Barbell','Glutes,Hamstrings','Back,Quadriceps,Core,Forearms','Brace before lifting; keep bar close; use controlled technique.',5,'total'],
['hip-thrust','Hip Thrust','Barbell','Glutes','Hamstrings,Core','Keep ribs down and avoid excessive lower-back extension.',5,'total'],
['lying-curl','Lying Leg Curl','Machine','Hamstrings','','Keep hips supported; curl with control.',10,'machine'],
['calf-machine','Seated Calf Raise','Machine','Calves','','Pause at top and lower with control.',10,'machine'],
['calf-stand','Standing Calf Raise Machine','Machine','Calves','','Use a comfortable stretch and smooth tempo.',10,'machine'],
['plank','Plank','Bodyweight','Core','','Brace with normal breathing; log seconds as reps if using a timed plan.',0,'bodyweight'],
['crunch','Crunch','Bodyweight','Core','','Curl trunk with control; avoid pulling neck.',0,'bodyweight'],
['deadbug','Dead Bug','Bodyweight','Core','','Keep lower back supported; move slowly; reps per side.',0,'bodyweight'],
['pallof','Pallof Press','Cable','Core','','Resist rotation; maintain steady stance; reps per side.',5,'stack'],
['woodchop','Cable Woodchop','Cable','Core','','Rotate through a comfortable range; reps per side.',5,'stack'],
['ab-machine','Ab Crunch Machine','Machine','Core','','Adjust seat; flex trunk without jerking.',10,'machine'],
['hip-abd','Hip Abduction','Machine','Glutes','','Keep pelvis steady; control return.',10,'machine'],
['back-ext','Back Extension','Bodyweight','Back,Glutes','Hamstrings','Hinge at hips; stop at neutral alignment.',0,'bodyweight']];
exerciseRows.push(...[["decline-situp", "Full Decline Sit-Up", "Bodyweight", "Core", "", "Secure feet on decline bench; curl up then sit tall without jerking; lower slowly; stop if back or hip discomfort.", 0, "bodyweight", false], ["rear-db-seated", "Seated DB Rear Delt Fly", "Dumbbell", "Rear delts", "Traps,Back", "Sit on bench edge, hinge with stable torso; sweep soft elbows outward; avoid shrugging.", 5, "per hand", false], ["glute-bridge-db", "DB Glute Bridge", "Dumbbell", "Glutes", "Hamstrings,Core", "Lie on mat with knees bent; pad one dumbbell across hips; drive through feet and pause at neutral hip extension.", 5, "total", false], ["hip-abd-side", "Side-Lying Hip Abduction", "Bodyweight", "Glutes", "", "Lie on side with hips stacked; lift straight top leg without rolling pelvis; reps each side.", 0, "bodyweight", true], ["curl-incline-db", "Incline DB Curl", "Dumbbell", "Biceps", "Forearms", "Sit against incline bench, arms hanging; curl without swinging shoulders; lower slowly.", 5, "per hand", false], ["hip-thrust-smith", "Smith Machine Hip Thrust", "Machine", "Glutes", "Hamstrings,Core", "Secure bench and pad bar across hips; drive through feet; finish with ribs down; use safeties.", 10, "machine", false], ["glute-kickback", "Cable Glute Kickback", "Cable", "Glutes", "", "Attach ankle strap; brace with hands; extend hip without arching back; reps each side.", 5, "stack", true], ["reverse-crunch", "Reverse Crunch", "Bodyweight", "Core", "", "Lie on mat; bend knees; curl pelvis upward without swinging legs.", 0, "bodyweight", false], ["glute-bridge-bw", "Bodyweight Glute Bridge", "Bodyweight", "Glutes", "Hamstrings", "Lie with feet planted; squeeze glutes to lift pelvis without arching lower back.", 0, "bodyweight", false], ["hip-thrust-db", "DB Hip Thrust", "Dumbbell", "Glutes", "Hamstrings,Core", "Upper back on stable bench; pad single dumbbell at hips; extend hips to neutral.", 5, "total", false], ["hip-thrust-machine", "Machine Hip Thrust / Glute Drive", "Machine", "Glutes", "Hamstrings", "Adjust pad and feet; brace; extend hips without arching back.", 10, "machine", false], ["x-decline-db-press", "Decline DB Press", "Dumbbell", "Chest", "Triceps,Front delts", "Use stable decline bench and spotter if needed; press above chest, not face.", 5, "per hand", false], ["x-decline-barbell-press", "Decline Barbell Press", "Barbell", "Chest", "Triceps,Front delts", "Use spotter and safeties; control bar toward lower chest.", 5, "total", false], ["x-incline-machine-chest-press", "Incline Machine Chest Press", "Machine", "Chest", "Front delts,Triceps", "Adjust seat so handles align with upper chest; press smoothly.", 10, "machine", false], ["x-close-grip-barbell-bench-press", "Close-Grip Barbell Bench Press", "Barbell", "Triceps,Chest", "Front delts", "Use shoulder-width grip and safeties; keep elbows comfortably tucked.", 5, "total", false], ["x-db-floor-press", "DB Floor Press", "Dumbbell", "Chest,Triceps", "Front delts", "Lie on floor; pause upper arms gently on floor before pressing.", 5, "per hand", false], ["x-db-chest-fly", "DB Chest Fly", "Dumbbell", "Chest", "Front delts", "Keep a soft elbow bend; lower only within comfortable shoulder range.", 5, "per hand", false], ["x-incline-db-fly", "Incline DB Fly", "Dumbbell", "Chest", "Front delts", "Use modest incline; sweep arms together without straightening elbows.", 5, "per hand", false], ["x-low-to-high-cable-fly", "Low-to-High Cable Fly", "Cable", "Chest", "Front delts", "Set both pulleys low; bring handles up and inward with soft elbows.", 5, "per side", false], ["x-high-to-low-cable-fly", "High-to-Low Cable Fly", "Cable", "Chest", "Front delts", "Set pulleys high; sweep handles down and inward without leaning.", 5, "per side", false], ["x-incline-push-up", "Incline Push-up", "Bodyweight", "Chest", "Triceps,Core", "Hands on stable raised surface; keep torso straight.", 0, "bodyweight", false], ["x-decline-push-up", "Decline Push-up", "Bodyweight", "Chest", "Triceps,Front delts", "Feet on stable bench; brace trunk and lower under control.", 0, "bodyweight", false], ["x-chest-dip", "Chest Dip", "Bodyweight", "Chest,Triceps", "Front delts", "Use parallel bars; slight forward lean; stop before shoulder discomfort.", 0, "bodyweight", false], ["x-neutral-grip-lat-pulldown", "Neutral-Grip Lat Pulldown", "Cable", "Back", "Biceps", "Use neutral handle; pull elbows down without rocking.", 5, "stack", false], ["x-wide-grip-lat-pulldown", "Wide-Grip Lat Pulldown", "Cable", "Back", "Biceps", "Use comfortable grip; pull toward upper chest, not behind neck.", 5, "stack", false], ["x-underhand-lat-pulldown", "Underhand Lat Pulldown", "Cable", "Back", "Biceps", "Use comfortable supinated grip; draw elbows toward ribs.", 5, "stack", false], ["x-single-arm-cable-pulldown", "Single-Arm Cable Pulldown", "Cable", "Back", "Biceps", "Set high pulley; pull elbow down toward hip; reps each side.", 5, "stack", true], ["x-chest-supported-db-row", "Chest-Supported DB Row", "Dumbbell", "Back", "Biceps,Rear delts", "Lie chest-down on incline bench; draw elbows back without shrugging.", 5, "per hand", false], ["x-chest-supported-machine-row", "Chest-Supported Machine Row", "Machine", "Back", "Biceps,Rear delts", "Adjust chest pad; row with stable torso.", 10, "machine", false], ["x-t-bar-row", "T-Bar Row", "Barbell", "Back", "Biceps,Rear delts", "Brace hinge or chest support; pull toward torso without jerking.", 5, "total", false], ["x-single-arm-cable-row", "Single-Arm Cable Row", "Cable", "Back", "Biceps,Rear delts", "Brace torso; pull handle to waist; reps each side.", 5, "stack", true], ["x-inverted-row", "Inverted Row", "Bodyweight", "Back", "Biceps,Core", "Use secure bar; keep body straight; pull chest toward bar.", 0, "bodyweight", false], ["x-chin-up", "Chin-up", "Bodyweight", "Back,Biceps", "Forearms", "Use underhand grip; pull without swinging.", 0, "bodyweight", false], ["x-neutral-grip-pull-up", "Neutral-Grip Pull-up", "Bodyweight", "Back", "Biceps", "Use parallel handles; control descent.", 0, "bodyweight", false], ["x-db-pullover", "DB Pullover", "Dumbbell", "Back,Chest", "Triceps", "Support upper back; hold one dumbbell securely; avoid excessive shoulder range.", 5, "total", false], ["x-arnold-press", "Arnold Press", "Dumbbell", "Front delts,Side delts", "Triceps", "Rotate smoothly from palms facing in to forward; avoid arching.", 5, "per hand", false], ["x-standing-db-shoulder-press", "Standing DB Shoulder Press", "Dumbbell", "Front delts", "Side delts,Triceps,Core", "Brace standing; press without leaning backward.", 5, "per hand", false], ["x-barbell-overhead-press", "Barbell Overhead Press", "Barbell", "Front delts", "Side delts,Triceps", "Brace trunk; press bar overhead along a close path.", 5, "total", false], ["x-landmine-press", "Landmine Press", "Barbell", "Front delts", "Chest,Triceps", "Anchor bar; press forward and up with ribs down.", 5, "total", false], ["x-machine-lateral-raise", "Machine Lateral Raise", "Machine", "Side delts", "Traps", "Align elbows with pads; lift without shrugging.", 10, "machine", false], ["x-seated-db-lateral-raise", "Seated DB Lateral Raise", "Dumbbell", "Side delts", "Traps", "Sit upright; raise soft elbows outward without swinging.", 5, "per hand", false], ["x-db-front-raise", "DB Front Raise", "Dumbbell", "Front delts", "Traps", "Raise in front to comfortable height; avoid leaning.", 5, "per hand", false], ["x-chest-supported-rear-delt-fly", "Chest-Supported Rear Delt Fly", "Dumbbell", "Rear delts", "Traps,Back", "Lie face-down on incline bench; sweep arms out with soft elbows.", 5, "per hand", false], ["x-single-arm-cable-rear-delt-fly", "Single-Arm Cable Rear Delt Fly", "Cable", "Rear delts", "Back", "Use shoulder-height pulley; pull across body without rotating; reps each side.", 5, "stack", true], ["x-barbell-shrug", "Barbell Shrug", "Barbell", "Traps", "Forearms", "Stand tall; shrug vertically and lower slowly.", 5, "total", false], ["x-cable-shrug", "Cable Shrug", "Cable", "Traps", "Forearms", "Stand centered; elevate shoulders without rolling.", 5, "stack", false], ["x-ez-bar-curl", "EZ-Bar Curl", "Barbell", "Biceps", "Forearms", "Use comfortable angled grip; keep elbows still.", 5, "total", false], ["x-db-concentration-curl", "DB Concentration Curl", "Dumbbell", "Biceps", "Forearms", "Support elbow against inner thigh; curl without swinging; reps each side.", 5, "total", true], ["x-db-preacher-curl", "DB Preacher Curl", "Dumbbell", "Biceps", "Forearms", "Support upper arm; avoid forcing lockout; reps each side.", 5, "total", true], ["x-spider-curl", "Spider Curl", "Dumbbell", "Biceps", "Forearms", "Lie chest-down on incline bench; curl with arms hanging.", 5, "per hand", false], ["x-cross-body-hammer-curl", "Cross-Body Hammer Curl", "Dumbbell", "Biceps,Forearms", "", "Curl toward opposite shoulder; reps each side.", 5, "per hand", true], ["x-reverse-barbell-curl", "Reverse Barbell Curl", "Barbell", "Forearms,Biceps", "", "Use overhand grip; keep wrists neutral.", 5, "total", false], ["x-rope-cable-hammer-curl", "Rope Cable Hammer Curl", "Cable", "Biceps,Forearms", "", "Hold rope ends; curl with neutral wrists.", 5, "stack", false], ["x-single-arm-cable-curl", "Single-Arm Cable Curl", "Cable", "Biceps", "Forearms", "Keep upper arm still; reps each side.", 5, "stack", true], ["x-bayesian-cable-curl", "Bayesian Cable Curl", "Cable", "Biceps", "Forearms", "Face away from low pulley; arm slightly behind torso; reps each side.", 5, "stack", true], ["x-rope-triceps-pushdown", "Rope Triceps Pushdown", "Cable", "Triceps", "", "Elbows fixed at sides; straighten arms and separate rope ends.", 5, "stack", false], ["x-reverse-grip-pushdown", "Reverse-Grip Pushdown", "Cable", "Triceps", "", "Use comfortable underhand grip; keep wrists stacked.", 5, "stack", false], ["x-single-arm-triceps-pushdown", "Single-Arm Triceps Pushdown", "Cable", "Triceps", "", "Keep elbow near torso; reps each side.", 5, "stack", true], ["x-ez-bar-skull-crusher", "EZ-Bar Skull Crusher", "Barbell", "Triceps", "", "Lie on bench; flex elbows to lower bar safely; use spotter if needed.", 5, "total", false], ["x-db-skull-crusher", "DB Skull Crusher", "Dumbbell", "Triceps", "", "Lie on bench; lower dumbbells by bending elbows, not shoulders.", 5, "per hand", false], ["x-single-arm-overhead-db-extension", "Single-Arm Overhead DB Extension", "Dumbbell", "Triceps", "", "Brace torso; flex and extend elbow; reps each side.", 5, "total", true], ["x-cable-triceps-kickback", "Cable Triceps Kickback", "Cable", "Triceps", "", "Hinge slightly; keep upper arm still; reps each side.", 5, "stack", true], ["x-db-triceps-kickback", "DB Triceps Kickback", "Dumbbell", "Triceps", "", "Support torso; extend elbow without swinging; reps each side.", 5, "total", true], ["x-close-grip-push-up", "Close-Grip Push-up", "Bodyweight", "Triceps,Chest", "Core", "Hands just inside shoulder width; keep trunk rigid.", 0, "bodyweight", false], ["x-front-squat", "Front Squat", "Barbell", "Quadriceps,Glutes", "Core", "Use rack safeties; keep elbows up; brace and descend comfortably.", 5, "total", false], ["x-smith-machine-squat", "Smith Machine Squat", "Machine", "Quadriceps,Glutes", "Core", "Set safeties; find comfortable foot placement before loading.", 10, "machine", false], ["x-belt-squat", "Belt Squat", "Machine", "Quadriceps,Glutes", "", "Secure belt; sit down between hips with stable feet.", 10, "machine", false], ["x-bodyweight-squat", "Bodyweight Squat", "Bodyweight", "Quadriceps,Glutes", "Core", "Sit between hips; keep feet planted and knees tracking toes.", 0, "bodyweight", false], ["x-db-bulgarian-split-squat", "DB Bulgarian Split Squat", "Dumbbell", "Quadriceps,Glutes", "Hamstrings,Core", "Rear foot on low stable bench; lower with balance; reps each side.", 5, "per hand", true], ["x-bodyweight-split-squat", "Bodyweight Split Squat", "Bodyweight", "Quadriceps,Glutes", "Core", "Use split stance and support as needed; reps each side.", 0, "bodyweight", true], ["x-db-walking-lunge", "DB Walking Lunge", "Dumbbell", "Quadriceps,Glutes", "Hamstrings,Core", "Step forward with controlled descent; reps each side.", 5, "per hand", true], ["x-db-step-up", "DB Step-up", "Dumbbell", "Quadriceps,Glutes", "Core", "Use stable low step; drive through leading leg; reps each side.", 5, "per hand", true], ["x-single-leg-leg-press", "Single-Leg Leg Press", "Machine", "Quadriceps,Glutes", "", "Use conservative resistance; keep pelvis supported; reps each side.", 10, "machine", true], ["x-single-leg-extension", "Single-Leg Extension", "Machine", "Quadriceps", "", "Align knee with pivot; extend smoothly; reps each side.", 10, "machine", true], ["x-single-leg-seated-curl", "Single-Leg Seated Curl", "Machine", "Hamstrings", "", "Align knee with pivot; control curl and return; reps each side.", 10, "machine", true], ["x-standing-leg-curl", "Standing Leg Curl", "Machine", "Hamstrings", "", "Keep hip steady; bend knee smoothly; reps each side.", 10, "machine", true], ["x-db-sumo-squat", "DB Sumo Squat", "Dumbbell", "Quadriceps,Glutes", "Core", "Hold one dumbbell; use comfortable wide stance and knee tracking.", 5, "total", false], ["x-cable-pull-through", "Cable Pull-Through", "Cable", "Glutes,Hamstrings", "Core", "Face away from low pulley; hinge hips back and stand tall.", 5, "stack", false], ["x-single-leg-db-rdl", "Single-Leg DB RDL", "Dumbbell", "Hamstrings,Glutes", "Core", "Use support if needed; hinge with square hips; reps each side.", 5, "per hand", true], ["x-kickstand-db-rdl", "Kickstand DB RDL", "Dumbbell", "Hamstrings,Glutes", "Core", "Use rear toe for balance; hinge over front leg; reps each side.", 5, "per hand", true], ["x-smith-machine-rdl", "Smith Machine RDL", "Machine", "Hamstrings,Glutes", "Back", "Set safeties; hinge with soft knees; stop before spine rounds.", 10, "machine", false], ["x-trap-bar-deadlift", "Trap-Bar Deadlift", "Barbell", "Glutes,Quadriceps", "Hamstrings,Back,Core", "Stand centered; brace; push floor away with controlled lift.", 5, "total", false], ["x-sumo-deadlift", "Sumo Deadlift", "Barbell", "Glutes,Quadriceps", "Hamstrings,Back", "Use comfortable wide stance; brace and keep bar close.", 5, "total", false], ["x-cable-hip-abduction", "Cable Hip Abduction", "Cable", "Glutes", "", "Use ankle strap; move leg out without leaning; reps each side.", 5, "stack", true], ["x-hip-adduction-machine", "Hip Adduction Machine", "Machine", "Adductors", "", "Set comfortable range; bring pads inward slowly.", 10, "machine", false], ["x-banded-lateral-walk", "Banded Lateral Walk", "Other", "Glutes", "", "Keep band tension and knees soft; count steps each direction.", 0, "bodyweight", false], ["x-clamshell", "Clamshell", "Bodyweight", "Glutes", "", "Lie on side with knees bent; open top knee without rolling hips; reps each side.", 0, "bodyweight", true], ["x-single-leg-glute-bridge", "Single-Leg Glute Bridge", "Bodyweight", "Glutes", "Hamstrings", "Keep pelvis level; lift through planted foot; reps each side.", 0, "bodyweight", true], ["x-frog-pump", "Frog Pump", "Bodyweight", "Glutes", "", "Lie with soles together; lift hips without arching back.", 0, "bodyweight", false], ["x-donkey-kick", "Donkey Kick", "Bodyweight", "Glutes", "Core", "On hands and knees; extend bent leg without arching; reps each side.", 0, "bodyweight", true], ["x-fire-hydrant", "Fire Hydrant", "Bodyweight", "Glutes", "Core", "On hands and knees; lift knee sideways without rotating; reps each side.", 0, "bodyweight", true], ["x-single-leg-calf-raise", "Single-Leg Calf Raise", "Bodyweight", "Calves", "", "Use support; lift and lower through full comfortable range; reps each side.", 0, "bodyweight", true], ["x-leg-press-calf-raise", "Leg Press Calf Raise", "Machine", "Calves", "", "Use safety stops; press through forefoot with controlled ankles.", 10, "machine", false], ["x-db-seated-calf-raise", "DB Seated Calf Raise", "Dumbbell", "Calves", "", "Sit with padded dumbbell on thighs; raise heels slowly.", 5, "total", false], ["x-tibialis-raise", "Tibialis Raise", "Bodyweight", "Calves", "", "Lean against wall; lift toes while heels stay planted.", 0, "bodyweight", false], ["x-hanging-knee-raise", "Hanging Knee Raise", "Bodyweight", "Core", "", "Hang securely; curl pelvis and lift knees without swinging.", 0, "bodyweight", false], ["x-hanging-leg-raise", "Hanging Leg Raise", "Bodyweight", "Core", "", "Hang securely; lift legs under control; bend knees if needed.", 0, "bodyweight", false], ["x-lying-leg-raise", "Lying Leg Raise", "Bodyweight", "Core", "", "Lie on mat; lower legs only while trunk stays controlled.", 0, "bodyweight", false], ["x-bicycle-crunch", "Bicycle Crunch", "Bodyweight", "Core", "", "Rotate ribs toward opposite knee slowly; reps each side.", 0, "bodyweight", true], ["x-heel-tap", "Heel Tap", "Bodyweight", "Core", "", "Lie with knees bent; curl slightly and reach toward heels; reps each side.", 0, "bodyweight", true], ["x-bird-dog", "Bird Dog", "Bodyweight", "Core", "Glutes", "On hands and knees; extend opposite limbs without rotating; reps each side.", 0, "bodyweight", true], ["x-side-plank", "Side Plank", "Bodyweight", "Core", "", "Support elbow under shoulder; keep hips stacked; log seconds each side.", 0, "bodyweight", true], ["x-ab-wheel-rollout", "Ab Wheel Rollout", "Other", "Core", "Back", "Kneel; brace and roll only as far as lumbar position allows.", 0, "bodyweight", false], ["x-stability-ball-crunch", "Stability Ball Crunch", "Other", "Core", "", "Support lower back on ball; curl ribs toward pelvis slowly.", 0, "bodyweight", false], ["x-cable-side-bend", "Cable Side Bend", "Cable", "Core", "", "Brace pelvis; bend side to side in controlled range; reps each side.", 5, "stack", true], ["x-db-side-bend", "DB Side Bend", "Dumbbell", "Core", "", "Hold one dumbbell; side bend with controlled range; reps each side.", 5, "total", true], ["x-farmer-carry", "Farmer Carry", "Dumbbell", "Forearms,Traps", "Core", "Walk tall with weights at sides; log seconds, not repetitions.", 5, "per hand", false], ["x-suitcase-carry", "Suitcase Carry", "Dumbbell", "Core,Forearms", "Traps", "Carry one dumbbell; resist leaning; log seconds each side.", 5, "total", true], ["x-wrist-curl", "Wrist Curl", "Dumbbell", "Forearms", "", "Support forearms; flex wrists slowly through comfortable range.", 5, "per hand", false], ["x-reverse-wrist-curl", "Reverse Wrist Curl", "Dumbbell", "Forearms", "", "Support forearms palms down; extend wrists under control.", 5, "per hand", false]]);
const PER_SIDE_IDS=new Set(['row-db','split','lunge','deadbug','pallof','woodchop']);
const TIMED_IDS=new Set(['plank','x-side-plank','x-farmer-carry','x-suitcase-carry']);
const LIBRARY=exerciseRows.map(([id,name,equipment,primary,secondary,cue,increment,mode,side])=>({id,name,equipment,primary:primary.split(',').filter(Boolean),secondary:secondary.split(',').filter(Boolean),cue,increment,mode,perSide:!!side||PER_SIDE_IDS.has(id),timed:TIMED_IDS.has(id)}));
const item=(id,weight,sets,min,max,rest)=>({id,weight,sets,min,max,rest});
const DEFAULT_PROGRAM={id:'strength-v3',name:'Strength V3',days:[
{name:'Push day',focus:'Chest, shoulders & triceps',items:[item('incline-db',30,3,8,12,120),item('flat-db',30,3,8,12,120),item('pec-deck',50,2,12,15,75),item('lateral-db',10,3,12,20,75),item('pushdown',70,3,10,15,75)]},
{name:'Pull day',focus:'Back & biceps',items:[item('pulldown',105,3,8,12,120),item('row',125,3,8,12,120),item('reverse-pec',40,2,12,15,75),item('curl-db',20,3,10,15,75),item('hammer-db',15,2,10,15,75)]},
{name:'Legs & core',focus:'Quadriceps, hamstrings & abs',items:[item('leg-press',240,3,8,12,150),item('leg-curl',60,3,10,15,90),item('leg-ext',50,2,10,15,75),item('calf-db',20,2,12,20,75),item('crunch-cable',40,3,10,15,75)]},
{name:'Upper body',focus:'Chest, back & shoulders',items:[item('incline-db',30,3,8,12,120),item('pulldown',105,3,8,12,120),item('row',125,2,8,12,120),item('shoulder-db',25,2,8,12,120),item('pec-deck',50,2,12,15,75),item('lateral-db',10,2,12,20,75)]},
{name:'Lower & core',focus:'Posterior chain, legs & abs',items:[item('rdl-db',20,3,8,12,150),item('leg-press',240,3,8,12,150),item('leg-curl',60,2,10,15,90),item('calf-db',20,2,12,20,75),item('crunch-cable',40,2,10,15,75),item('knee-raise',0,2,10,15,75)]},
{name:'Recovery day',focus:'Walking & recovery',items:[]},{name:'Recovery day',focus:'Walking & recovery',items:[]} ]};
const V31={id:'strength-v3-1',name:'Strength V3.1',days:[
{name:'Push',focus:'Chest, shoulders & triceps',items:[item('incline-db',30,3,8,12,120),item('flat-db',30,3,8,12,120),item('pec-deck',65,2,12,15,75),item('lateral-db',10,3,12,20,75),item('pushdown',70,3,10,15,75),item('triceps-over',0,2,10,15,75)]},
{name:'Pull',focus:'Back & biceps',items:[item('pulldown',105,3,8,12,120),item('row',135,3,8,12,120),item('rear-db-seated',10,2,12,15,75),item('curl-db',20,3,10,15,75),item('hammer-db',15,2,10,15,75)]},
{name:'Lower A',focus:'Glutes, quads & core',items:[item('glute-bridge-db',0,3,10,15,120),item('leg-press',260,3,8,12,150),item('leg-curl',80,2,10,15,90),item('leg-ext',45,2,10,15,75),item('calf-db',20,2,12,20,75),item('decline-situp',0,2,10,15,75)]},
{name:'Upper & arms',focus:'Chest, back, shoulders & arms',items:[item('incline-db',30,3,8,12,120),item('pulldown',105,3,8,12,120),item('row',135,2,8,12,120),item('shoulder-db',25,2,8,12,120),item('pec-deck',65,2,12,15,75),item('curl-incline-db',0,2,10,15,75),item('pushdown',70,2,10,15,75)]},
{name:'Lower B',focus:'Glutes, hamstrings & core',items:[item('rdl-db',0,3,10,12,150),item('leg-press',240,2,8,12,150),item('leg-curl',80,2,10,15,90),item('hip-abd-side',0,2,15,20,75),item('crunch-cable',40,2,12,15,75),item('decline-situp',0,2,10,15,75)]},
{name:'Recovery day',focus:'Walking & recovery',items:[]},{name:'Recovery day',focus:'Walking & recovery',items:[]}]};
const THEME={bg:'#edf2f7',card:'#ffffff',accent:'#356bd6',success:'#26966e',cardio:'#7952b3',amber:'#a86b22',ink:'#17283e',muted:'#52657a',line:'#dce4ee'};
const DARK={bg:'#151d29',card:'#202c3a',accent:'#7fa6ff',success:'#66d4a7',cardio:'#bd9cf8',amber:'#f2b66a',ink:'#eef4fc',muted:'#afbed0',line:'#34465c'};

// New IDs are additive: historical exercise conventions are never changed.
LIBRARY.find(e=>e.id==='hip-abd').name='Seated Hip Abduction (Outer Thigh)';
LIBRARY.push({id:'dual-cable-rear-fly',name:'Standing Dual-Cable Reverse Fly',equipment:'Cable',primary:['Rear delts'],secondary:['Traps','Back'],cue:'Set both pulleys around shoulder height. Hold the opposite cable in each hand, step to the center, brace and sweep both softly bent arms outward. Keep shoulders down, avoid shrugging or turning this into a row. Start light; record the load on each stack.',increment:5,mode:'per side',perSide:false,timed:false});
const V32=JSON.parse(JSON.stringify(V31));
V32.id='strength-v3-2'; V32.name='Strength V3.2';
V32.days[1].items=[item('pulldown',125,3,8,12,120),item('row',145,3,8,12,120),item('dual-cable-rear-fly',15,2,12,15,75),item('x-db-preacher-curl',20,3,10,12,75),item('hammer-db',20,2,8,12,75)];
const MUSCLE_TARGETS={'Chest':[10,16],'Back':[10,16],'Front delts':[2,8],'Side delts':[4,10],'Rear delts':[4,10],'Biceps':[8,14],'Triceps':[8,14],'Quadriceps':[8,14],'Hamstrings':[6,12],'Glutes':[8,14],'Calves':[2,6],'Core':[4,8],'Forearms':[2,8],'Traps':[0,6],'Adductors':[0,6]};

// V1.3 uses new exercise IDs for Smith per-side logging; legacy total/machine entries remain unchanged.
LIBRARY.push(
{id:'smith-flat-side',name:'Smith Flat Bench Press',equipment:'Smith machine',primary:['Chest'],secondary:['Front delts','Triceps'],cue:'Set safeties and bench alignment. Use controlled lowering, stacked wrists and a comfortable range. Log plates per side.',increment:5,mode:'smith side',perSide:false,timed:false},
{id:'smith-incline-side',name:'Smith Incline Bench Press',equipment:'Smith machine',primary:['Chest'],secondary:['Front delts','Triceps'],cue:'Use a modest incline, safety stops, and controlled pressing. Log plates per side.',increment:5,mode:'smith side',perSide:false,timed:false},
{id:'smith-rdl-side',name:'Smith Machine RDL (plates per side)',equipment:'Smith machine',primary:['Hamstrings','Glutes'],secondary:['Back'],cue:'Warm up lighter, set safeties, hinge hips back with soft knees and neutral spine. Short of failure while learning; stop if back pain returns. Log plates per side.',increment:5,mode:'smith side',perSide:false,timed:false});
// Strength V4.0. Each load follows its exercise's logging convention.
// The trainee can calibrate every exercise independently of these suggested loads.
const V40={id:'strength-v4-0',name:'Strength V4.0',days:[
  {name:'Push',focus:'Chest, side delts and triceps',cardio:'20 min',items:[
    item('bench-bar',135,2,8,12,180),
    item('lateral-db',10,2,12,20,120),
    item('incline-db',40,2,8,12,180),
    item('pushdown',80,2,10,15,120),
    item('x-low-to-high-cable-fly',25,2,10,15,120),
    item('triceps-over',25,2,10,15,120),
    item('pec-deck',105,2,8,12,120)
  ]},
  {name:'Pull',focus:'Back, rear delts, biceps and traps',cardio:'20 min',items:[
    item('pulldown',125,2,10,15,180),
    item('dual-cable-rear-fly',20,2,12,15,120),
    item('row',145,2,10,15,180),
    item('x-db-preacher-curl',25,2,8,12,120),
    item('shrug',25,2,12,20,120),
    item('hammer-db',20,2,10,15,150)
  ]},
  {name:'Lower & Core',focus:'Quads, hamstrings, glutes, calves and abs',cardio:'Optional',items:[
    item('leg-press',260,2,10,15,180),
    item('leg-curl',80,2,10,15,150),
    item('leg-ext',65,2,10,15,120),
    item('x-db-bulgarian-split-squat',20,2,8,12,180),
    item('calf-db',30,2,15,20,120),
    item('hip-abd',80,2,15,20,120),
    item('ab-machine',100,2,8,12,120)
  ]},
  {name:'Upper A',focus:'Chest, back and shoulders',cardio:'15–20 min',items:[
    item('bench-bar',135,2,8,12,180),
    item('pulldown',125,2,10,15,180),
    item('smith-incline-side',20,2,8,12,180),
    item('row',145,2,10,15,180),
    item('shoulder-machine',55,2,8,12,150),
    item('lateral-db',10,2,12,20,120)
  ]},
  {name:'Upper B',focus:'Arms, rear delts, traps and abs',cardio:'15–20 min',items:[
    item('x-db-preacher-curl',25,2,8,12,120),
    item('pushdown',80,2,10,15,120),
    item('dual-cable-rear-fly',20,2,12,15,120),
    item('hammer-db',20,2,10,15,150),
    item('triceps-over',25,2,10,15,120),
    item('shrug',25,2,12,20,120),
    item('ab-machine',100,2,8,12,120)
  ]},
  {name:'Recovery day',focus:'30–45 min walk',items:[],cardio:'30–45 min walk'},
  {name:'Recovery day',focus:'Recovery',items:[],cardio:'Recovery'}
]};

// Preserve legacy Smith entries and offer plate-per-side variants for other Smith lifts.
LIBRARY.push({id:'smith-squat-side',name:'Smith Squat (plates per side)',equipment:'Smith machine',primary:['Quadriceps','Glutes'],secondary:['Core'],cue:'Set safeties; use a comfortable stance and controlled depth. Log plates per side.',increment:5,mode:'smith side',perSide:false,timed:false},{id:'smith-hipthrust-side',name:'Smith Hip Thrust (plates per side)',equipment:'Smith machine',primary:['Glutes'],secondary:['Hamstrings','Core'],cue:'Secure bench, pad bar at hips, drive through feet and finish with ribs down. Use safeties.',increment:5,mode:'smith side',perSide:false,timed:false});

// The starter plans deliberately have no preset external loads. A zero means body weight.
const STARTERS=(()=>{
  const set=(id,min=8,max=12,rest=150,sets=2)=>
    item(id,LIBRARY.find(e=>e.id===id).mode==='bodyweight'?0:'',sets,min,max,rest);
  const rest=()=>({name:'Recovery day',focus:'Rest or easy movement',items:[]});
  return [
    {id:'starter-full-body',name:'Beginner Full Body',days:[
      {name:'Full Body A',focus:'Legs, horizontal press and row, core',items:[
        set('leg-press',10,15,180),set('chest-machine'),set('row'),set('leg-curl',10,15),set('deadbug',6,10,120)
      ]},rest(),
      {name:'Full Body B',focus:'Squat, upper back, shoulders and glutes',items:[
        set('goblet',8,12,180),set('pulldown'),set('shoulder-machine'),set('glute-bridge-bw',10,15,120),
        set('curl-db',10,15,120),set('pushdown',10,15,120)
      ]},rest(),
      {name:'Full Body C',focus:'Legs, upper chest, back and core',items:[
        set('leg-press',10,15,180),set('x-incline-machine-chest-press'),set('row'),set('leg-curl',10,15),
        set('calf-stand',12,20,120),set('ab-machine',10,15,120)
      ]},rest(),rest()
    ]},
    {id:'starter-upper-lower',name:'Upper / Lower',days:[
      {name:'Upper A',focus:'Horizontal press and row, shoulders and arms',items:[
        set('flat-db',8,12,180,3),set('row',8,12,180,3),set('shoulder-machine'),set('pulldown'),set('pushdown',10,15,120),set('hammer-db',10,15,120)
      ]},
      {name:'Lower A',focus:'Quads, hamstrings, glutes and core',items:[
        set('leg-press',10,15,180,3),set('leg-curl',10,15,150,3),set('leg-ext',10,15,120),
        set('glute-bridge-db',10,15),set('calf-stand',12,20,120),set('deadbug',8,12,120)
      ]},rest(),
      {name:'Upper B',focus:'Upper chest, back, shoulders and arms',items:[
        set('pulldown',8,12,180,3),set('incline-db',8,12,180,3),set('row-cable'),set('lateral-db',12,20,120),
        set('curl-preacher',10,15,120),set('triceps-over',10,15,120)
      ]},
      {name:'Lower B',focus:'Glutes, thighs, calves and core',items:[
        set('goblet',8,12,180,3),set('lying-curl',10,15,150,3),set('split',8,12,180),
        set('calf-machine',12,20,120),set('hip-abd',12,20,120),set('ab-machine',10,15,120)
      ]},rest(),rest()
    ]},
    {id:'starter-ppl',name:'Push / Pull / Legs',days:[
      {name:'Push',focus:'Chest, shoulders and triceps',items:[
        set('chest-machine',8,12,180,3),set('lateral-db',12,20,120),set('incline-db',8,12,180),
        set('pushdown',10,15,120),set('pec-deck',10,15,120),set('triceps-over',10,15,120)
      ]},rest(),
      {name:'Pull',focus:'Back, rear delts, traps and biceps',items:[
        set('pulldown',8,12,180,3),set('reverse-pec',12,15,120),set('row',8,12,180,3),
        set('curl-db',10,15,120),set('shrug',12,20,120),set('hammer-db',10,15,120)
      ]},rest(),
      {name:'Legs & Core',focus:'Quads, hamstrings, glutes, calves and abs',items:[
        set('leg-press',10,15,180,3),set('leg-curl',10,15,150,3),set('leg-ext',10,15,120),
        set('glute-bridge-db',10,15),set('calf-stand',12,20,120),set('ab-machine',10,15,120)
      ]},rest(),rest()
    ]}
  ];
})();

// Occupied-equipment substitutions use stable IDs. Rows list load convention,
// unilateral logging, primary and secondary muscles, setup and preferred swaps.
{
  const add=(equipment,mode,increment,rows)=>{
    for(const [id,name,perSide,primary,secondary,cue,alternatives] of rows){
      LIBRARY.push({id,name,equipment,mode,increment,perSide,timed:false,
        primary:primary.split(','),secondary:secondary.split(',').filter(Boolean),
        cue,alternatives:alternatives.split(' ')});
    }
  };
  add('Smith machine','smith side',5,[
    ['smith-shoulder-side','Smith Shoulder Press',false,'Front delts','Side delts,Triceps',
      'Center a supported upright bench with the bar just in front of your face. Set safety stops and test the path unloaded. Keep wrists stacked and press through a comfortable range. Log plates per side.',
      'shoulder-machine shoulder-db x-barbell-overhead-press'],
    ['smith-shrug-side','Smith Shrug',false,'Traps','Forearms',
      'Set the catches just below hand height. Stand tall with the bar in front of your thighs. Lift your shoulders straight up, pause and lower without rolling them. Log plates per side.',
      'shrug x-cable-shrug x-barbell-shrug'],
    ['smith-calf-side','Smith Calf Raise',false,'Calves','',
      'Set safeties below the bottom of the rep. Rest the bar on your upper back and plant both feet on a level floor. Raise both heels, pause and lower gently. Log plates per side.',
      'calf-stand calf-db x-leg-press-calf-raise'],
    ['smith-split-side','Smith Split Squat',true,'Quadriceps,Glutes','Hamstrings,Core',
      'Set the stops and test a staggered stance with both feet on the floor before loading. Keep your front foot planted as you lower your rear knee. Return through the front leg. Log plates per side and reps per leg.',
      'split x-db-bulgarian-split-squat x-bodyweight-split-squat']
  ]);
  add('Plate-loaded machine','total',10,[
    ['plate-chest-press','Plate-Loaded Chest Press',false,'Chest','Triceps,Front delts',
      'Load both sides evenly. Adjust the seat until handles sit at mid-chest, keep your back on the pad and press without shrugging. Log both sides of plates combined.',
      'chest-machine flat-db bench-bar'],
    ['plate-incline-press','Plate-Loaded Incline Chest Press',false,'Chest','Front delts,Triceps',
      'Set the handles near your upper chest. Keep wrists over elbows and press up and forward, then control the return. Log the combined weight of all plates.',
      'incline-db x-incline-machine-chest-press smith-incline-side'],
    ['plate-high-row','Plate-Loaded High Row',false,'Back','Biceps,Rear delts',
      'Adjust the seat so the chest pad supports you throughout. Draw elbows down and back toward your sides. Extend under control. Log the plates on both arms combined.',
      'pulldown x-chest-supported-machine-row row'],
    ['plate-low-row','Plate-Loaded Low Row',false,'Back','Biceps,Rear delts',
      'Rest your chest on the pad and hold the lower handles. Row toward your waist without lifting off the pad. Log the total plates on both arms.',
      'row row-cable x-chest-supported-db-row'],
    ['plate-shoulder-press','Plate-Loaded Shoulder Press',false,'Front delts','Side delts,Triceps',
      'Set the seat to start the handles around shoulder height. Keep your head and torso supported. Press upward smoothly and lower within a comfortable range. Log all plates combined.',
      'shoulder-machine shoulder-db smith-shoulder-side'],
    ['plate-leg-press','Plate-Loaded Leg Press',false,'Quadriceps,Glutes','Hamstrings',
      'Balance plates on both sides. Check the safety catches before releasing the sled. Lower until just before your pelvis rolls, then press evenly through both feet. Log all plates combined, excluding the sled.',
      'leg-press hack goblet'],
    ['plate-leg-curl','Plate-Loaded Kneeling Leg Curl',true,'Hamstrings','',
      'Align the working knee with the pivot and position the roller above the heel. Hold the supports and curl without lifting your hips. Log plates on the moving lever and reps per leg.',
      'x-standing-leg-curl x-single-leg-seated-curl leg-curl'],
    ['plate-glute-drive','Plate-Loaded Glute Drive',false,'Glutes','Hamstrings,Core',
      'Secure the belt or pad over your hips and plant both feet. Extend the hips with your ribs down, then lower smoothly. Log the combined weight of the added plates.',
      'hip-thrust-db hip-thrust-machine glute-bridge-db']
  ]);
  add('Dumbbell','per hand',5,[
    ['db-neutral-bench','Neutral-Grip DB Bench Press',false,'Chest','Front delts,Triceps',
      'Lie on a flat bench with palms facing each other. Lower the weights beside your chest, keep elbows comfortably tucked and press back up. Log one dumbbell.',
      'flat-db chest-machine x-db-floor-press'],
    ['db-squeeze-press','DB Squeeze Press',false,'Chest','Triceps,Front delts',
      'Lie on a flat bench holding the dumbbells together over your chest. Maintain gentle inward pressure while lowering and pressing with straight wrists. Log one dumbbell.',
      'db-neutral-bench flat-db chest-machine'],
    ['db-incline-hammer','Incline DB Hammer Curl',true,'Biceps,Forearms','',
      'Rest your back on an incline bench with arms hanging comfortably. Keep your palms facing in and curl without letting elbows drift. Record the weight in one hand and reps for each arm.',
      'hammer-db x-rope-cable-hammer-curl x-cross-body-hammer-curl'],
    ['db-rear-row','Chest-Supported DB Rear Delt Row',false,'Rear delts,Back','Traps,Biceps',
      'Lie face down on an incline bench. Draw elbows out and back toward your upper ribs, keeping your chest supported. Lower until arms hang comfortably. Log one dumbbell.',
      'reverse-pec x-chest-supported-rear-delt-fly face-pull'],
    ['db-suitcase-squat','DB Suitcase Squat',false,'Quadriceps,Glutes','Core,Forearms',
      'Hold one dumbbell at each side. Keep feet planted and let your knees track your toes as you sit down between your hips. Stand up smoothly. Log one dumbbell.',
      'goblet hack leg-press']
  ]);
  add('Dumbbell','total',5,[
    ['db-lateral-lunge','DB Lateral Lunge',true,'Quadriceps,Glutes,Adductors','Core',
      'Hold one dumbbell against your chest. Step to one side and sit back on that hip while keeping both feet planted. Push back to center. Log the single weight and reps per leg.',
      'split x-bodyweight-split-squat x-db-sumo-squat'],
    ['db-weighted-crunch','DB Weighted Crunch',false,'Core','',
      'Lie on your back with feet planted. Hold a light dumbbell against your chest with both hands. Curl your ribs toward your pelvis and lower slowly. Log the single weight.',
      'ab-machine crunch-cable crunch'],
    ['db-single-leg-thrust','Single-Leg DB Hip Thrust',true,'Glutes','Hamstrings,Core',
      'Anchor a low bench behind your upper back. First practice unloaded. Hold one padded dumbbell across your hips and lift with one foot planted. Keep hips level. Log one dumbbell and reps per leg.',
      'x-single-leg-glute-bridge hip-thrust-db glute-bridge-bw']
  ]);
  add('Barbell','total',5,[
    ['bar-paused-bench','Paused Barbell Bench Press',false,'Chest','Triceps,Front delts',
      'Use rack safeties or a spotter. Keep feet planted and shoulder blades supported. Lower under control, pause lightly on the chest without relaxing your grip, then press. Include the bar in the load.',
      'bench-bar flat-db smith-flat-side'],
    ['bar-floor-press','Barbell Floor Press',false,'Chest,Triceps','Front delts',
      'Use a rack with correctly positioned safeties and a spotter for the handoff. Lower until your upper arms touch the floor gently, pause and press. Log bar plus plates.',
      'x-db-floor-press bench-bar db-neutral-bench'],
    ['bar-seal-row','Barbell Seal Row',false,'Back','Biceps,Rear delts',
      'Use a purpose-built seal row bench. Lie chest down and grasp the bar below. Pull toward your lower ribs and lower without lifting your torso. Include the bar in the load.',
      'x-chest-supported-db-row x-chest-supported-machine-row row'],
    ['bar-bridge','Barbell Glute Bridge',false,'Glutes','Hamstrings,Core',
      'Set a padded bar across your hips with your back on the floor. Plant your feet and lift your hips until your torso and thighs line up. Avoid arching your lower back. Log bar plus plates.',
      'glute-bridge-db glute-bridge-bw hip-thrust'],
    ['bar-reverse-lunge','Barbell Reverse Lunge',true,'Quadriceps,Glutes','Hamstrings,Core',
      'Practice the step unloaded. Use a clear rack with safeties and rest the bar on the upper back. Step back, lower smoothly and stand through the front foot. Log bar plus plates and reps per leg.',
      'lunge split x-bodyweight-split-squat'],
    ['bar-box-squat','Barbell Box Squat',false,'Quadriceps,Glutes','Core,Back',
      'Place a stable box inside a rack with safety arms. Brace and squat down to a controlled light touch, keeping your feet planted. Stand without rocking or bouncing. Log bar plus plates.',
      'squat-bar goblet leg-press']
  ]);
  add('Cable','stack',5,[
    ['cable-one-chest','Single-Arm Cable Chest Press',true,'Chest','Triceps,Front delts,Core',
      'Set one pulley at chest level. Face away with a staggered stance, keep your torso square and press the handle straight forward. Log the stack and reps per arm.',
      'chest-machine db-neutral-bench flat-db'],
    ['cable-one-fly','Single-Arm Cable Fly',true,'Chest','Front delts,Core',
      'Stand side-on to a chest-height pulley. With a soft elbow, sweep the handle in front of your chest without twisting. Return slowly. Log the stack and reps per arm.',
      'fly-cable pec-deck x-db-chest-fly'],
    ['cable-one-overhead','Single-Arm Overhead Cable Triceps Extension',true,'Triceps','',
      'Use a single handle and face away from the pulley. Keep the upper arm comfortably beside your head. Straighten the elbow without arching, then bend slowly. Log the stack and reps per arm.',
      'triceps-over x-single-arm-overhead-db-extension x-single-arm-triceps-pushdown'],
    ['cable-preacher','Single-Arm Cable Preacher Curl',true,'Biceps','Forearms',
      'Secure a preacher bench facing a low pulley. Support the working upper arm on the pad and curl the handle toward you. Stop short of a forced lockout. Log the stack and reps per arm.',
      'x-db-preacher-curl curl-preacher x-single-arm-cable-curl'],
    ['cable-leg-curl','Standing Cable Leg Curl',true,'Hamstrings','',
      'Clip a secure ankle cuff to a low pulley. Face the stack and hold a stable support. Keep thighs aligned and bend one knee to lift that heel behind you. Log the stack and reps per leg.',
      'x-standing-leg-curl x-single-leg-seated-curl plate-leg-curl'],
    ['cable-hip-add','Cable Hip Adduction',true,'Adductors','',
      'Stand with the cuffed ankle nearest the low pulley and hold a stable support. Draw the leg inward without tilting or rotating your pelvis. Log the stack and reps per leg.',
      'x-hip-adduction-machine db-lateral-lunge x-db-sumo-squat'],
    ['cable-kneel-lift','Half-Kneeling Cable Lift',true,'Core','Front delts',
      'Kneel side-on to a low pulley with the inside knee down. Hold one handle in both hands. Guide it diagonally toward your opposite shoulder while keeping your hips square. Log the stack and reps per side.',
      'woodchop pallof deadbug'],
    ['cable-one-lateral','Single-Arm Cable Lateral Raise',true,'Side delts','Traps',
      'Use a single handle on a low pulley. Stand side-on and lift the outside arm slightly forward of your torso. Keep the elbow soft and lower smoothly. Log the stack and reps per arm.',
      'lateral-db x-machine-lateral-raise x-seated-db-lateral-raise']
  ]);
  add('Bodyweight','bodyweight',0,[
    ['bw-bridge-walkout','Glute Bridge Walkout',false,'Hamstrings,Glutes','Core',
      'Start in a bridge with feet flat. Take short alternating heel steps away and back while keeping hips level. One trip out and back is a rep. Shorten the distance if your pelvis drops.',
      'glute-bridge-bw slider-curl leg-curl'],
    ['bw-long-bridge','Long-Lever Glute Bridge',false,'Hamstrings,Glutes','Core',
      'Lie on your back with knees partly bent and heels farther away than in a standard bridge. Press through both heels and lift your pelvis with ribs down. Lower slowly.',
      'glute-bridge-bw bw-bridge-walkout lying-curl'],
    ['bw-reverse-lunge','Bodyweight Reverse Lunge',true,'Quadriceps,Glutes','Hamstrings,Core',
      'Hold a fixed support if needed. Step backward, bend both knees and keep your front foot planted. Return by pushing through the front foot. Count reps per front leg.',
      'x-bodyweight-split-squat lunge split'],
    ['bw-heel-slide','Supine Heel Slide',true,'Core','',
      'Lie on your back with knees bent and feet flat. Exhale and slide one heel away without letting your lower back arch. Bring it back and switch sides. Log reps per leg.',
      'deadbug x-bird-dog x-heel-tap']
  ]);
  add('Other','bodyweight',0,[
    ['slider-curl','Sliding Hamstring Curl',false,'Hamstrings','Glutes,Core',
      'Place heels on sliders on a flat, clear surface. Lift hips slightly and slide heels away under control, then pull them back. Use a short range at first.',
      'ball-curl leg-curl lying-curl'],
    ['ball-curl','Stability Ball Hamstring Curl',false,'Hamstrings','Glutes,Core',
      'Lie down with heels centered on a stable ball and arms out for balance. Lift your hips, bring the ball toward you by bending the knees and roll it back with control.',
      'slider-curl leg-curl bw-bridge-walkout']
  ]);
}

// Preferred swaps for the five-day plan and Smith stations. Search remains unrestricted.
{
  const swaps={
    'bench-bar':'flat-db smith-flat-side chest-machine plate-chest-press bar-paused-bench',
    'incline-db':'smith-incline-side incline-bar x-incline-machine-chest-press plate-incline-press',
    'lateral-db':'cable-one-lateral x-machine-lateral-raise x-seated-db-lateral-raise',
    'pushdown':'x-rope-triceps-pushdown x-single-arm-triceps-pushdown x-reverse-grip-pushdown',
    'x-low-to-high-cable-fly':'x-incline-db-fly incline-db x-incline-machine-chest-press',
    'triceps-over':'triceps-db cable-one-overhead x-single-arm-overhead-db-extension',
    'pec-deck':'fly-cable x-db-chest-fly cable-one-fly',
    'pulldown':'x-neutral-grip-lat-pulldown x-single-arm-cable-pulldown assisted-pull plate-high-row',
    'dual-cable-rear-fly':'reverse-pec x-chest-supported-rear-delt-fly rear-db-seated x-single-arm-cable-rear-delt-fly',
    'row':'row-cable x-chest-supported-db-row x-chest-supported-machine-row plate-low-row',
    'x-db-preacher-curl':'curl-preacher cable-preacher x-db-concentration-curl',
    'shrug':'x-cable-shrug x-barbell-shrug smith-shrug-side',
    'hammer-db':'x-cross-body-hammer-curl x-rope-cable-hammer-curl db-incline-hammer',
    'leg-press':'plate-leg-press hack goblet x-belt-squat',
    'leg-curl':'lying-curl x-single-leg-seated-curl cable-leg-curl slider-curl',
    'leg-ext':'x-single-leg-extension leg-press hack',
    'x-db-bulgarian-split-squat':'split lunge x-bodyweight-split-squat x-db-step-up',
    'calf-db':'calf-stand x-single-leg-calf-raise smith-calf-side calf-machine',
    'hip-abd':'x-cable-hip-abduction hip-abd-side x-banded-lateral-walk',
    'ab-machine':'crunch-cable db-weighted-crunch crunch reverse-crunch',
    'shoulder-machine':'shoulder-db plate-shoulder-press smith-shoulder-side',
    'smith-flat-side':'bench-bar flat-db chest-machine',
    'smith-incline-side':'incline-db incline-bar x-incline-machine-chest-press',
    'smith-rdl-side':'rdl-db rdl-bar x-cable-pull-through',
    'smith-squat-side':'goblet hack leg-press squat-bar',
    'smith-hipthrust-side':'hip-thrust-db hip-thrust glute-bridge-db'
  };
  for(const e of LIBRARY) if(swaps[e.id]) e.alternatives=swaps[e.id].split(' ');
  LIBRARY.find(e=>e.id==='x-db-bulgarian-split-squat').cue='Place your rear foot on a low, stable bench and plant the front foot far enough forward for balance. Practice unloaded first. Hold a dumbbell in each hand, lower with control and stand through the front foot. Record the weight of one dumbbell and reps per leg.';
  LIBRARY.find(e=>e.id==='x-db-preacher-curl').cue='Set the seat so your upper arm rests fully on the pad. Curl one dumbbell without raising your elbow. Lower slowly and avoid forcing lockout. Log the single dumbbell and reps per arm.';
  LIBRARY.find(e=>e.id==='hammer-db').cue='Start with a dumbbell in each hand and palms facing in. Keep your elbows by your sides and curl without rocking. Lower under control. Log one dumbbell and the reps completed by each arm.';
}
// Prioritize a similar movement when equipment is busy, then fill gaps by muscle.
function exerciseAlternatives(exercise,library=LIBRARY,limit=12){
  const matches=[],seen=new Set([exercise.id]);
  const include=other=>{
    if(other && !seen.has(other.id) && matches.length<limit){
      seen.add(other.id);
      matches.push(other);
    }
  };
  for(const id of (exercise.alternatives||[])) include(library.find(other=>other.id===id));
  for(const other of library){
    if(matches.length>=limit) break;
    if(other.primary.some(m=>exercise.primary.includes(m))) include(other);
  }
  return matches;
}
