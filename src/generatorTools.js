import { QrCode, KeyRound, Fingerprint, Clock, Regex, Hash } from 'lucide-react'

// ---------------------------------------------------------------------------
// GENERATORS (4th section in the sidebar). The first item in this list is the
// one that opens when the "Generators" button is clicked.
// The interface for each one lives in GeneratorBodies.jsx (matched by `id`).
// ---------------------------------------------------------------------------
export const generatorTools = [
  {
    id: 'qrcode',
    group: 'generator',
    path: '/qr-code-generator',
    name: 'QR Code Generator',
    seoTitle: 'Free QR Code Generator | Create Custom QR Codes Online | Wordflow',
    metaDescription: 'Create free static QR codes for URLs, vCard, WiFi, email, SMS and plain text. Customize colors and download high-resolution PNG, SVG, PDF or Word. Never expires, no signup.',
    description: 'Create custom static QR codes for URL, vCard, WiFi, email and SMS — download PNG, SVG, PDF or Word.',
    icon: QrCode,
    tag: 'Generator',
    explanation: 'Create custom QR codes in seconds for free. Choose Website (URL), vCard digital business card, WiFi login, Email, SMS, or plain text. These are static QR codes: the data is stored directly inside the code, so they never expire and have unlimited scans. Everything runs locally in your browser with no account or signup required.',
    howToSteps: [
      'Choose your QR code type: Link / Text, Wi-Fi, vCard contact, Email, or SMS.',
      'Fill in the details. Your QR code preview updates instantly as you type.',
      'Customize the size, foreground/background colors, and error correction level.',
      'Download as high-resolution PNG, vector SVG, printable PDF, or Word (.doc).'
    ],
    examples: [
      'Website & Menus: Link flyers, posters, or menus to any webpage or form.',
      'Digital Business Card (vCard): Let people save your contact details straight to their phone.',
      'Wi-Fi Sharing: Print a scannable card so guests can join your network without typing the password.'
    ],
    faqs: [
      { q: 'Do these static QR codes expire?', a: 'No. Static QR codes store your data directly inside the pattern, so they never expire and work for unlimited scans as long as the destination link stays active.' },
      { q: 'What types of QR codes can I create for free?', a: 'You can create static QR codes for websites (URLs), plain text, Wi-Fi networks, vCard contacts, email (mailto), and SMS messages.' },
      { q: 'Can I print my QR code?', a: 'Yes. Use SVG for sharp print scaling, or click PDF / Print or Word (.doc) to generate a ready-to-print sheet immediately.' },
      { q: 'Why will my QR code not scan?', a: 'Keep high contrast (dark code on a light background), avoid printing too small, and always test with your phone camera before printing in bulk.' },
      { q: 'Is the information I enter sent to a server?', a: 'No. Every QR code is generated locally inside your browser.' }
    ]
  },
  {
    id: 'password',
    group: 'generator',
    path: '/password-generator',
    name: 'Password Generator',
    seoTitle: 'Free Password Generator: Strong & Random Passwords & Passphrases | Wordflow',
    metaDescription: 'Instantly create strong, unique, random passwords (up to 128 characters), memorable passphrases, and PIN codes online. Runs locally in your browser with crack-time estimate.',
    description: 'Create strong, random passwords, memorable passphrases, and PIN codes locally.',
    icon: KeyRound,
    tag: 'Generator',
    explanation: 'Use this free online password generator to instantly create strong, unique, random passwords, memorable passphrases, or numeric PIN codes. Reused and weak passwords cause most account breaches—generating a unique password for every account is your best defense. Every password is generated locally in your browser using the Web Crypto API and is never uploaded or stored.',
    howToSteps: [
      'Choose your type: Random Password, Memorable Passphrase, or PIN Code.',
      'Adjust length (8–128 characters for random passwords, 3–12 words for passphrases, or 4–12 digits for PINs).',
      'Toggle uppercase, lowercase, numbers, symbols, or exclude look-alike characters.',
      'Check the strength and estimated crack time, then copy with one click.'
    ],
    examples: [
      'Random Passwords: Best for accounts you autofill with a password manager.',
      'Memorable Passphrases: Random words connected with dashes—easier to type manually on TVs or new devices.',
      'PIN Codes: Quick random numeric codes for devices and locks.'
    ],
    faqs: [
      { q: 'What makes a password strong?', a: 'Strong passwords are both unique and random. Experts recommend at least 14 to 16 characters mixing uppercase, lowercase, numbers, and symbols—or a multi-word passphrase.' },
      { q: 'Should I use a random password or a passphrase?', a: 'Use random passwords for maximum entropy when storing them in a password manager. Use passphrases when you need to type a login manually.' },
      { q: 'Is it safe to generate a password in my browser?', a: 'Yes. Passwords are created directly on your device using crypto.getRandomValues and never leave your browser.' },
      { q: 'Why exclude look-alike characters?', a: 'Characters like I, l, 1, O, and 0 are easy to misread when typing a password by hand.' }
    ]
  },
  {
    id: 'uuid',
    group: 'generator',
    path: '/uuid-generator',
    name: 'UUID / GUID Generator',
    seoTitle: 'Free GUID / UUID Generator – UUID v4, v7, Bulk Online | Wordflow',
    metaDescription: 'Generate GUIDs and UUIDs online free—one or bulk up to 100. Supports UUID v4 (random) and UUID v7 (time-ordered), uppercase, no-hyphen and brace formats. No signup, instant.',
    description: 'Generate UUID v4 & v7 (GUID) online free—single or bulk up to 100.',
    icon: Fingerprint,
    tag: 'Generator',
    explanation: 'Generate GUIDs and UUIDs directly in your browser with no signup. Choose UUID v4 for fully random identifiers or UUID v7 (RFC 9562) for time-ordered identifiers that sort naturally in databases. Generate a single ID or bulk lists up to 100, customize uppercase, hyphens, and braces, and copy or download in one click.',
    howToSteps: [
      'Select UUID v4 (random) or UUID v7 (time-ordered).',
      'Set the quantity (1 to 100).',
      'Toggle formatting options: uppercase, remove hyphens, or wrap in braces { }.',
      'Click "Generate UUIDs", then copy or download as .txt or .csv.'
    ],
    examples: [
      'Databases: Creating primary keys without central coordination.',
      'Testing & Seeding: Bulk-generating unique IDs for mock records.',
      'APIs & Logging: Creating correlation or request IDs.'
    ],
    faqs: [
      { q: 'What is the difference between UUID v4 and UUID v7?', a: 'UUID v4 is completely random. UUID v7 starts with a Unix millisecond timestamp so newer IDs sort after older ones, improving database index locality.' },
      { q: 'Is a GUID the same as a UUID?', a: 'Yes. GUID (Globally Unique Identifier) is Microsoft\'s name for the same 128-bit UUID standard.' },
      { q: 'Are generated UUIDs uploaded or logged?', a: 'No. Every UUID is generated locally inside your browser using crypto.randomUUID / crypto.getRandomValues.' }
    ]
  },
  {
    id: 'timestamp',
    group: 'generator',
    path: '/unix-timestamp-converter',
    name: 'Unix Timestamp Converter',
    seoTitle: 'Unix Timestamp Converter – Epoch to Date & Time Online | Wordflow',
    metaDescription: 'Convert Unix epoch timestamps (seconds or milliseconds) to human-readable UTC, local, ISO 8601 and relative time instantly. Includes live clock and quick presets.',
    description: 'Convert Unix epoch timestamps to readable dates and back with live clock & presets.',
    icon: Clock,
    tag: 'Generator',
    explanation: 'Convert Unix epoch timestamps (seconds or milliseconds since January 1, 1970 UTC) to readable UTC, local, ISO 8601, and relative times—or convert any date and time back into an epoch timestamp. Features a live ticking current Unix clock and 1-click presets for Today, Yesterday, and Tomorrow.',
    howToSteps: [
      'Check or copy the live ticking current Unix timestamp in seconds or milliseconds.',
      'Paste any 10-digit (seconds) or 13-digit (milliseconds) timestamp to convert to UTC, Local, ISO 8601, and relative time.',
      'Or pick a local date and time on the right to get its exact Unix timestamp.'
    ],
    examples: [
      'API & JWT Debugging: Checking exp and iat token claims.',
      'Log Analysis: Converting millisecond timestamps into readable UTC dates.',
      'Scheduling: Computing start-of-day UTC epochs quickly.'
    ],
    faqs: [
      { q: 'Does this auto-detect seconds vs. milliseconds?', a: 'Yes. 10-digit numbers are treated as seconds and 13-digit numbers as milliseconds.' },
      { q: 'What is the Unix epoch?', a: 'January 1, 1970 at 00:00:00 UTC. Unix time counts the seconds elapsed since that moment.' },
      { q: 'Does it work offline?', a: 'Yes. All conversions run locally in your browser using JavaScript Date APIs.' }
    ]
  },
  {
    id: 'regex',
    group: 'generator',
    path: '/regex-tester',
    name: 'Regex Tester',
    seoTitle: 'Online Regex Tester & Debugger – Live JavaScript Matches | Wordflow',
    metaDescription: 'Build, test, and debug JavaScript regular expressions with live match highlighting, flags (g, i, m, s), match index list, and 1-click presets for Email, URL, IPv4 and Date.',
    description: 'Test and debug JavaScript regular expressions with live highlighting and presets.',
    icon: Regex,
    tag: 'Generator',
    explanation: 'Test and debug JavaScript (ECMAScript) regular expressions in real time. Toggle flags (g, i, m, s), load common 1-click preset patterns (Email, URL, IPv4, Hex Color, Date), and inspect live highlighted matches along with each match\'s exact character index.',
    howToSteps: [
      'Enter your regex pattern (or click a preset chip like Email, URL, or IPv4).',
      'Toggle flags: g (global), i (case-insensitive), m (multiline), or s (dotAll).',
      'Paste your sample text below to see live highlighted matches and match indices.'
    ],
    examples: [
      'Form Validation: Testing email, URL, or date patterns before shipping code.',
      'Log Parsing: Extracting IPv4 addresses or IDs from raw server logs.',
      'Cleanup: Checking patterns before running bulk find-and-replace.'
    ],
    faqs: [
      { q: 'Which regex engine does this use?', a: 'It uses your browser\'s built-in JavaScript (ECMAScript) RegExp engine.' },
      { q: 'What does the s (dotAll) flag do?', a: 'It allows the dot (.) wildcard to match newline characters as well as regular characters.' },
      { q: 'Is my sample text sent anywhere?', a: 'No. All matching runs locally inside your browser tab.' }
    ]
  },
  {
    id: 'hash',
    group: 'generator',
    path: '/hash-generator',
    name: 'Hash Generator',
    seoTitle: 'Hash Generator – SHA-256, SHA-512, SHA-384 & SHA-1 Checksum | Wordflow',
    metaDescription: 'Generate SHA-256, SHA-512, SHA-384 and SHA-1 hashes locally in your browser. Includes uppercase toggle and built-in checksum compare/verify tool. Nothing uploaded.',
    description: 'Compute SHA-256, SHA-512, SHA-384 & SHA-1 hashes and verify checksums locally.',
    icon: Hash,
    tag: 'Generator',
    explanation: 'Compute cryptographic digests (SHA-256, SHA-512, SHA-384, and SHA-1) directly in your browser using the Web Crypto API. Includes an uppercase hex toggle and a built-in checksum verification box so you can paste an expected hash and instantly confirm whether it matches.',
    howToSteps: [
      'Type or paste your text into the input box.',
      'Copy any generated SHA-256, SHA-512, SHA-384, or SHA-1 hash with one click.',
      'Optional: paste an expected hash into "Verify / Compare Hash" to confirm an exact match.'
    ],
    examples: [
      'Checksum Verification: Confirming two payloads produce the exact same SHA-256 digest.',
      'Webhook Debugging: Comparing expected signature hashes during local development.',
      'Integrity Checks: Seeing how even a single character change alters a digest.'
    ],
    faqs: [
      { q: 'Can a SHA-256 or SHA-512 hash be reversed?', a: 'No. Cryptographic hashes are one-way digests—you cannot decrypt or decode the original text from the hash.' },
      { q: 'Which algorithm should I use?', a: 'SHA-256 or SHA-512 are standard for checksums and integrity checks. SHA-1 is provided only for legacy compatibility.' },
      { q: 'Is my text sent to a server?', a: 'No. Hashes are computed locally using crypto.subtle.digest in your browser.' }
    ]
  }
]
