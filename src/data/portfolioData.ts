export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  featuredOrder?: number;
  category: string;
  typeLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  tags: string[];
  statValue: string;
  statLabel: string;
  theme: 'white' | 'dark' | 'stone';
  accentGradient: string;
  githubUrl?: string;
  liveUrl?: string;
  secondaryLiveUrl?: string;
  images?: string[];
  visualType:
    | 'ev-adas'
    | 'minishell'
    | 'crc-explainer'
    | 'inverted-search'
    | 'me-store'
    | 'sos-band'
    | 'steganography'
    | 'apc'
    | 'mp3-tagger'
    | 'address-book'
    | 'ingredient-dispenser'
    | 'smart-parking';
  terminalPreview?: string[];
  specs: ProjectSpec[];
  brief: string;
  approach: string;
  challenges: string[];
  outcome: string;
  architectureFiles?: string[];
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  details: string;
  dockTheme: 'dark' | 'stone' | 'cream' | 'ember' | 'orange';
  badgeText: string;
  featuredBuild: string;
  coreStack: string;
}

export interface ProcessStage {
  index: string;
  phase: string;
  title: string;
  description: string;
  segmentsTotal: number;
  segmentsActive: number;
  theme: 'white' | 'dark' | 'stone' | 'orange';
  evidenceTitle: string;
  evidenceLines: string[];
}

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROFILE = {
  fullName: 'Mahesh Sindam',
  firstName: 'Mahesh',
  heroHeadline: 'MAHESH SINDAM',
  githubHandle: 'Mahi2405',
  roleLabel: 'EMBEDDED SYSTEMS & SOFTWARE ENGINEER',
  location: 'Solapur & Bengaluru, India',
  email: 'maheshsindam24@gmail.com',
  phone: '+91 9420721183',
  github: 'https://github.com/mahiS2405',
  linkedin: 'https://www.linkedin.com/in/maheshsindam24/',
  resumeDocxUrl: '/Mahesh_Sindam_Resume.docx',
  introHighlightPrefix: "Hi, I'm Mahesh Sindam. I engineer ",
  introHighlightAccent: 'deterministic firmware,',
  introHighlightSuffix: ' Linux tools, and connected hardware systems.',
  heroTraits: [
    'EMBEDDED C · ARM CORTEX-M3',
    'LINUX SYSTEM PROGRAMMING',
    'HARDWARE & DIAGNOSTIC TOOLS',
  ],
  statementStart: 'Great hardware deserves firmware as reliable as ',
  statementMuted: 'the silicon it runs on.',
  aboutHeadingStart: "I'm Mahesh Sindam. ",
  aboutHeadingMuted: 'I care about the timing, memory, and edge cases nobody sees until hardware fails.',
  aboutParagraph:
    'I am a B.Tech graduate in Electronics and Telecommunication Engineering (DBATU), training in Advanced Embedded Systems at Emertxe Information Technologies in Bengaluru. Across STM32 firmware, POSIX Linux utilities in C, ESP32 IoT devices, and PySide6 engineering tools, I focus on predictable timing, clean memory handling, and verifiable builds.',
  languages: ['English', 'Telugu', 'Marathi', 'Hindi'],
  interests: ['Electronics projects', 'PCB wiring', 'Travelling', 'Designing illustrations'],
};

export const TECH_STACK_CHIPS = [
  { name: 'Embedded C / C11', count: 'C99 & POSIX', icon: 'cpu' },
  { name: 'STM32 Cortex-M3', count: 'HAL & ECU', icon: 'chip' },
  { name: 'Linux System Calls', count: 'IPC & Signals', icon: 'terminal' },
  { name: 'Python & PySide6', count: 'Qt 6 & Serial', icon: 'code' },
  { name: 'ESP32 & Raspberry Pi', count: 'IoT & PCB', icon: 'wifi' },
  { name: 'Data Structures', count: 'Hash & DLL', icon: 'layers' },
  { name: 'Supabase & Web', count: 'Live App', icon: 'globe' },
] as const;

