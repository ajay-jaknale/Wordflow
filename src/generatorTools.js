import { QrCode, KeyRound, Fingerprint, Clock, Regex, Hash } from 'lucide-react'

// ---------------------------------------------------------------------------
// GENERATORS (4th section in the sidebar). The first item in this list is the
// one that opens when the "Generators" button is clicked.
// The interface for each one lives in GeneratorBodies.jsx (matched by `id`).
// To add another generator later: add an entry here, add its component in
// GeneratorBodies.jsx, and add its path to the sitemap list in vite.config.js.
// ---------------------------------------------------------------------------
export const generatorTools = [
  {
    id: 'qrcode',
    group: 'generator',
    path: '/qr-code-generator',
    name: 'QR Code Generator',
    seoTitle: 'QR Code Generator – Free, No Signup, Private | Wordflow',
    metaDescription: 'Create QR codes for links, text, Wi-Fi and email. Choose size, colors and error correction, then download PNG or SVG. Free, private, no signup.',
    description: 'Create QR codes for links, text, Wi-Fi and email.',
    icon: QrCode,
    tag: 'Generator',
    explanation: 'The QR Code Generator turns a link, a piece of text, a Wi-Fi login or an email into a QR code you can download as a PNG or SVG. These are static QR codes: the information is stored inside the code itself, so they never expire and do not depend on any service. Everything is created in your browser, so what you type is not uploaded or stored.',
    howToSteps: [
      'Choose what the QR code should contain: a link or text, a Wi-Fi network, or an email.',
      'Type or paste the details. The QR code updates as you type.',
      'Adjust the size, colors and error correction if you need to.',
      'Click "Download PNG" for images or "Download SVG" for print and design work.'
    ],
    examples: [
      'Wi-Fi Sharing: Printing a code guests can scan to join your network without typing the password.',
      'Menus and Flyers: Linking printed material to a web page or a form.',
      'Business Cards: Adding a code that opens your portfolio or contact page.'
    ],
    faqs: [
      { q: 'Do these QR codes expire?', a: 'No. They are static codes, so the data is stored in the code itself. They keep working as long as the link or information inside them stays valid.' },
      { q: 'Why will my QR code not scan?', a: 'Common causes are low contrast between the code and the background, a code printed too small, or a light code on a dark background. Use dark modules on a light background and make sure the code has a quiet margin around it.' },
      { q: 'What is error correction?', a: 'It lets a code still scan if part of it is dirty or covered. Higher levels survive more damage but make the pattern denser. Medium is a good default.' },
      { q: 'Should I download PNG or SVG?', a: 'Use PNG for screens and documents. Use SVG for printing or design software, because it stays sharp at any size.' },
      { q: 'Is the information I enter sent to a server?', a: 'No. The code is generated in your browser and nothing you type is uploaded.' }
    ]
  },
  {
    id: 'password',
    group: 'generator',
    path: '/password-generator',
    name: 'Password Generator',
    seoTitle: 'Password Generator – Strong, Random & Private | Wordflow',
    metaDescription: 'Generate strong random passwords in your browser. Choose length and character types. Nothing is sent or stored. Free, no signup.',
    description: 'Generate strong random passwords in your browser.',
    icon: KeyRound,
    tag: 'Generator',
    explanation: 'The Password Generator creates random passwords using your browser\'s built-in secure random number generator. Choose the length and which kinds of characters to include, and generate as many as you need. The passwords are created on your device and are never sent or stored anywhere. Longer passwords with more character types are harder to guess, and the strength meter shows an estimate.',
    howToSteps: [
      'Choose a length. Longer passwords are stronger.',
      'Tick the character types to include: lowercase, uppercase, numbers and symbols.',
      'Optionally exclude look-alike characters such as I, l, 1, O and 0.',
      'Click "Generate new" and copy the password into your password manager.'
    ],
    examples: [
      'New Accounts: Creating a unique password for every site instead of reusing one.',
      'Wi-Fi and Devices: Making a long random key for a router or shared device.',
      'Team Setup: Generating a batch of temporary passwords for new users.'
    ],
    faqs: [
      { q: 'Is it safe to generate a password online?', a: 'This tool creates passwords in your browser using the browser\'s secure random generator, and nothing is sent to a server. For extra care, generate the password, copy it straight into a password manager and close the page.' },
      { q: 'How long should my password be?', a: 'For important accounts, 16 characters or more with a mix of character types is a good choice. Length matters more than complexity.' },
      { q: 'What does the strength meter show?', a: 'It estimates the entropy in bits from the length and the number of possible characters. It describes how hard the password would be to guess, assuming it is truly random.' },
      { q: 'Why exclude look-alike characters?', a: 'Characters such as I, l, 1, O and 0 are easy to confuse when you read or type a password by hand. Excluding them makes manual entry easier.' }
    ]
  },
  {
    id: 'uuid',
    group: 'generator',
    path: '/uuid-generator',
    name: 'UUID Generator',
    seoTitle: 'UUID Generator – v4 & v7, Bulk, Free Online | Wordflow',
    metaDescription: 'Generate UUIDs (v4 and v7) in bulk and copy or download them. Uppercase, no-hyphen and brace options. Free, private, runs in your browser.',
    description: 'Generate UUIDs (v4 and v7) in bulk.',
    icon: Fingerprint,
    tag: 'Generator',
    explanation: 'The UUID Generator creates universally unique identifiers in your browser. Choose version 4 for fully random IDs or version 7 for IDs that start with a timestamp and sort by creation time. Generate up to 100 at once, then copy them or download them as a file. Formatting options cover uppercase, removing hyphens and wrapping in braces.',
    howToSteps: [
      'Choose a UUID version: v4 (random) or v7 (time-ordered).',
      'Enter how many UUIDs you need.',
      'Pick formatting options such as uppercase or no hyphens.',
      'Click "Generate" and copy or download the list.'
    ],
    examples: [
      'Databases: Creating primary keys that can be generated without coordination.',
      'Testing: Filling test data with unique IDs.',
      'APIs: Generating request or correlation IDs for logging.'
    ],
    faqs: [
      { q: 'What is the difference between UUID v4 and v7?', a: 'Version 4 is entirely random. Version 7 begins with a millisecond timestamp, so UUIDs created later sort after earlier ones, which can help database indexing.' },
      { q: 'Are UUIDs really unique?', a: 'Randomly generated UUIDs are so unlikely to collide that they are treated as unique in practice.' },
      { q: 'Is a GUID the same as a UUID?', a: 'Yes. GUID is the term Microsoft uses for the same kind of identifier.' },
      { q: 'Are my UUIDs created on a server?', a: 'No. They are generated in your browser and are not uploaded or stored.' }
    ]
  },
  {
    id: 'timestamp',
    group: 'generator',
    path: '/unix-timestamp-converter',
    name: 'Unix Timestamp Converter',
    seoTitle: 'Unix Timestamp Converter – Epoch to Date & Time | Wordflow',
    metaDescription: 'Convert Unix epoch timestamps (seconds or milliseconds) to human-readable UTC and local dates instantly. Free, private, runs in your browser.',
    description: 'Convert Unix epoch timestamps to human-readable dates and back.',
    icon: Clock,
    tag: 'Generator',
    explanation: 'The Unix Timestamp Converter turns Unix epoch numbers (seconds or milliseconds since January 1, 1970 UTC) into readable UTC and local dates, and converts any date/time back into a Unix timestamp. Built for developers debugging logs, APIs, and databases—everything runs locally in your browser.',
    howToSteps: [
      'View the live ticking current Unix timestamp in seconds and milliseconds.',
      'Paste any Unix timestamp into the converter to see its UTC, local, and ISO 8601 date.',
      'Or pick a human-readable date and time to generate its exact epoch timestamp.'
    ],
    examples: [
      'API Debugging: Checking when a JWT exp or iat claim expires.',
      'Database Queries: Converting a start/end date into epoch milliseconds for log filtering.',
      'Cron & Scheduling: Verifying future UTC timestamps across time zones.'
    ],
    faqs: [
      { q: 'Does this support both seconds and milliseconds?', a: 'Yes. It automatically detects 10-digit (seconds) and 13-digit (milliseconds) timestamps.' },
      { q: 'What is the Unix epoch?', a: 'January 1, 1970 at 00:00:00 UTC. Unix timestamps count the time elapsed since that moment.' },
      { q: 'Is my data sent to a server?', a: 'No. All conversions run locally in your browser using JavaScript Date APIs.' }
    ]
  },
  {
    id: 'regex',
    group: 'generator',
    path: '/regex-tester',
    name: 'Regex Tester',
    seoTitle: 'Regex Tester – Live Regular Expression Matcher | Wordflow',
    metaDescription: 'Test and debug JavaScript regular expressions with live match highlighting, flags (g, i, m), and match counts. Free and private in your browser.',
    description: 'Test and highlight JavaScript regular expressions live.',
    icon: Regex,
    tag: 'Generator',
    explanation: 'The Regex Tester lets you write a regular expression, toggle flags (global, case-insensitive, multiline), and see every match highlighted in real time against your sample text—plus a clean list of matched strings and indices.',
    howToSteps: [
      'Enter your regular expression pattern (without leading/trailing slashes).',
      'Toggle flags like g (global), i (case-insensitive), or m (multiline).',
      'Paste your test string below to see live highlighted matches and match count.'
    ],
    examples: [
      'Validation: Testing email, URL, or postal code patterns before shipping code.',
      'Log Parsing: Extracting IP addresses, timestamps, or error codes from raw logs.',
      'Search & Replace: Verifying capture groups before running bulk edits.'
    ],
    faqs: [
      { q: 'Which regex flavor does this use?', a: 'It uses your browser\'s built-in JavaScript (ECMAScript) RegExp engine.' },
      { q: 'Why does it show an error while I am typing?', a: 'An unclosed bracket or parenthesis creates a temporary invalid pattern. The tester catches it safely and updates once the pattern is valid.' },
      { q: 'Is my test text uploaded anywhere?', a: 'No. All matching runs locally inside your browser tab.' }
    ]
  },
  {
    id: 'hash',
    group: 'generator',
    path: '/hash-generator',
    name: 'Hash Generator',
    seoTitle: 'Hash Generator – SHA-256, SHA-512 & SHA-1 Online | Wordflow',
    metaDescription: 'Generate SHA-256, SHA-512, SHA-384, and SHA-1 cryptographic hashes instantly in your browser. Free, private, nothing uploaded.',
    description: 'Generate SHA-256, SHA-512, SHA-384 & SHA-1 hashes locally.',
    icon: Hash,
    tag: 'Generator',
    explanation: 'The Hash Generator computes cryptographic digests (SHA-1, SHA-256, SHA-384, and SHA-512) using your browser\'s built-in Web Crypto API. Useful for verifying checksums, inspecting API signatures, and comparing file integrity—nothing you type leaves your device.',
    howToSteps: [
      'Type or paste your text into the input box.',
      'Optionally toggle Uppercase output.',
      'Copy any generated SHA-256, SHA-512, SHA-384, or SHA-1 hash with one click.'
    ],
    examples: [
      'Checksums: Confirming two strings or payloads produce the exact same SHA-256 digest.',
      'Webhooks: Comparing expected signature hashes during local API testing.',
      'Learning: Seeing how a single character change completely alters a cryptographic hash.'
    ],
    faqs: [
      { q: 'Can a hash be reversed back to text?', a: 'No. Cryptographic hashes are one-way digests—you cannot decode the original text from the hash.' },
      { q: 'Which hash algorithm should I use?', a: 'SHA-256 or SHA-512 are standard choices for integrity checks and signatures. SHA-1 is included only for legacy compatibility.' },
      { q: 'Is my input sent to a server?', a: 'No. Hashes are computed locally using crypto.subtle.digest in your browser.' }
    ]
  }
]