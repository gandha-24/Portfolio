export interface SkillToolItem {
  id: string;
  name: string;
  color: string;
  whatItDoes: string;
  howIUseIt: string[];
}

export interface PrototypeHighlight {
  title: string;
  badge: string;
  summary: string;
}

export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  shortExplanation: string;
  whatIBuild: string;
  accent: 'cyan' | 'magenta';
  tools: SkillToolItem[];
  prototypes?: PrototypeHighlight[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-workflows',
    number: '01',
    title: 'AI Tools & Intelligent Workflows',
    shortExplanation:
      'Combining frontier LLMs, local open models, visual generation pipelines and workflow automation to accelerate ideation, coding and media production.',
    whatIBuild:
      'AI-assisted web applications, automated multi-step API/LLM pipelines, consistent character visuals and rapid product prototypes.',
    accent: 'cyan',
    tools: [
      {
        id: 'chatgpt',
        name: 'ChatGPT',
        color: '#10A37F',
        whatItDoes: 'Conversational reasoning, prompt engineering and system planning.',
        howIUseIt: [
          'Brainstorming ideas and developing project concepts.',
          'Writing prompts for AI image and video generation.',
          'Debugging code and improving application architecture.',
          'Planning workflows and solving technical problems.',
        ],
      },
      {
        id: 'gemini',
        name: 'Gemini',
        color: '#60A5FA',
        whatItDoes: 'Multimodal AI reasoning, synthesis and rapid technical exploration.',
        howIUseIt: [
          'AI-assisted development.',
          'Research and technical problem-solving.',
          'Working with multimodal AI capabilities.',
        ],
      },
      {
        id: 'google-flow',
        name: 'Google Flow',
        color: '#38BDF8',
        whatItDoes: 'AI cinematic video generation and visual direction.',
        howIUseIt: [
          'Exploring AI-generated cinematic videos.',
          'Creating visual storytelling and video concepts.',
        ],
      },
      {
        id: 'midjourney',
        name: 'Midjourney',
        color: '#E2E8F0',
        whatItDoes: 'High-craft generative concept art and mood exploration.',
        howIUseIt: [
          'Generating creative visual concepts.',
          'Creating design references and artistic assets.',
        ],
      },
      {
        id: 'comfyui',
        name: 'ComfyUI',
        color: '#A78BFA',
        whatItDoes: 'Node-based local image and video generation pipeline orchestration.',
        howIUseIt: [
          'Building custom AI image-generation workflows.',
          'Working with local image and video generation models.',
          'Creating consistent characters and cinematic visuals.',
        ],
      },
      {
        id: 'ollama',
        name: 'Ollama',
        color: '#F8FAFC',
        whatItDoes: 'Local large language model execution for private, offline workflows.',
        howIUseIt: [
          'Running AI models locally.',
          'Experimenting with local LLMs.',
          'Integrating local models into development workflows.',
        ],
      },
      {
        id: 'n8n',
        name: 'n8n',
        color: '#FB7185',
        whatItDoes: 'Visual workflow automation connecting APIs, webhooks and AI agents.',
        howIUseIt: [
          'Creating workflow automation.',
          'Connecting APIs, AI models and applications.',
          'Automating repetitive tasks and data processing.',
        ],
      },
      {
        id: 'claude',
        name: 'Claude',
        color: '#F59E0B',
        whatItDoes: 'Code-focused reasoning, refactoring and feature architecture.',
        howIUseIt: [
          'AI-assisted coding.',
          'Reviewing code and exploring technical solutions.',
          'Planning and refining application features.',
        ],
      },
    ],
  },
  {
    id: 'web-app-dev',
    number: '02',
    title: 'Web & App Development',
    shortExplanation:
      'End-to-end engineering across modern web frontends, type-safe backend APIs, relational databases and native Android mobile applications.',
    whatIBuild:
      'Responsive websites, full-stack web apps, REST APIs, database-backed platforms and native Kotlin Android apps.',
    accent: 'magenta',
    tools: [
      {
        id: 'vscode',
        name: 'VS Code',
        color: '#38BDF8',
        whatItDoes: 'Extensible development workspace for full-stack and AI-assisted coding.',
        howIUseIt: [
          'My primary environment for developing websites, backend services and working with AI coding tools.',
        ],
      },
      {
        id: 'android-studio',
        name: 'Android Studio',
        color: '#3DDC84',
        whatItDoes: 'Official Android IDE for building, debugging and profiling mobile apps.',
        howIUseIt: [
          'Building Android applications with native functionality, APIs, device integration and user interfaces.',
        ],
      },
      {
        id: 'kotlin',
        name: 'Kotlin',
        color: '#A78BFA',
        whatItDoes: 'Modern, concise language for native Android engineering.',
        howIUseIt: [
          'Building Android applications with native functionality, APIs, device integration and user interfaces.',
        ],
      },
      {
        id: 'nodejs',
        name: 'Node.js',
        color: '#5FA04E',
        whatItDoes: 'JavaScript runtime for scalable backend APIs and services.',
        howIUseIt: [
          'Developing backend services, REST APIs and server-side application logic.',
        ],
      },
      {
        id: 'nextjs',
        name: 'Next.js',
        color: '#F8FAFC',
        whatItDoes: 'Full-stack React framework for fast, SEO-ready web applications.',
        howIUseIt: [
          'Building responsive websites, interactive interfaces and modern web applications.',
        ],
      },
      {
        id: 'react',
        name: 'React',
        color: '#61DAFB',
        whatItDoes: 'Component-driven UI library for interactive web experiences.',
        howIUseIt: [
          'Building responsive websites, interactive interfaces and modern web applications.',
        ],
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        color: '#3178C6',
        whatItDoes: 'Static type system for reliable, scalable JavaScript codebases.',
        howIUseIt: [
          'Writing structured, maintainable and type-safe application code.',
        ],
      },
      {
        id: 'tailwindcss',
        name: 'Tailwind CSS',
        color: '#22D3EE',
        whatItDoes: 'Utility-first styling engine for custom responsive design systems.',
        howIUseIt: [
          'Creating responsive layouts, animations and modern UI designs.',
        ],
      },
      {
        id: 'prisma',
        name: 'Prisma',
        color: '#E2E8F0',
        whatItDoes: 'Type-safe ORM for schema modeling and database queries.',
        howIUseIt: [
          'Managing databases, defining schemas, handling application data and connecting frontend applications to backend systems.',
        ],
      },
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        color: '#60A5FA',
        whatItDoes: 'Production-grade relational database for structured application data.',
        howIUseIt: [
          'Managing databases, defining schemas, handling application data and connecting frontend applications to backend systems.',
        ],
      },
      {
        id: 'github',
        name: 'GitHub',
        color: '#F8FAFC',
        whatItDoes: 'Version control hosting, branching workflows and code collaboration.',
        howIUseIt: [
          'Managing source code, version control and project collaboration.',
        ],
      },
    ],
  },
  {
    id: 'video-content',
    number: '03',
    title: 'Video Editing & Content Creation',
    shortExplanation:
      'Turning raw footage and AI-generated visuals into engaging short-form reels, promotional edits and color-graded cinematic stories.',
    whatIBuild:
      'Short-form social content, AI-assisted promotional videos, motion-paced edits and color-graded visual productions.',
    accent: 'cyan',
    tools: [
      {
        id: 'capcut',
        name: 'CapCut',
        color: '#22D3EE',
        whatItDoes: 'Fast timeline editing, pacing, dynamic captions and visual effects.',
        howIUseIt: [
          'Editing short-form videos.',
          'Creating social media content.',
          'Adding transitions, captions and effects.',
          'Producing AI-assisted promotional videos.',
        ],
      },
      {
        id: 'davinci-resolve',
        name: 'DaVinci Resolve',
        color: '#FB7185',
        whatItDoes: 'Studio-grade editing, color grading and audio post-production.',
        howIUseIt: [
          'Professional video editing.',
          'Color grading and cinematic looks.',
          'Audio refinement.',
          'Creating polished visual content.',
        ],
      },
    ],
  },
  {
    id: 'ai-iot-hardware',
    number: '04',
    title: 'Real-World AI & IoT Integration',
    shortExplanation:
      'Bridging software applications and AI-assisted automation with microcontrollers, sensors and practical physical hardware prototypes.',
    whatIBuild:
      'Connected IoT prototypes, sensor-driven hardware controllers and mobile-to-device integrations for real-world use cases.',
    accent: 'magenta',
    tools: [
      {
        id: 'esp32',
        name: 'ESP32',
        color: '#F43F5E',
        whatItDoes: 'Wi-Fi and Bluetooth microcontroller for connected hardware systems.',
        howIUseIt: [
          'Controlling sensors, actuators and wireless communication between hardware prototypes and mobile apps.',
        ],
      },
      {
        id: 'arduino',
        name: 'Arduino',
        color: '#00979D',
        whatItDoes: 'Embedded microcontroller prototyping platform for electronics.',
        howIUseIt: [
          'Reading environmental sensors, prototyping control loops and testing electronic circuits.',
        ],
      },
      {
        id: 'sensors',
        name: 'Sensors & Electronics',
        color: '#38BDF8',
        whatItDoes: 'Thermal, environmental and power-management hardware modules.',
        howIUseIt: [
          'Integrating temperature sensors, Peltier thermal modules and solar-powered electronic systems.',
        ],
      },
      {
        id: 'iot-hardware',
        name: 'IoT Hardware Integration',
        color: '#FB7185',
        whatItDoes: 'End-to-end device wiring, control logic and telemetry integration.',
        howIUseIt: [
          'Integrating IoT hardware components into reliable, testable physical prototypes.',
        ],
      },
      {
        id: 'mobile-sync',
        name: 'Mobile & Hardware Sync',
        color: '#3DDC84',
        whatItDoes: 'Real-time communication bridge between mobile UI and physical devices.',
        howIUseIt: [
          'Building mobile application and hardware communication to connect software applications with physical devices.',
        ],
      },
      {
        id: 'ai-automation',
        name: 'AI-Assisted Automation',
        color: '#22D3EE',
        whatItDoes: 'Intelligent control workflows connecting sensor data with software logic.',
        howIUseIt: [
          'Combining AI-assisted automation with electronics and practical hardware engineering.',
        ],
      },
    ],
    prototypes: [
      {
        title: 'Smart Water Bottle Prototype',
        badge: 'Prototype Development',
        summary:
          'A smart bottle prototype combining temperature sensors, Peltier-based heating and cooling, ESP32 control and mobile application integration.',
      },
      {
        title: 'Solar-Powered Agarbatti Drying & Packaging',
        badge: 'Project Prototype',
        summary:
          'A practical engineering prototype combining solar power, electronics and automation for agarbatti drying and packaging workflows.',
      },
    ],
  },
];