export const VALUE_COLUMNS = [
  {
    title: 'What I build',
    body: 'Deterministic embedded firmware on ARM Cortex-M3, ESP32, and Arduino, alongside POSIX Linux C utilities and Python/Qt diagnostic interfaces.',
  },
  {
    title: 'How I engineer',
    body: 'Timer-aware scheduling, explicit finite state machines, clean dynamic memory management, and modular codebases backed by repeatable unit and CLI tests.',
  },
  {
    title: 'Where it runs',
    body: 'From 100 Hz microcontroller control loops and binary file parsers to Raspberry Pi hardware prototypes and live browser-based tools.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ev-adas-system',
    index: '01',
    featuredOrder: 1,
    category: 'Embedded & Automotive ECU',
    typeLabel: 'Internship Capstone · STM32',
    title: 'EV ADAS System',
    subtitle: 'Electric Vehicle Control Unit & Ultrasonic ADAS Warning System',
    summary:
      'Multi-rate embedded ECU and ADAS safety system built on STM32F103C8T6 and PICSimLab. Combines a 100 Hz EV powertrain loop, a 10 Hz triple-ultrasonic warning engine, a 5-state Vehicle FSM, UART CLI diagnostics, and a 10 fps Python telemetry cluster.',
    tags: ['Embedded C (C99)', 'STM32F103C8T6', 'PICSimLab', '3× HC-SR04', 'Python Telemetry'],
    statValue: '100 Hz',
    statLabel: 'ECU loop + 10 Hz ultrasonic ADAS engine',
    theme: 'white',
    accentGradient: 'linear-gradient(135deg, #14897f 0%, #0d5f59 100%)',
    visualType: 'ev-adas',
    specs: [
      { label: 'MCU Target', value: 'STM32F103C8T6 (ARM Cortex-M3 / Blue Pill)' },
      { label: 'Toolchain', value: 'STM32CubeIDE, STM32CubeMX, arm-none-eabi-gcc, PICSimLab' },
      { label: 'Peripherals', value: 'HAL_GPIO, HAL_ADC, TIM2 (1 µs), USART1 (115200 bps), IWDG' },
      { label: 'Telemetry UI', value: 'Python 3 (pyserial, matplotlib, numpy) at 10 fps' },
    ],
    brief:
      'Built during the Embedded Systems Internship at Emertxe Information Technologies (July 2026) to model an automotive Electronic Control Unit (ECU) and Advanced Driver Assistance System (ADAS) under deterministic multi-rate timing.',
    approach:
      'Separated control into a 100 Hz powertrain loop (torque modes, regenerative braking, Euler velocity, SOC energy integration, range, and thermal cooling) and a 10 Hz ADAS engine reading Front, Left, and Right HC-SR04 sensors for Forward Collision Warning, Time-To-Collision, Blind-Spot Detection, and Parking Assist.',
    challenges: [
      'Configured single-channel ADC polling (HAL_ADC_ConfigChannel) for analog pedal and temperature inputs to maintain compatibility with PICSimLab.',
      'Implemented rollover-safe TIM2 (1 µs) echo pulse measurement with a 30 ms safety timeout and 50 ms sequential sensor polling to prevent ultrasonic cross-talk.',
      'Added 300 ms hysteresis (3 consecutive clear samples) to eliminate alarm flicker and a 128-byte circular ring buffer for non-blocking UART shell commands.',
    ],
    outcome:
      'Delivered a 5-state Vehicle FSM (PARKED, READY, DRIVING, REGEN, FAULT) with a bit-field fault register, 4-level alarm escalation, UART CLI diagnostics, and a live 10 fps Matplotlib instrument cluster.',
  },
  {
    id: 'minishell',
    index: '02',
    featuredOrder: 2,
    category: 'Linux System Programming',
    typeLabel: 'POSIX Shell · C11',
    title: 'MiniShell',
    subtitle: 'UNIX-Style Command Interpreter with Pipelines & Job Control',
    summary:
      'Interactive UNIX-style command interpreter in C11 built directly on POSIX system calls. Supports built-in and external commands, multi-stage pipelines, background job control (jobs, fg, bg), custom PS1 prompts, and signal forwarding.',
    tags: ['C (C11)', 'POSIX Syscalls', 'IPC Pipes', 'Signal Handling'],
    statValue: 'POSIX C11',
    statLabel: 'Multi-stage pipelines & job control',
    theme: 'dark',
    accentGradient: 'linear-gradient(135deg, #1b1b1d 0%, #0e0e0e 100%)',
    githubUrl: 'https://github.com/mahiS2405/minishell',
    visualType: 'minishell',
    terminalPreview: [
      'minishell$ PS1=mahi@posix>',
      'mahi@posix> cat external_command.txt | grep sys | wc -l',
      'mahi@posix> sleep 10 &',
      'mahi@posix> jobs    # [1]+ Running   sleep 10 &',
      'mahi@posix> fg %1   # Resume job in foreground',
    ],
    specs: [
      { label: 'Language & Build', value: 'C11 compiled with GCC and GNU Make' },
      { label: 'Process & IPC', value: 'fork(), execvp(), waitpid(), pipe(), dup2()' },
      { label: 'Signals & Jobs', value: 'SIGINT, SIGTSTP, SIGCHLD with linked-list job tracking' },
      { label: 'Tests in Repo', value: 'tests/test_minishell.c and tests/test_cli.sh' },
    ],
    brief:
      'Implements a POSIX command-line interpreter loop in C to demonstrate process creation, inter-process communication, terminal job tracking, and asynchronous signal handling without external shell libraries.',
    approach:
      'Classifies input into shell built-ins (cd, echo, clear, exit, current_directory), external commands listed in external_command.txt, and job-control commands (jobs, fg, bg), chaining pipelines with pipe() and dup2() while tracking active/stopped jobs in a singly linked list.',
    challenges: [
      'Managing multi-stage command pipelines and descriptor duplication via dup2() without leaking open file descriptors.',
      'Handling foreground/background process transitions and asynchronous SIGINT, SIGTSTP, and SIGCHLD signals cleanly in the parent shell.',
    ],
    outcome:
      'Supports special shell variables ($$, $SHELL, $?), dynamic PS1 prompt customization, pipeline chaining, and automated unit + CLI test scripts.',
    architectureFiles: ['shell.c', 'shell.h', 'commands.c', 'input.c', 'external_command.txt', 'Makefile', 'tests/test_minishell.c'],
  },
  {
    id: 'crc-explainer',
    index: '03',
    featuredOrder: 3,
    category: 'Desktop Engineering Tool',
    typeLabel: 'Python & PySide6 (Qt 6)',
    title: 'CRC Explainer',
    subtitle: 'Bit-by-Bit CRC Shift-Register & Packet Integrity Analyzer',
    summary:
      'Interactive Python and PySide6 desktop application visualizing CRC-8, CRC-16, CRC-32, and CRC-32/MPEG-2 shift-register execution bit by bit. Includes speed-controlled stepping and a Sender/Receiver single-bit error injection workflow.',
    tags: ['Python 3.10+', 'PySide6 (Qt 6)', 'QPainter', 'CRC-8/16/32'],
    statValue: '4 Presets',
    statLabel: 'CRC-8, CRC-16, CRC-32 & MPEG-2 bit trace',
    theme: 'white',
    accentGradient: 'linear-gradient(135deg, #161b22 0%, #0d1117 100%)',
    githubUrl: 'https://github.com/mahiS2405/crc-explainer',
    images: [
      '/projects/crc-explainer/step_process.png',
      '/projects/crc-explainer/step_result.png',
      '/projects/crc-explainer/verify_result.png',
    ],
    visualType: 'crc-explainer',
    specs: [
      { label: 'Language & GUI', value: 'Python 3.10+ with PySide6 (Qt 6 >= 6.6.0)' },
      { label: 'Custom Widgets', value: 'QPainter BitRow bit boxes, QThread StepThread, Terminal trace' },
      { label: 'CRC Presets', value: 'CRC-8 (0x07), CRC-16 (0x8005), CRC-32 (0x04C11DB7), MPEG-2' },
      { label: 'Tests in Repo', value: 'tests/test_crc.py (unittest)' },
    ],
    brief:
      'Built for engineering students and firmware developers to inspect how Cyclic Redundancy Check shift registers process every bit and detect packet corruption rather than treating checksums as a black box.',
    approach:
      'Organized into three interactive tabs: StepTab with a custom QPainter BitRow widget, 6 Auto Run speed presets on a worker QThread, and an 8-cycle shift/XOR execution log; VerifyTab for Sender CRC generation and single-bit error injection; and ConceptTab for reference theory.',
    challenges: [
      'Synchronizing step-by-step bit-register updates from a worker QThread without stalling the Qt UI event loop.',
      'Aligning MSB-first shift-register trace output with standard CRC presets and automated widget verification.',
    ],
    outcome:
      'Desktop engineering analyzer verified with unit tests in tests/test_crc.py and real application captures included in the repository.',
    architectureFiles: ['crc_explainer.py', 'requirements.txt', 'tests/test_crc.py', 'assets/step_process.png'],
  },
  {
    id: 'inverted-search',
    index: '04',
    featuredOrder: 4,
    category: 'Data Structures & Indexing',
    typeLabel: 'Hash Engine · C11',
    title: 'Inverted Search',
    subtitle: '27-Bucket Hash-Table Full-Text Indexing Engine in C',
    summary:
      'Console-based inverted search engine in C11 that validates input .txt documents and indexes words into a 27-bucket chained hash table. Tracks per-file occurrence counts and supports saving or merging persistent backup files.',
    tags: ['C (C11)', 'Hash Table', 'Linked Lists', 'File Persistence'],
    statValue: '27 Buckets',
    statLabel: 'Chained hash index with backup merge',
    theme: 'stone',
    accentGradient: 'linear-gradient(135deg, #e7e2d8 0%, #dad3c6 100%)',
    githubUrl: 'https://github.com/mahiS2405/inverted-search',
    visualType: 'inverted-search',
    specs: [
      { label: 'Index Structure', value: 'hash_t[27] -> main_n (word) -> sub_n (file + count)' },
      { label: 'File Validation', value: 'Doubly linked list (dlist) checking extension and duplicates' },
      { label: 'Persistence', value: 'Save & Update DATABASE from serialized backup .txt files' },
      { label: 'Tests in Repo', value: 'tests/test_inverted_search.c and tests/test_cli.sh' },
    ],
    brief:
      'Implements the core inverted index data structure used in text search engines to map keywords back to source documents and per-document word counts.',
    approach:
      'Validates CLI-supplied .txt files into a doubly linked list, inserts tokenized words into a 27-bucket chained hash table (buckets 0–25 for A–Z, bucket 26 for digits/symbols), and tracks restored backup files to prevent duplicate counting during updates.',
    challenges: [
      'Structuring two-level linked lists (main word nodes and sub-file nodes) inside hash buckets for collision handling and frequency tracking.',
      'Synchronizing database updates from saved backup files without double-counting already-indexed documents.',
    ],
    outcome:
      'Clean modular C codebase supporting index creation, display, keyword lookup, backup serialization, and full dynamic memory cleanup.',
    architectureFiles: ['main.c', 'file.c', 'hash.c', 'database.c', 'basic.c', 'structs.h', 'Makefile'],
  },
  {
    id: 'me-store-manager',
    index: '05',
    featuredOrder: 5,
    category: 'Full-Stack Web Product',
    typeLabel: 'Live Web App · Supabase & Netlify',
    title: 'ME Store Manager',
    subtitle: 'GST Invoicing, Inventory, Stock Ledger & Client-Side UPI QR PDFs',
    summary:
      'Billing and inventory management web application built (with AI assistance) for an electronics store. Generates customizable A4 GST invoices and quotations with scannable UPI QR codes, Google Drive document backup, and a live browser-local demo.',
    tags: ['HTML / CSS / JS', 'Supabase', 'Netlify', 'jsPDF & PDF.js', 'Google Drive API'],
    statValue: 'Live App',
    statLabel: 'A4 GST PDFs, UPI QR & browser sandbox',
    theme: 'white',
    accentGradient: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
    githubUrl: 'https://github.com/mahiS2405/me-store-manager-demo',
    liveUrl: 'https://mahiS2405.github.io/me-store-manager-demo/',
    secondaryLiveUrl: 'https://mohanelectro.netlify.app',
    images: [
      '/projects/me-store-manager/landing.png',
      '/projects/me-store-manager/dashboard.png',
      '/projects/me-store-manager/invoice.png',
    ],
    visualType: 'me-store',
    specs: [
      { label: 'Production Stack', value: 'HTML, CSS, JavaScript, Supabase, Netlify, Google Drive API' },
      { label: 'Demo Architecture', value: 'Gzipped chunks (a0.bin..a6.bin) + localStorage mock backend' },
      { label: 'PDF & QR Engine', value: 'jsPDF, PDF.js, qrcode.js' },
      { label: 'Live Endpoints', value: 'GitHub Pages Demo + Netlify Deployment' },
    ],
    brief:
      'Built for an electronics store to manage clients, products, stock ledgers, quotations, and GST invoices with client-side PDF export.',
    approach:
      'Combines a Supabase + Netlify deployment (featuring single-device login locking and Google Drive PDF upload) with an open browser-local demo backed by localStorage and sample store data.',
    challenges: [
      'Integrating automatic Google Drive PDF uploads alongside Supabase authentication and single-device session locking.',
      'Rendering customizable A4 GST invoices with embedded UPI QR codes directly in the browser.',
    ],
    outcome:
      'Deployed live at mohanelectro.netlify.app with a public interactive demo hosted on GitHub Pages.',
    architectureFiles: ['index.html', 'app.html', 'lib/supabase.js', 'lib/jspdf.umd.min.js', 'lib/qrcode.min.js'],
  },
  {
    id: 'sos-band',
    index: '06',
    featuredOrder: 6,
    category: 'Embedded IoT Hardware',
    typeLabel: 'Wearable IoT · ESP32',
    title: 'SOS Safety Band',
    subtitle: 'Wearable GPS & Wi-Fi Emergency SMS Alert System on ESP32',
    summary:
      'Compact wearable safety device designed around ESP32 to transmit distress SMS alerts with live GPS coordinates to designated contacts over Wi-Fi. Integrates calibrated GPS coordinate parsing with the Twilio messaging API.',
    tags: ['ESP32', 'Embedded C', 'GPS Module', 'Twilio API'],
    statValue: 'ESP32 + GPS',
    statLabel: 'Wearable distress SMS alert prototype',
    theme: 'white',
    accentGradient: 'linear-gradient(135deg, #9a3412 0%, #431407 100%)',
    visualType: 'sos-band',
    specs: [
      { label: 'Microcontroller', value: 'ESP32 (Wi-Fi + UART)' },
      { label: 'Positioning', value: 'Calibrated GPS coordinate parsing' },
      { label: 'Messaging API', value: 'Twilio SMS API over Wi-Fi' },
      { label: 'Form Factor', value: 'Compact wearable hardware prototype' },
    ],
    brief:
      'Academic hardware project built to send immediate distress SMS notifications containing live GPS coordinates from a wearable form factor.',
    approach:
      'Interfaced a GPS module with an ESP32 in Embedded C, calibrated location readings for coordinate accuracy, and dispatched alert payloads over Wi-Fi using HTTP requests to the Twilio API.',
    challenges: [
      'Calibrating GPS module data parsing for reliable coordinate accuracy inside a compact wearable form factor.',
      'Integrating reliable Wi-Fi HTTP requests to the Twilio API upon emergency trigger.',
    ],
    outcome:
      'Demonstrated wearable emergency alert transmission carrying live GPS coordinates to designated contacts.',
  },
  {
    id: 'lsb-bmp-steganography',
    index: '07',
    featuredOrder: 7,
    category: 'Bitwise Binary Systems',
    typeLabel: 'Embedded C · Binary I/O',
    title: 'LSB Steganography',
    subtitle: '24-Bit BMP Pixel Bit-Packing for Secret File Recovery',
    summary:
      'Console-based Least Significant Bit steganography utility in C11 that embeds .txt, .c, and .sh files inside uncompressed 24-bit BMP images. Preserves the 54-byte BMP header intact and uses a #* magic marker for clean extraction.',
    tags: ['Embedded C', 'Bitwise Ops', '24-bit BMP', 'Binary I/O'],
    statValue: '24-Bit BMP',
    statLabel: 'Lossless LSB embed & extract in C',
    theme: 'white',
    accentGradient: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
    githubUrl: 'https://github.com/mahiS2405/lsb-bmp-steganography',
    visualType: 'steganography',
    specs: [
      { label: 'Image Format', value: 'Uncompressed 24-bit BMP (54-byte header preserved)' },
      { label: 'Secret Payloads', value: '.txt, .c, and .sh files' },
      { label: 'I/O Pipeline', value: '4 KB streaming buffer + #* magic marker validation' },
      { label: 'Tests in Repo', value: 'tests/test_steganography.c and tests/test_cli.sh' },
    ],
    brief:
      'Explores low-level binary header parsing and bitwise masking by hiding text and source files inside cover BMP images with at most a 1/255 channel intensity change.',
    approach:
      'Reads image dimensions from the BMP header to verify pixel capacity before encoding, embeds the #* marker, extension, file size, and payload bits via bitwise shifts across pixel bytes, and restores the original extension on decode.',
    challenges: [
      'Understanding BMP header structure and pixel alignment so image viewers render stego outputs cleanly.',
      'Implementing exact bit-level packing and extraction across byte boundaries using bitwise masks and shifts.',
    ],
    outcome:
      'Accurate bit-level hiding and recovery of .txt, .c, and .sh files verified by unit and CLI test scripts in the repository.',
    architectureFiles: ['main.c', 'encode.c', 'decode.c', 'common.h', 'types.h', 'Makefile'],
  },
  {
    id: 'arbitrary-precision-calculator',
    index: '08',
    category: 'Algorithms & Memory',
    typeLabel: 'C11 · Doubly Linked List',
    title: 'Arbitrary Precision Calculator',
    subtitle: 'Unlimited-Length Signed Integer Arithmetic via Doubly Linked Lists',
    summary:
      'Console-based C11 calculator performing signed addition, subtraction, multiplication, and division beyond 64-bit integer limits by storing each decimal digit in a doubly linked list.',
    tags: ['C (C11)', 'Doubly Linked List', 'Algorithms', 'Dynamic Memory'],
    statValue: 'DLL Math',
    statLabel: 'Signed +, −, ×, / beyond 64-bit limits',
    theme: 'white',
    accentGradient: 'linear-gradient(135deg, #27272a 0%, #18181b 100%)',
    githubUrl: 'https://github.com/mahiS2405/arbitrary-precision-calculator',
    visualType: 'apc',
    terminalPreview: [
      '$ ./apc 12345678901234567890 + 98765432109876543210',
      'Addition Result: 111111111011111111100',
      '$ ./apc -100 x 25',
      'Multiplication Result: -2500',
    ],
    specs: [
      { label: 'Data Structure', value: 'Doubly linked list (dlist) storing 1 decimal digit per node' },
      { label: 'Operations', value: 'Addition (+), Subtraction (-), Multiplication (x), Division (/)' },
      { label: 'Tests in Repo', value: 'tests/test_apc.c and tests/test_cli.sh' },
    ],
    brief:
      'Overcomes standard 64-bit C integer overflow by representing signed integers as dynamically allocated digit chains.',
    approach:
      'Implements digit-by-digit carry propagation, borrow resolution, schoolbook shifted multiplication, and long division with clean node deallocation.',
    challenges: [
      'Implementing arbitrary-length carry propagation, borrow handling, and sign resolution across doubly linked list nodes.',
      'Ensuring clean dynamic memory allocation and deallocation across intermediate multiplication and division steps.',
    ],
    outcome:
      'Supports arbitrary-length signed integer arithmetic with division-by-zero protection and zero-normalization.',
    architectureFiles: ['main.c', 'core_func.c', 'basic_func.c', 'basic_func.h', 'Makefile'],
  },
  {
    id: 'mp3-tag-reader-editor',
    index: '09',
    category: 'Binary File Parsing',
    typeLabel: 'C11 · ID3v2.3 Binary I/O',
    title: 'MP3 Tag Reader & Editor',
    subtitle: 'In-Place ID3v2.3 Binary Metadata Viewer & Editor in C',
    summary:
      'Reads and edits ID3v2.3 Title, Artist, Album, Year, Genre, and Composer frames directly inside binary .mp3 files using byte-offset tracking without disturbing audio data.',
    tags: ['C (C11)', 'ID3v2.3', 'Binary File I/O', 'Bitwise Ops'],
    statValue: '6 Frames',
    statLabel: 'In-place ID3v2.3 metadata edits',
    theme: 'stone',
    accentGradient: 'linear-gradient(135deg, #44403c 0%, #1c1917 100%)',
    githubUrl: 'https://github.com/mahiS2405/mp3-tag-reader-editor',
    visualType: 'mp3-tagger',
    terminalPreview: [
      '$ ./mp3_tagger -v test_song.mp3',
      'TIT2 (Title)  | TPE1 (Artist) | TALB (Album)',
      'TYER (Year)   | TCON (Genre)  | TCOM (Composer)',
    ],
    specs: [
      { label: 'Standard', value: 'ID3v2.3 header & 4-byte big-endian frame sizes' },
      { label: 'Supported Frames', value: 'TIT2, TPE1, TALB, TYER, TCON, TCOM' },
      { label: 'Tests in Repo', value: 'tests/test_mp3_tagger.c and tests/test_cli.sh' },
    ],
    brief:
      'Parses raw binary MP3 headers and modifies supported metadata frames in place without corrupting audio frames.',
    approach:
      'Verifies the ID3 magic header, decodes big-endian frame sizes via bitwise shifts, skips unrelated frames, and updates target fields at recorded byte offsets.',
    challenges: [
      'Decoding big-endian / sync-safe integer frame sizes in ID3v2.3 headers using bitwise shifts and masks.',
      'Performing safe in-place metadata updates without corrupting underlying MP3 audio frames.',
    ],
    outcome:
      'Clean CLI viewer (-v) and in-place metadata editor (-e) validated against test_song.mp3.',
    architectureFiles: ['main.c', 'view.c', 'view.h', 'edit.c', 'edit.h', 'Makefile'],
  },
  {
    id: 'address-book-management-system',
    index: '10',
    category: 'CLI Systems & Storage',
    typeLabel: 'C11 · CSV Persistence',
    title: 'Address Book System',
    subtitle: 'Validated Console Contact Engine with CSV Persistence',
    summary:
      'Menu-driven console contact manager in C11 featuring strict field validation, duplicate mobile/email prevention, substring search, and persistent storage.csv serialization.',
    tags: ['C (C11)', 'CSV Persistence', 'Input Validation', 'CLI'],
    statValue: 'CSV Store',
    statLabel: 'Validated CRUD with duplicate checks',
    theme: 'white',
    accentGradient: 'linear-gradient(135deg, #292524 0%, #0c0a09 100%)',
    githubUrl: 'https://github.com/mahiS2405/address-book-management-system',
    visualType: 'address-book',
    terminalPreview: [
      '1.Add  2.Search  3.Edit  4.Delete  5.Display  6.Save',
      'Validation: Alpha Name | 10-digit Phone | lowercase .com Email',
      'Storage: storage.csv flat-file persistence',
    ],
    specs: [
      { label: 'Storage', value: 'Flat-file CSV (storage.csv) with #<count> header' },
      { label: 'Validation', value: 'Name, 10-digit mobile, and email checks via validate.c' },
      { label: 'Tests in Repo', value: 'tests/test_addressbook.c and tests/test_cli.sh' },
    ],
    brief:
      'Provides structured terminal contact storage and querying without an external database engine.',
    approach:
      'Modularizes CLI flow (main.c), contact CRUD operations (contact.c), and input/uniqueness validation (validate.c) with automatic CSV reload on startup.',
    challenges: [
      'Implementing strict input validation and duplicate checks for phone numbers and email addresses using string manipulation.',
      'Maintaining consistent CSV file serialization and parsing across edit and delete operations.',
    ],
    outcome:
      'Modular C11 contact manager with unit and CLI test coverage in the repository.',
    architectureFiles: ['main.c', 'contact.c', 'contact.h', 'validate.c', 'validate.h', 'storage.csv'],
  },
  {
    id: 'ingredient-dispenser',
    index: '11',
    category: 'Mechatronics & PCB',
    typeLabel: 'Raspberry Pi · Python & PCB',
    title: 'Automatic Ingredient Dispenser',
    subtitle: 'Weight-Controlled Hardware Dispenser on Raspberry Pi & Prototype PCB',
    summary:
      'Hardware-software system that dispenses ingredients by target weight using a weight sensor, stepper-motor driven conveyor, container rotation, Python/Tkinter control logic, and a hand-wired prototype PCB.',
    tags: ['Raspberry Pi', 'Python & Tkinter', 'Stepper Motors', 'PCB Prototyping'],
    statValue: 'RPi + PCB',
    statLabel: 'Weight-feedback stepper actuation',
    theme: 'stone',
    accentGradient: 'linear-gradient(135deg, #78350f 0%, #451a03 100%)',
    visualType: 'ingredient-dispenser',
    specs: [
      { label: 'Compute', value: 'Raspberry Pi running Python & Tkinter control UI' },
      { label: 'Hardware', value: 'UART motor drivers, stepper conveyor, weight sensor, hand-wired PCB' },
    ],
    brief:
      'Academic hardware-software project automating ingredient dispensing by weight (automatic salad maker).',
    approach:
      'Synchronized weight sensor readings with stepper-motor conveyor and container rotation logic in Python on Raspberry Pi, hand-wired on a prototype PCB.',
    challenges: [
      'Synchronizing weight sensor feedback with stepper motor actuation.',
      'Hand-wiring reliable hardware connections across motors, drivers, and sensors on a prototype PCB.',
    ],
    outcome:
      'Demonstrated closed-loop weight-controlled dispensing combining PCB wiring, mechanical actuation, and Python GUI control.',
  },
  {
    id: 'smart-parking',
    index: '12',
    category: 'Microcontroller Sensors',
    typeLabel: 'Arduino UNO · C++',
    title: 'Smart Parking Management',
    subtitle: 'Real-Time Slot Occupancy Detection with Arduino UNO & Sensors',
    summary:
      'Hardware-based parking slot monitoring system built on Arduino UNO in C++ that interfaces detection sensors to track parking slot availability in real time.',
    tags: ['C++', 'Arduino UNO', 'Sensors'],
    statValue: 'Arduino UNO',
    statLabel: 'Real-time sensor slot tracking',
    theme: 'white',
    accentGradient: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
    visualType: 'smart-parking',
    specs: [
      { label: 'Controller', value: 'Arduino UNO programmed in C++' },
      { label: 'Sensing', value: 'Real-time slot occupancy detection sensors' },
    ],
    brief:
      'Monitors parking bay availability in real time using sensors interfaced with an Arduino UNO.',
    approach:
      'Continuously polls real-time detection sensors to update and report parking slot occupancy.',
    challenges: [
      'Interfacing multiple real-time detection sensors with Arduino UNO for accurate slot occupancy tracking.',
    ],
    outcome:
      'Delivered responsive real-time slot occupancy tracking on Arduino hardware.',
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featuredOrder !== undefined).sort(
  (a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)
);

/* Capabilities use strictly the reference's cream, warm stone, black, and orange surfaces */
export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'embedded-firmware',
    index: '01',
    title: 'Embedded Firmware',
    summary: 'Deterministic bare-metal & HAL firmware for ARM Cortex-M3, ESP32, and Arduino.',
    details:
      'Embedded C (C99) and C++ firmware structured around multi-rate loops, hardware timers, ADC polling, circular UART buffers, and explicit finite state machines.',
    dockTheme: 'dark',
    badgeText: 'STM32 · ESP32 · C99',
    featuredBuild: 'EV ADAS Control Unit (STM32F103C8T6)',
    coreStack: 'STM32CubeIDE / HAL · PICSimLab · TIM2 · USART1 · IWDG',
  },
  {
    id: 'linux-systems',
    index: '02',
    title: 'Linux & Systems C',
    summary: 'POSIX process control, IPC pipelines, binary file parsers, and modular C11 utilities.',
    details:
      'System calls (fork, execve, waitpid, dup2), pipes, signal handling (SIGINT, SIGTSTP, SIGCHLD), binary ID3v2.3 & 24-bit BMP parsing, and interactive CLI architectures.',
    dockTheme: 'stone',
    badgeText: 'POSIX C11 · IPC',
    featuredBuild: 'MiniShell, LSB Steganography & MP3 Tag Editor',
    coreStack: 'GCC · GNU Make · POSIX Syscalls · File Descriptors',
  },
  {
    id: 'algorithms-dsa',
    index: '03',
    title: 'Data Structures',
    summary: 'Hash tables, single and doubly linked lists, bitwise masks, and persistent stores.',
    details:
      'Applied C data structures including a 27-bucket chained hash table for inverted text search, doubly linked lists for arbitrary-precision math, and validated CSV serialization.',
    dockTheme: 'cream',
    badgeText: 'DSA IN C',
    featuredBuild: 'Inverted Search & Arbitrary Precision Calculator',
    coreStack: 'Hash Tables · Doubly Linked Lists · Bitwise Operations',
  },
  {
    id: 'iot-hardware',
    index: '04',
    title: 'IoT & PCB Prototyping',
    summary: 'Sensor interfacing, motor drivers, UART telemetry, and hand-wired hardware builds.',
    details:
      'Hands-on hardware bring-up combining HC-SR04 ultrasonics, GPS modules, weight sensors, stepper drivers, prototype PCB wiring, and Wi-Fi REST messaging.',
    dockTheme: 'ember',
    badgeText: 'HARDWARE · PCB',
    featuredBuild: 'SOS Safety Band & Automatic Ingredient Dispenser',
    coreStack: 'ESP32 · Raspberry Pi · Proteus · Hand-Wired PCB',
  },
  {
    id: 'python-web-tools',
    index: '05',
    title: 'Diagnostic GUIs & Web',
    summary: 'PySide6/Tkinter desktop visualizers, serial telemetry dashboards, and web apps.',
    details:
      'Companion tools that make low-level systems observable: live pyserial Matplotlib instrument clusters, PySide6 CRC shift-register analyzers, and client-side PDF web apps.',
    dockTheme: 'orange',
    badgeText: 'QT 6 · SERIAL · WEB',
    featuredBuild: 'CRC Explainer & ME Store Manager',
    coreStack: 'PySide6 · Tkinter · Matplotlib · Supabase · Netlify',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: '01',
    phase: 'Stage 01 · Scoping',
    title: 'Pinout & Specs',
    description:
      'Map microcontroller peripherals, timing budgets, and data structures up front before writing code.',
    segmentsTotal: 12,
    segmentsActive: 3,
    theme: 'white',
    evidenceTitle: 'ECU & Peripheral Budget',
    evidenceLines: [
      'Target: STM32F103C8T6 (ARM Cortex-M3)',
      '100 Hz powertrain + 10 Hz ADAS polling',
      '115200 bps USART1 + 128-byte ring buffer',
    ],
  },
  {
    index: '02',
    phase: 'Stage 02 · Implementation',
    title: 'Firmware & C',
    description:
      'Write modular C99/C11 with explicit state machines, bitwise masks, and leak-free dynamic allocation.',
    segmentsTotal: 12,
    segmentsActive: 6,
    theme: 'dark',
    evidenceTitle: 'Core System Modules',
    evidenceLines: [
      '5-state Vehicle FSM & rollover-safe TIM2',
      'POSIX fork(), execvp(), pipe() & dup2()',
      '27-bucket hash & doubly linked digit nodes',
    ],
  },
  {
    index: '03',
    phase: 'Stage 03 · Bring-Up',
    title: 'Sim & Hardware',
    description:
      'Validate signals across PICSimLab, Proteus, serial consoles, and physical ESP32/RPi prototype boards.',
    segmentsTotal: 12,
    segmentsActive: 9,
    theme: 'stone',
    evidenceTitle: 'Lab & Simulator Validation',
    evidenceLines: [
      'PICSimLab single-channel ADC polling',
      'Tera Term & VSPE live serial telemetry',
      'Hand-wired PCB & GPS/Twilio bench checks',
    ],
  },
  {
    index: '04',
    phase: 'Stage 04 · Verification',
    title: 'Test & Ship',
    description:
      'Verify behavior with C assert suites, CLI integration scripts, and clean technical READMEs.',
    segmentsTotal: 12,
    segmentsActive: 12,
    theme: 'orange',
    evidenceTitle: 'Repository Verification',
    evidenceLines: [
      'Makefile targets + C assert unit tests',
      'POSIX test_cli.sh & Python unittest suites',
      'Documented architecture on GitHub',
    ],
  },
];

