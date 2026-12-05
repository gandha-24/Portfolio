export interface StoryboardScene {
  step: string;
  title: string;
  caption: string;
}

export interface SpecEntry {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  accent: 'cyan' | 'amber' | 'emerald' | 'sky' | 'magenta';
  shortDescription: string;
  status: string;
  statusType: 'prototype' | 'concept' | 'exploration' | 'showcase';
  technologies: string[];
  contributions: string[];
  storyboardScenes: StoryboardScene[];
  detail: {
    overview: string;
    problem: string;
    approach: string;
    architecture: string[];
    specsLabel?: string;
    specs?: SpecEntry[];
    developmentProcess: string[];
  };
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'smart-temperature-bottle',
    number: '01',
    title: 'SMART TEMPERATURE-CONTROLLED BOTTLE',
    category: 'IoT | Embedded Systems | Android Development',
    accent: 'cyan',
    shortDescription:
      'Active beverage bottle prototype that heats or cools water on demand rather than relying on passive insulation. Uses dual thermal sensors, an H-bridge Peltier stage and ESP32 control logic synced to a mobile interface.',
    status:
      'Prototype hardware built; heating verified, cooling dissipation under refinement.',
    statusType: 'prototype',
    technologies: [
      'ESP32',
      'TEC1-12715 Peltier',
      'DS18B20 Sensor',
      'AHT20 Sensor',
      'IBT-2 Motor Driver',
      'LiFePO4 Battery',
      'Blynk IoT',
      'Kotlin / Android',
    ],
    contributions: [
      'Designed closed-loop thermal control pairing waterproof liquid (DS18B20) and ambient (AHT20) sensors.',
      'Integrated TEC1-12715 Peltier switching via IBT-2 driver powered by a 12V series LiFePO4 pack.',
      'Connected ESP32 telemetry to Blynk IoT and a Kotlin Android interface for heating cycle tests.',
    ],
    storyboardScenes: [
      {
        step: '01',
        title: '3D Studio Bottle',
        caption: 'Insulated chassis rotating in studio lighting.',
      },
      {
        step: '02',
        title: 'Internal Cutaway',
        caption: 'Revealing TEC1-12715 Peltier module, heatsink fan & 12V LiFePO4 pack.',
      },
      {
        step: '03',
        title: 'Thermal Sensors',
        caption: 'DS18B20 water probe and AHT20 ambient sensor readouts.',
      },
      {
        step: '04',
        title: 'ESP32 Wireless Link',
        caption: 'ESP32 controller syncing telemetry with smartphone companion.',
      },
      {
        step: '05',
        title: 'Mobile Controls',
        caption: 'Separate heating (tested) and cooling (in refinement) UI.',
      },
      {
        step: '06',
        title: 'Studio Assembly',
        caption: 'Complete prototype assembly with cyan and magenta lighting.',
      },
    ],
    detail: {
      overview:
        'An embedded IoT beverage prototype engineered to regulate water temperature on demand via thermoelectric Peltier modules, closed-loop sensor feedback and smartphone controls.',
      problem:
        'Conventional insulated flasks only slow passive heat loss; they cannot actively warm or cool water to a target temperature when away from kitchen appliances.',
      approach:
        'Paired a high-current TEC1-12715 thermoelectric module driven by an IBT-2 H-bridge with dual thermal sensors (DS18B20 waterproof probe for liquid temperature, AHT20 for ambient conditions), controlled by an ESP32 and powered by a 12V LiFePO4 battery pack.',
      architecture: [
        'Power Stage: 4 × 32700 6000mAh LiFePO4 cells wired in series (~12.8V nominal) feeding the 12V Peltier power bus.',
        'Actuation Stage: IBT-2 dual high-current motor driver switching polarity/PWM to the TEC1-12715 Peltier module with active heatsink cooling.',
        'Sensing Stage: DS18B20 1-Wire liquid temperature probe + AHT20 I2C ambient temperature/humidity sensor.',
        'Control & App Layer: ESP32 running temperature-threshold control logic connected to Blynk IoT and a Kotlin Android interface.',
      ],
      specsLabel: 'Hardware Configuration (Prototype)',
      specs: [
        { label: 'Battery Pack', value: '4 × 32700 LiFePO4', note: '6000mAh cells in series' },
        { label: 'Power Rail', value: '12V System', note: 'Dedicated Peltier bus' },
        { label: 'Thermal Core', value: 'TEC1-12715', note: 'Driven via IBT-2 module' },
        { label: 'Sensors', value: 'DS18B20 + AHT20', note: 'Water + ambient monitoring' },
      ],
      developmentProcess: [
        'Conceptualized bottle mechanical layout and battery integration.',
        'Wired ESP32, DS18B20, AHT20 and IBT-2 driver on bench testbed.',
        'Implemented Blynk virtual pins and explored native Kotlin Android controls.',
        'Tested heating cycle successfully; identified thermal dissipation improvements needed for cooling efficiency and control refinement.',
      ],
    },
  },
  {
    id: 'agronova-solar-dryer',
    number: '02',
    title: 'AGRONOVA+ SOLAR DRYING & PACKAGING',
    category: 'Renewable Energy | IoT | Automation',
    accent: 'amber',
    shortDescription:
      'Portable solar-thermal dryer and packaging concept engineered to prevent weather damage during open-air incense stick drying. Routes collector-warmed airflow through a monitored chamber into a compact packaging unit.',
    status:
      'Engineering concept & thermal sizing calculations completed.',
    statusType: 'concept',
    technologies: [
      'ESP32',
      'MCP9808 Sensor',
      'Solar Air Heater',
      'Heating Tube',
      'DC Fan',
      'Thermal Sizing',
    ],
    contributions: [
      'Sized a 2.5 m² solar air collector (~2.0 kW est. input at 800 W/m²) for an 8 kg batch workflow.',
      'Designed DC circulation and supplemental heating targeting a 40–50°C drying enclosure.',
      'Specified ESP32 + MCP9808 sensor monitoring alongside theoretical moisture-removal estimates.',
    ],
    storyboardScenes: [
      {
        step: '01',
        title: 'Solar Collection',
        caption: '800 W/m² irradiance assumption on a 2.5 m² solar collector (~2.0 kW input).',
      },
      {
        step: '02',
        title: 'Solar Air Heater',
        caption: 'Airflows through collector channels targeting 50–70°C outlet air.',
      },
      {
        step: '03',
        title: 'Drying Chamber Flow',
        caption: 'DC fan channels heated air evenly into the drying enclosure.',
      },
      {
        step: '04',
        title: 'Agarbatti Trays',
        caption: '8 kg batch arrangement targeting ~1.91 kg water removal over 4–6 hours.',
      },
      {
        step: '05',
        title: 'ESP32 + MCP9808',
        caption: 'Real-time chamber temperature tracking around 40–50°C target.',
      },
      {
        step: '06',
        title: 'Technical Cutaway',
        caption: 'Complete collector, heater tube, airflow duct and sensor loop.',
      },
      {
        step: '07',
        title: 'Portable Packaging',
        caption: 'Compact modular transition from drying trays to packaging stage.',
      },
    ],
    detail: {
      overview:
        'AgroNova+ addresses weather-dependent, inconsistent open-sun drying of agarbatti (incense sticks) by combining a portable solar air collector, forced DC airflow, supplemental heating control and precision temperature sensing.',
      problem:
        'Traditional open-air drying exposes batches to dust, humidity spikes and unpredictable weather, slowing production cycles and degrading stick quality.',
      approach:
        'Sized a 2.5 m² solar air collector paired with a DC circulation fan, supplemental heating tube and ESP32 + MCP9808 monitoring to maintain controlled chamber temperatures without relying solely on grid power.',
      architecture: [
        'Solar Thermal Stage: 2.5 m² solar air heater pre-warming ambient intake air toward a 50–70°C outlet target.',
        'Airflow & Auxiliary Heat: DC fan + controlled heating tube maintaining uniform convection across stacked trays.',
        'Monitoring Loop: ESP32 reading high-accuracy MCP9808 temperature sensor inside the 40–50°C target chamber.',
        'Workflow Output: Portable tray structure designed to transition smoothly into batch packaging.',
      ],
      specsLabel: 'Design Calculations & Target Parameters (Theoretical Estimates, Not Lab-Verified)',
      specs: [
        { label: 'Collector Area', value: '2.5 m²', note: 'Design sizing' },
        { label: 'Irradiance Assumption', value: '800 W/m²', note: 'Estimated 2.0 kW solar input' },
        { label: 'Chamber Target', value: '40–50°C', note: '50–70°C expected air outlet' },
        { label: 'Batch & Moisture', value: '8 kg / ~1.91 kg', note: 'Est. 4–6 hrs drying per batch' },
      ],
      developmentProcess: [
        'Performed thermal energy balance and moisture removal estimates for an 8 kg agarbatti batch.',
        'Modeled airflow path from solar collector through DC fan into multi-rack chamber.',
        'Defined ESP32 + MCP9808 monitoring architecture for temperature stability.',
        'Designed portable form-factor connecting drying completion directly to packaging.',
      ],
    },
  },
  {
    id: 'agricultural-drone-concept',
    number: '03',
    title: 'AGRICULTURAL DRONE CONCEPT',
    category: 'Robotics | Embedded Systems | Agriculture Technology',
    accent: 'emerald',
    shortDescription:
      'Quadcopter hardware prototype exploring aerial monitoring in low-connectivity rural farmland. Pairs onboard power regulation with sub-GHz wireless telemetry and acoustic deterrence research.',
    status:
      'Early prototype & communication concept (no autonomous flight claims).',
    statusType: 'concept',
    technologies: [
      'Drone Architecture',
      'LoRa SX1278',
      'Ultrasonic Deterrence',
      'Embedded Telemetry',
    ],
    contributions: [
      'Built the custom quadcopter hardware frame with onboard buck regulation and charging circuitry.',
      'Evaluated LoRa SX1278 packet links for low-power ground-to-air telemetry.',
      'Studied ultrasonic transducer frequencies for directional wildlife deterrence over crops.',
    ],
    storyboardScenes: [
      {
        step: '01',
        title: 'Agricultural Field',
        caption: 'Topographic agricultural plot environment setup.',
      },
      {
        step: '02',
        title: 'Aerial Entry',
        caption: 'Quadcopter concept positioning over open farmland.',
      },
      {
        step: '03',
        title: '3D Structural View',
        caption: 'Slow rotation inspecting frame arms, rotor mounts and payload bay.',
      },
      {
        step: '04',
        title: 'LoRa SX1278 Link',
        caption: 'Long-range wireless telemetry between drone node and ground station.',
      },
      {
        step: '05',
        title: 'Deterrence Study',
        caption: 'Conceptual agricultural monitoring & ultrasonic deterrence architecture.',
      },
    ],
    detail: {
      overview:
        'A conceptual robotics and embedded-systems study investigating how lightweight quadcopter platforms, low-power LoRa SX1278 telemetry and ultrasonic deterrence modules could assist small-to-medium agricultural fields.',
      problem:
        'Rural farms often lack reliable cellular coverage for field-wide telemetry and experience crop damage from intruding wildlife.',
      approach:
        'Focused on the system concept and communication feasibility: evaluating LoRa SX1278 sub-GHz links for low-bandwidth ground-to-air telemetry alongside non-harmful ultrasonic acoustic deterrence concepts.',
      architecture: [
        'Airframe Concept: Balanced 4-rotor quadcopter layout with central electronics bay and under-mounted module bay.',
        'Telemetry Exploration: LoRa SX1278 transceiver link concept for long-range, low-power packet communication with a ground station.',
        'Related Field Study: Ultrasonic transducer experiment exploring directional acoustic animal deterrence.',
      ],
      developmentProcess: [
        'Researched agricultural robotics constraints, payload weight budgets and field coverage needs.',
        'Investigated LoRa SX1278 range and packet framing for ground-station communication.',
        'Explored ultrasonic deterrence frequencies as a complementary farm-protection concept.',
        'Documented system concept cleanly without overstating unbuilt flight or spraying subsystems.',
      ],
    },
  },
  {
    id: 'local-llm-experimentation',
    number: '04',
    title: 'LOCAL LLM WORKFLOWS',
    category: 'Artificial Intelligence | Local Models',
    accent: 'sky',
    shortDescription:
      'Private inference workflow built on Ollama to run open-weight language and vision models offline without API limits. Serves coding, reasoning and multimodal analysis prompts from localhost into developer scripts.',
    status:
      'Active local workstation workflow across coding and vision tasks.',
    statusType: 'exploration',
    technologies: [
      'Ollama',
      'Qwen 2.5 VL',
      'DeepSeek Coder',
      'Llama 3.1',
      'Mistral',
      'Qwen 2.5 Coder',
      'Python',
    ],
    contributions: [
      'Configured Ollama runtime to switch cleanly between specialist coding, general and vision models.',
      'Connected Python automation scripts to local HTTP inference endpoints with zero cloud API reliance.',
      'Evaluated prompt throughput and output quality across DeepSeek Coder, Qwen 2.5 VL and Llama 3.1.',
    ],
    storyboardScenes: [
      {
        step: '01',
        title: 'AI Workstation',
        caption: 'Dark local compute environment initializing Ollama runtime.',
      },
      {
        step: '02',
        title: 'Local Model Server',
        caption: 'Ollama daemon serving inference endpoints on localhost.',
      },
      {
        step: '03',
        title: 'Model Selection',
        caption: 'Selecting one model per task: Qwen 2.5 VL, DeepSeek Coder, Llama 3.1, Mistral or Qwen 2.5 Coder.',
      },
      {
        step: '04',
        title: 'Prompt Pipeline',
        caption: 'Request routed from Python / UI directly to the active local model.',
      },
      {
        step: '05',
        title: 'Local Inference',
        caption: 'Token generation processed locally without external cloud dependency.',
      },
      {
        step: '06',
        title: 'Code Workflow',
        caption: 'Structured code assistance and automation output in terminal.',
      },
    ],
    detail: {
      overview:
        'An ongoing local AI infrastructure initiative focused on running open-weight LLMs and vision-language models locally with Ollama, reducing reliance on external cloud APIs for experimentation and coding assistance.',
      problem:
        'Cloud-only AI workflows introduce API rate limits, recurring token costs and privacy trade-offs when prototyping with local codebases and automation scripts.',
      approach:
        'Configured Ollama as a local inference layer and benchmarked individual models one at a time based on task fit, using coding specialists like DeepSeek Coder and Qwen 2.5 Coder, generalists like Llama 3.1 and Mistral, and multimodal inspection with Qwen 2.5 VL.',
      architecture: [
        'Local Runtime: Ollama daemon managing model weights, context windows and local HTTP inference endpoints.',
        'Model Pool (Switched Per Task): Qwen 2.5 VL (multimodal), DeepSeek Coder & Qwen 2.5 Coder (code generation), Llama 3.1 & Mistral (general reasoning).',
        'Integration Layer: Python client scripts and automation triggers consuming structured local completions.',
      ],
      developmentProcess: [
        'Set up Ollama environment and pulled quantized open-weight models.',
        'Evaluated prompt responsiveness and code quality across DeepSeek Coder, Qwen 2.5 Coder, Llama 3.1 and Mistral.',
        'Tested image understanding tasks using Qwen 2.5 VL.',
        'Connected Python automation helpers to local endpoints for repeatable developer workflows.',
      ],
    },
  },
  {
    id: 'immersive-3d-websites',
    number: '05',
    title: 'IMMERSIVE 3D WEBSITES',
    category: 'Creative Development | 3D Web | Interactive Experiences',
    accent: 'magenta',
    shortDescription:
      'Interactive WebGL showcase combining Blender vehicle geometry with studio lighting and scroll-linked camera presets. Explores 360-degree browser inspection instead of static product galleries.',
    status:
      'Frontend WebGL & interactive camera studies.',
    statusType: 'showcase',
    technologies: [
      'React',
      'Three.js / R3F',
      'Blender',
      'GLB / GLTF',
      'GSAP',
      'JavaScript',
    ],
    contributions: [
      'Integrated optimized GLB/GLTF meshes into Three.js studio lighting rigs with preloader sequences.',
      'Implemented GSAP ScrollTrigger camera transitions across front, side, rear and wheel angles.',
      'Built responsive React + orbit controls for smooth interactive inspection.',
    ],
    storyboardScenes: [
      {
        step: '01',
        title: 'Dark Studio',
        caption: 'Minimal atmospheric darkness before vehicle reveal.',
      },
      {
        step: '02',
        title: 'Silhouette Reveal',
        caption: 'Lighting ignites across the aerodynamic coupe silhouette.',
      },
      {
        step: '03',
        title: '360° Turntable',
        caption: 'Smooth camera orbit sweeping around the vehicle body.',
      },
      {
        step: '04',
        title: 'Angle Transitions',
        caption: 'Scroll-linked shifts between Front, Side Profile and Rear.',
      },
      {
        step: '05',
        title: 'Detail Close-Up',
        caption: 'Rim-lit wheel alloy, aero lines and studio reflections.',
      },
      {
        step: '06',
        title: 'Web Showroom UI',
        caption: 'Interactive 3D automotive web interface ready for exploration.',
      },
    ],
    detail: {
      overview:
        'A series of creative frontend experiments exploring how luxury automotive storytelling, inspired by BMW-style 3D configurators, can be brought smoothly into the browser using React, Three.js, Blender GLTF assets and GSAP.',
      problem:
        'Standard static product pages fail to convey the sculptural depth, lighting reflections and spatial presence of physical industrial design.',
      approach:
        'Prepared lightweight GLB/GLTF geometry in Blender and paired it with Three.js studio lighting, custom loading transitions and GSAP scroll-scrubbed camera presets so visitors control the viewing angle naturally.',
      architecture: [
        '3D Asset Pipeline: Blender modeling/optimization exported to GLB/GLTF for fast web delivery.',
        'WebGL Stage: Three.js / React Three Fiber studio lighting rig with orbit and angle-preset interpolation.',
        'Motion Choreography: GSAP ScrollTrigger camera scrubbing paired with smooth loading-to-showroom transitions.',
      ],
      developmentProcess: [
        'Designed dark studio lighting setups and camera rail presets (Front 3/4, Side, Rear, Close-Up).',
        'Experimented with scroll-driven camera interpolation and interactive 360° drag inspection.',
        'Refined cinematic preloader sequences and HUD overlays in React + Tailwind CSS.',
      ],
    },
  },
];