export const RESUME_TIMELINE: TimelineEntry[] = [
  {
    period: 'Jul 2026',
    role: 'Embedded Systems Intern',
    organization: 'Emertxe Information Technologies, Bengaluru',
    detail:
      'Completed Embedded Systems Internship with the capstone EV ADAS System on STM32F103C8T6 using STM32CubeIDE/HAL, PICSimLab, 3× HC-SR04 sensors, UART CLI shell, and Python Matplotlib cluster.',
  },
  {
    period: 'Apr 2026 – Present',
    role: 'Trainee — Advanced Embedded Systems Course',
    organization: 'Emertxe Information Technologies (Skill India / NSDC · ESSCI QP ELE/Q1501)',
    detail:
      'Government-certified program in Embedded C, C++, Data Structures, Linux System Programming, microcontrollers, and Qt — building MiniShell, Inverted Search, APC, MP3 Tag Reader, LSB Steganography, and Address Book.',
  },
  {
    period: '2023 – 2026',
    role: 'B.Tech in Electronics & Telecommunication Engineering',
    organization: 'N. K. Orchid College of Engineering and Technology, DBATU',
    detail: 'CGPA 6.6 (64%). Built ESP32 SOS Band, Raspberry Pi Ingredient Dispenser, Arduino Smart Parking, and Firmware CRC Recovery.',
  },
  {
    period: '2020 – 2023',
    role: 'Diploma in Computer Technology',
    organization: 'S. E. S. Polytechnic, MSBTE',
    detail: '82.20%. Showcased technical project at MSBTE State-Level Technical Project Competition (Kolhapur, 2023).',
  },
  {
    period: '2020',
    role: 'Secondary School Certificate (Class X)',
    organization: 'Kuchan High School, SSC',
    detail: '78.40%.',
  },
];

export const CERTIFICATIONS_AND_AWARDS = [
  {
    title: 'Internship on Embedded Systems — Emertxe Information Technologies',
    meta: 'July 2026 · EV Dashboard & ADAS Warning System',
  },
  {
    title: 'Introduction to Internet of Things — NPTEL, IIT Kharagpur',
    meta: 'Nov 2024 · 81% · Elite + Silver Certificate',
  },
  {
    title: 'Recognition Award — Tackling the Toughest Questions',
    meta: 'Emertxe (2026) · Student Spot Award',
  },
  {
    title: 'MSBTE State-Level Technical Project Competition',
    meta: 'Kolhapur (2023) · Sanjay Ghodawat Institute',
  },
  {
    title: 'Workshop on Industrial Robotics and Automation',
    meta: 'PMS Robotics · April 2024',
  },
];

export const RESUME_TOOL_PILLS = [
  'Embedded C (C99 / C11)',
  'C++',
  'Python 3',
  'STM32CubeIDE / HAL',
  'PICSimLab',
  'ESP32 & Arduino UNO',
  'Raspberry Pi',
  'Linux System Calls',
  'GCC / arm-none-eabi-gcc',
  'PySide6 (Qt 6) & Tkinter',
  'Proteus & MPLAB IDE',
  'Supabase & Netlify',
];

export const FAQS: FaqItem[] = [
  {
    question: 'What kind of engineering work does Mahesh Sindam focus on?',
    answer:
      'Embedded C firmware on STM32 (ARM Cortex-M3) and ESP32, Linux system programming in C (processes, pipes, signals, binary file I/O), core data structures, and Python/Qt diagnostic utilities.',
  },
  {
    question: 'How are the GitHub projects structured and tested?',
    answer:
      'Each public repository at github.com/mahiS2405 includes modular C or Python source files, build scripts (Makefile or requirements.txt), documentation, and unit or CLI test scripts.',
  },
  {
    question: 'What was the Embedded Systems internship capstone?',
    answer:
      'The EV ADAS System built at Emertxe (July 2026) on STM32F103C8T6 and PICSimLab — combining a 100 Hz EV dynamics loop, a 10 Hz 3-sensor HC-SR04 ADAS engine, a 5-state FSM, UART CLI, and a 10 fps Python telemetry cluster.',
  },
  {
    question: 'Do the projects cover both hardware and software?',
    answer:
      'Yes. Hardware builds include an ESP32 + GPS + Twilio SOS band, a hand-wired Raspberry Pi weight-controlled dispenser, and Arduino parking sensors alongside desktop Qt and web applications.',
  },
  {
    question: 'What education and certifications are completed?',
    answer:
      'B.Tech in Electronics & Telecommunication Engineering (DBATU, 2023–2026), Diploma in Computer Technology (MSBTE, 82.20%), Emertxe Advanced Embedded Systems (ESSCI QP ELE/Q1501), and NPTEL IoT Elite + Silver (81%).',
  },
  {
    question: 'Where can I view or download the resume?',
    answer:
      'Use the Resume section on this page to download the .docx resume or open the printable browser view, or reach out directly at maheshsindam24@gmail.com.',
  },
];
