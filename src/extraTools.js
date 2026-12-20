import { Replace, ArrowDownAZ, AlignLeft, Layers3, Gauge, Mic, Type, Braces, Binary, FileText } from 'lucide-react'

// ---------------------------------------------------------------------------
// NEW TOOLS (shown in the sidebar and on the dashboard)
// The interface for each one lives in NewToolBodies.jsx (matched by `id`).
// ---------------------------------------------------------------------------
export const newTools = [
  {
    id: 'linebreaks',
    path: '/remove-line-breaks',
    name: 'Remove Line Breaks',
    seoTitle: 'Remove Line Breaks from Text Online – Free | Wordflow',
    metaDescription: 'Remove line breaks and join lines into one paragraph. Replace breaks with a space, comma or nothing. Free, private, runs in your browser.',
    description: 'Join broken lines into clean paragraphs in one click.',
    icon: AlignLeft,
    tag: 'Clean',
    explanation: 'Text copied from emails, PDFs, chat apps and spreadsheets often carries hard line breaks in the middle of sentences. This tool removes those breaks and joins the lines back together. You can replace each break with a space, a comma, or nothing at all, and you can keep real paragraph breaks so your structure survives.',
    howToSteps: [
      'Paste your text into the input box.',
      'Choose what should replace each line break: a space, a comma, or nothing.',
      'Tick "Keep paragraph breaks" if blank lines should stay as paragraph separators.',
      'Click "Remove line breaks" and copy the result.'
    ],
    examples: [
      'Email Cleanup: Turning a hard-wrapped email into a single flowing paragraph before pasting it into a document.',
      'Lists to CSV: Replacing line breaks with commas to turn a column of items into one comma-separated line.',
      'Form Fields: Flattening multi-line text so it fits into a single-line input or spreadsheet cell.'
    ],
    faqs: [
      { q: 'How do I remove line breaks but keep paragraphs?', a: 'Enable "Keep paragraph breaks". Single line breaks are removed, while blank lines between paragraphs are kept.' },
      { q: 'Can I turn a list into a comma-separated line?', a: 'Yes. Choose "Comma" as the replacement and every line break becomes a comma and a space.' },
      { q: 'Does it handle Windows and Mac line endings?', a: 'Yes. Both Windows (CRLF) and Unix (LF) line endings are handled.' },
      { q: 'Is my text uploaded anywhere?', a: 'No. Everything runs in your browser and your text is never sent to a server.' }
    ],
    relatedBlogs: [
      { slug: 'architecture-of-client-side-text-utilities', title: 'The Architecture of Text: Why Modern Web Applications Are Shifting Client-Side' }
    ]
  },
  {
    id: 'findreplace',
    path: '/find-and-replace',
    name: 'Find and Replace Text',
    seoTitle: 'Find and Replace Text Online (with Regex) | Wordflow',
    metaDescription: 'Find and replace words or patterns in any text. Supports regex, whole words and case matching. Free, private, runs in your browser.',
    description: 'Replace words or patterns across your whole text at once.',
    icon: Replace,
    tag: 'Format',
    explanation: 'Find and Replace lets you change every occurrence of a word, phrase or pattern in a block of text in one step. Switch on regular expressions for advanced patterns, match whole words only, or make the search case-sensitive. The tool tells you how many matches it replaced, so you can confirm the change before copying the result.',
    howToSteps: [
      'Paste your text into the input box.',
      'Type what you want to find and what to replace it with.',
      'Choose options: case-sensitive, whole word, or regular expression.',
      'Click "Replace all" and copy the result.'
    ],
    examples: [
      'Editing: Replacing a character name or product name across a whole draft.',
      'Data Cleanup: Using a regex like \\s{2,} to swap repeated spaces for a single space.',
      'Templates: Swapping placeholders such as [NAME] for real values before sending.'
    ],
    faqs: [
      { q: 'Does it support regular expressions?', a: 'Yes. Enable "Use regular expression" and use standard JavaScript regex syntax. Capture groups such as $1 work in the replacement.' },
      { q: 'What does "Whole word" do?', a: 'It matches only complete words, so searching for "cat" will not change "category".' },
      { q: 'Why does it say my regular expression is invalid?', a: 'The pattern has a syntax problem, such as an unclosed bracket. Fix the pattern or turn the regex option off to search for the text literally.' },
      { q: 'Is my text private?', a: 'Yes. All replacing happens in your browser and nothing is uploaded.' }
    ],
    relatedBlogs: [
      { slug: 'architecture-of-client-side-text-utilities', title: 'The Architecture of Text: Why Modern Web Applications Are Shifting Client-Side' }
    ]
  },
  {
    id: 'sortlines',
    path: '/sort-lines',
    name: 'Sort Lines Alphabetically',
    seoTitle: 'Sort Lines Alphabetically Online – A to Z, Z to A | Wordflow',
    metaDescription: 'Sort a list of lines A to Z, Z to A, by length or by number. Remove blanks and duplicates too. Free and private, no signup.',
    description: 'Sort any list A to Z, Z to A, by length or by number.',
    icon: ArrowDownAZ,
    tag: 'Organize',
    explanation: 'Sort Lines puts a list into order in one click. Sort alphabetically in either direction, by line length, by number, or simply reverse the current order. Optional cleanup steps trim spaces, drop empty lines and remove duplicates, so a messy list comes out tidy and ready to use.',
    howToSteps: [
      'Paste your list into the input box, one item per line.',
      'Choose a sort order: A to Z, Z to A, shortest first, longest first, numeric or reverse.',
      'Turn on any cleanup options you need.',
      'Click "Sort lines" and copy or download the result.'
    ],
    examples: [
      'Reference Lists: Putting a bibliography or glossary into alphabetical order.',
      'Keyword Research: Sorting keyword exports and removing duplicates in one pass.',
      'Numbers: Ordering a list of prices or IDs from smallest to largest.'
    ],
    faqs: [
      { q: 'Does it sort numbers correctly?', a: 'Choose "Numeric" to sort by the number at the start of each line, so 2 comes before 10.' },
      { q: 'Is the sort case-sensitive?', a: 'By default it ignores case, so "apple" and "Banana" sort naturally. Untick "Ignore case" to treat capitals separately.' },
      { q: 'Can it remove duplicates while sorting?', a: 'Yes. Tick "Remove duplicates" to keep only the first copy of each line.' },
      { q: 'Does my list leave my device?', a: 'No. Sorting runs in your browser.' }
    ],
    relatedBlogs: [
      { slug: 'architecture-of-client-side-text-utilities', title: 'The Architecture of Text: Why Modern Web Applications Are Shifting Client-Side' }
    ]
  },
  {
    id: 'lorem',
    path: '/lorem-ipsum-generator',
    name: 'Lorem Ipsum Generator',
    seoTitle: 'Lorem Ipsum Generator – Paragraphs, Sentences, Words | Wordflow',
    metaDescription: 'Generate lorem ipsum placeholder text by paragraphs, sentences or words and copy it in one click. Free, fast, no signup.',
    description: 'Create placeholder text for designs and mockups.',
    icon: FileText,
    tag: 'Format',
    explanation: 'Lorem ipsum is placeholder text used by designers, developers and publishers to fill a layout before the real content is ready. Choose how much you need in paragraphs, sentences or words, generate it, and copy it straight into your design or page. Each click produces a fresh variation.',
    howToSteps: [
      'Choose paragraphs, sentences or words.',
      'Enter how many you need.',
      'Choose whether the text should begin with the classic "Lorem ipsum dolor sit amet".',
      'Click "Generate" and copy the text.'
    ],
    examples: [
      'Web Design: Filling a page mockup so you can judge layout and spacing.',
      'Print Layout: Testing typography and column widths before final copy arrives.',
      'App Development: Populating test screens with realistic-looking text.'
    ],
    faqs: [
      { q: 'What is lorem ipsum?', a: 'It is scrambled Latin-style text used as a stand-in for real content, so people focus on layout and design instead of reading the words.' },
      { q: 'Can I generate an exact number of words?', a: 'Yes. Choose "Words" and enter the number you need.' },
      { q: 'Will the text be the same every time?', a: 'No. Each generation produces a new random arrangement, apart from the optional classic opening line.' },
      { q: 'Is it free to use in my projects?', a: 'Yes. The generated text is placeholder filler with no attribution needed.' }
    ]
  },
  {
    id: 'wordfreq',
    path: '/word-frequency-counter',
    name: 'Word Frequency Counter',
    seoTitle: 'Word Frequency Counter & Keyword Density Checker | Wordflow',
    metaDescription: 'See which words and phrases appear most in your text, with counts and percentages. Free, private, runs in your browser.',
    description: 'See which words and phrases you use most often.',
    icon: Layers3,
    tag: 'Analyze',
    explanation: 'The Word Frequency Counter shows which words and phrases appear most often in a piece of writing, with counts and percentages. Writers use it to spot overused words, and SEO writers use it to check keyword density. You can switch to two-word or three-word phrases and hide common filler words such as "the" and "and".',
    howToSteps: [
      'Paste your text into the input box.',
      'Choose single words, two-word phrases or three-word phrases.',
      'Tick "Ignore common words" to hide filler words like "the" and "of".',
      'Read the ranked table and copy it if you need it.'
    ],
    examples: [
      'Editing: Finding words you lean on too heavily in a draft.',
      'SEO: Checking how often a target keyword appears in an article.',
      'Research: Spotting the most common terms in interview transcripts or survey answers.'
    ],
    faqs: [
      { q: 'How is keyword density calculated?', a: 'It is the number of times a word or phrase appears divided by the total number of words, shown as a percentage.' },
      { q: 'What counts as a common word?', a: 'A short built-in list of English filler words such as "the", "and", "of" and "to". You can switch the filter off.' },
      { q: 'Can it find repeated phrases?', a: 'Yes. Choose two-word or three-word phrases to see repeated combinations.' },
      { q: 'Is my text stored?', a: 'No. The analysis runs in your browser.' }
    ],
    relatedBlogs: [
      { slug: 'mastering-manuscript-metrics-and-pacing', title: 'Mastering Manuscript Metrics: A Comprehensive Guide to Word Counts, Pacing, and Readability' }
    ]
  },
  {
    id: 'readability',
    path: '/readability-checker',
    name: 'Readability Checker',
    seoTitle: 'Readability Checker – Flesch Reading Ease Score | Wordflow',
    metaDescription: 'Check how easy your writing is to read with the Flesch Reading Ease score and grade level. Paste your text for instant results. Free.',
    description: 'Check how easy your writing is to read.',
    icon: Gauge,
    tag: 'Analyze',
    explanation: 'The Readability Checker scores your writing with the Flesch Reading Ease formula and estimates the US school grade level needed to understand it. Shorter sentences and shorter words raise the score. It is a quick way to check whether a blog post, email or report is easy enough for your audience. The formulas are designed for English text.',
    howToSteps: [
      'Paste your writing into the input box.',
      'Read the Flesch Reading Ease score and the grade level.',
      'Check the average sentence length and syllables per word.',
      'Shorten long sentences or swap long words, then paste again to compare.'
    ],
    examples: [
      'Blogging: Keeping posts easy to read for a general audience.',
      'Business Writing: Simplifying a policy or email so more people understand it.',
      'Education: Checking that learning material suits the intended age group.'
    ],
    faqs: [
      { q: 'What is a good Flesch Reading Ease score?', a: 'Higher is easier. Scores of 60 to 70 are generally considered plain English, and 80 or above is easy to read. Complex technical writing often scores lower.' },
      { q: 'What readability score should a blog post aim for?', a: 'For a general audience, many writers aim for a Flesch Reading Ease score of about 60 or higher, which is roughly plain English.' },
      { q: 'How can I improve my readability score?', a: 'Use shorter sentences, choose shorter and more common words, and break long paragraphs into smaller ones. Paste your text again after editing to see the score change.' },
      { q: 'What does the grade level mean?', a: 'It is the Flesch-Kincaid estimate of the US school grade needed to understand the text.' },
      { q: 'Is the score exact?', a: 'No. Syllables are estimated by a rule-based method, so treat the score as a guide rather than a precise measurement.' },
      { q: 'Does it work for other languages?', a: 'The formulas are designed for English, so results for other languages may not be meaningful.' }
    ],
    relatedBlogs: [
      { slug: 'mastering-manuscript-metrics-and-pacing', title: 'Mastering Manuscript Metrics: A Comprehensive Guide to Word Counts, Pacing, and Readability' }
    ]
  },
  {
    id: 'speaking',
    path: '/speaking-time-calculator',
    name: 'Speaking Time Calculator',
    seoTitle: 'Speaking Time & Speed Calculator – Words per Minute | Wordflow',
    metaDescription: 'Calculate how long your speech will take, or measure your speaking speed in words per minute. See how many words fit in a 5, 10 or 20 minute talk.',
    description: 'Find out how long your speech will take, and measure your speaking speed.',
    icon: Mic,
    tag: 'Analyze',
    explanation: 'The Speaking Time Calculator estimates how long it takes to say your script out loud. Paste your speech, presentation notes or video script and see the delivery time at slow, average, presentation and fast speaking speeds. It is useful when you have a fixed slot and need to know whether your text fits. You can also time yourself reading the script aloud and enter your time to see your own speaking speed in words per minute, and use the reference table to see how many words fit into common speech lengths.',
    howToSteps: [
      'Paste your speech or script into the input box.',
      'Choose a speaking speed in words per minute.',
      'Read the estimated delivery time.',
      'Trim or extend your text until it matches your time slot.',
      'To measure your own speed, read the script aloud with a timer and enter your minutes and seconds in the speaking speed box.'
    ],
    examples: [
      'Conferences: Fitting a talk into a 10 or 20 minute slot.',
      'Video Scripts: Estimating the length of a voice-over before recording.',
      'Weddings and Toasts: Keeping a speech to a comfortable length.'
    ],
    faqs: [
      { q: 'How many words is a 5 minute speech?', a: 'About 650 words at an average speaking speed of 130 words per minute, or about 750 words at a presentation pace of 150 words per minute. The reference table on this page shows other lengths.' },
      { q: 'How do I calculate my own speaking speed?', a: 'Paste your script, read it aloud while timing yourself, then enter the minutes and seconds in the speaking speed box. The tool divides your word count by your time to give your words per minute.' },
      { q: 'How long is a 1,000 word speech?', a: 'About 7 minutes 40 seconds at 130 words per minute, and about 6 minutes 40 seconds at 150 words per minute.' },
      { q: 'How many words per minute do people speak?', a: 'Many speakers fall roughly between 110 and 170 words per minute. This tool uses 110, 130, 150 and 170 as slow, average, presentation and fast speeds.' },
      { q: 'Does it include pauses?', a: 'No. It estimates continuous speech. Add extra time for pauses, slides, questions or demos.' },
      { q: 'What is the difference from the Reading Time Calculator?', a: 'Reading is faster than speaking, so this tool uses lower words-per-minute values than silent reading time.' },
      { q: 'Is my script private?', a: 'Yes. Calculations run in your browser and nothing is uploaded.' }
    ],
    relatedBlogs: [
      { slug: 'mastering-manuscript-metrics-and-pacing', title: 'Mastering Manuscript Metrics: A Comprehensive Guide to Word Counts, Pacing, and Readability' }
    ]
  },
  {
    id: 'fancy',
    path: '/fancy-text-generator',
    name: 'Fancy Text Generator',
    seoTitle: 'Fancy Text Generator – Cool Fonts to Copy & Paste | Wordflow',
    metaDescription: 'Turn plain text into stylish Unicode fonts for Instagram bios, usernames and posts. Copy and paste anywhere. Free, no signup.',
    description: 'Turn plain text into stylish fonts you can copy and paste.',
    icon: Type,
    tag: 'Format',
    explanation: 'The Fancy Text Generator converts ordinary letters into stylish Unicode characters such as bold, italic, script, gothic and circled text. Type once and see many styles at the same time, then copy the one you like into a bio, username or post. These are Unicode characters rather than installed fonts, so they work in most places you can paste text.',
    howToSteps: [
      'Type or paste your text into the input box.',
      'Browse the list of styles that appear below.',
      'Click "Copy" next to the style you like.',
      'Paste it into your bio, caption, username or message.'
    ],
    examples: [
      'Social Bios: Adding emphasis to a name or tagline on Instagram or TikTok.',
      'Usernames: Creating a distinctive display name.',
      'Posts and Captions: Making a heading or key word stand out.'
    ],
    faqs: [
      { q: 'Are these real fonts?', a: 'No. They are special Unicode characters that look like different fonts, which is why they can be pasted almost anywhere.' },
      { q: 'Why do some characters show as empty boxes?', a: 'Some apps or devices do not include every Unicode symbol. If a style shows boxes, try a different style.' },
      { q: 'Are fancy characters good for accessibility?', a: 'Screen readers may read these characters poorly. Avoid using them for important information, and use them sparingly.' },
      { q: 'Do they work with numbers?', a: 'Many styles convert numbers too. Letters and numbers outside the English alphabet are left unchanged.' }
    ]
  },
  {
    id: 'json',
    path: '/json-formatter',
    name: 'JSON Formatter & Validator',
    seoTitle: 'JSON Formatter & Validator Online | Wordflow',
    metaDescription: 'Format, validate and minify JSON in your browser. Errors are shown with line and column. Free, private, nothing is uploaded.',
    description: 'Format, validate and minify JSON in your browser.',
    icon: Braces,
    tag: 'Developer',
    explanation: 'The JSON Formatter makes minified or messy JSON easy to read by adding indentation, and it checks that your JSON is valid. If something is wrong, the tool shows the error with a line and column where it can. You can also minify JSON to remove whitespace, or sort the keys alphabetically. Everything runs locally, so API responses and config files stay on your device.',
    howToSteps: [
      'Paste your JSON into the input box.',
      'Choose an indentation size and, if you want, sort the keys.',
      'Click "Format" to beautify, or "Minify" to compress.',
      'Fix any error shown, then copy or download the result.'
    ],
    examples: [
      'API Debugging: Making a raw API response readable.',
      'Config Files: Validating a JSON settings file before deploying.',
      'Data Sharing: Minifying JSON before pasting it into a request or message.'
    ],
    faqs: [
      { q: 'Why does my JSON show an error?', a: 'Common causes are trailing commas, single quotes instead of double quotes, unquoted keys and comments. Standard JSON allows none of these.' },
      { q: 'Does it upload my JSON?', a: 'No. Parsing and formatting happen entirely in your browser.' },
      { q: 'What does minify do?', a: 'It removes all unnecessary whitespace so the JSON takes up as little space as possible.' },
      { q: 'Can it sort keys?', a: 'Yes. Tick "Sort keys" to order object keys alphabetically at every level.' }
    ],
    relatedBlogs: [
      { slug: 'architecture-of-client-side-text-utilities', title: 'The Architecture of Text: Why Modern Web Applications Are Shifting Client-Side' }
    ]
  },
  {
    id: 'base64',
    path: '/base64-encode-decode',
    name: 'Base64 Encode & Decode',
    seoTitle: 'Base64 Encode and Decode Online | Wordflow',
    metaDescription: 'Encode text to Base64 or decode Base64 back to text instantly, with UTF-8 and URL-safe options. Free, private, runs in your browser.',
    description: 'Encode text to Base64 or decode it back instantly.',
    icon: Binary,
    tag: 'Developer',
    explanation: 'Base64 turns text or data into a plain set of letters, numbers and symbols that can travel safely through systems built for text, such as email, URLs and JSON. This tool encodes any text to Base64 and decodes Base64 back to readable text. It handles UTF-8 characters such as accents and emoji, and offers a URL-safe variant.',
    howToSteps: [
      'Choose Encode or Decode.',
      'Paste your text or Base64 string into the input box.',
      'For encoding, tick "URL-safe" if the result will be used in a URL.',
      'Click the button and copy the result.'
    ],
    examples: [
      'Web Development: Inspecting Base64 values found in tokens or data URLs.',
      'APIs: Encoding a string for a request that expects Base64.',
      'Debugging: Decoding a Base64 value in a log or config file to see what it contains.'
    ],
    faqs: [
      { q: 'Is Base64 encryption?', a: 'No. Base64 is an encoding, not encryption. Anyone can decode it, so never use it to protect sensitive data.' },
      { q: 'Does it support emoji and accents?', a: 'Yes. Text is handled as UTF-8, so non-English characters and emoji encode and decode correctly.' },
      { q: 'What is URL-safe Base64?', a: 'A variant that replaces + and / with - and _ and removes the = padding, so the result is safe to place in a URL.' },
      { q: 'Why does decoding fail?', a: 'The input contains characters that are not valid Base64, or it is incomplete. Check for missing or extra characters.' }
    ],
    relatedBlogs: [
      { slug: 'architecture-of-client-side-text-utilities', title: 'The Architecture of Text: Why Modern Web Applications Are Shifting Client-Side' }
    ]
  }
]

// ---------------------------------------------------------------------------
// LANDING-PAGE VARIANTS (not shown in the sidebar; linked from the dashboard,
// the footer of each tool page and the sitemap). Each one reuses an existing
// tool's interface (`parentId`) with a preset and its own SEO text.
// ---------------------------------------------------------------------------
export const variantSpecs = [
  {
    id: 'v-uppercase-to-lowercase',
    parentId: 'case',
    path: '/uppercase-to-lowercase',
    preset: { mode: 'lower' },
    name: 'Uppercase to Lowercase Converter',
    seoTitle: 'Uppercase to Lowercase Converter – Free Online | Wordflow',
    metaDescription: 'Convert UPPERCASE text to lowercase in one click. Fix all-caps text, emails and headings instantly. Free, private, runs in your browser.',
    description: 'Turn ALL CAPS text into lowercase instantly.',
    explanation: 'Text copied from old documents, spreadsheets and forms often arrives in ALL CAPS, which is tiring to read. This converter changes every letter to lowercase in one click, so you can fix the text without retyping it. The lowercase option is already selected, and you can switch to Sentence case if you want the first letter of each sentence capitalized.',
    howToSteps: [
      'Paste your UPPERCASE text into the input box.',
      'Check that "lowercase" is highlighted in the options below.',
      'Click "Convert text".',
      'Copy the lowercase result.'
    ],
    examples: [
      'Data Cleanup: Normalizing a column of names or tags exported in capitals.',
      'Email Lists: Making addresses lowercase before comparing or de-duplicating them.',
      'Readability: Fixing a heading or notice that was typed with caps lock on.'
    ],
    faqs: [
      { q: 'How do I change uppercase to lowercase in Microsoft Word?', a: 'Select the text, then choose Home → Change Case → lowercase. On Windows you can also press Shift+F3 to cycle through the case options.' },
      { q: 'How do I change uppercase to lowercase in Google Docs?', a: 'Select the text and choose Format → Text → Capitalization → lowercase.' },
      { q: 'How do I change uppercase to lowercase in Excel?', a: 'Use the LOWER function, for example =LOWER(A1). Copy the results and paste them as values if you want to replace the original cells.' },
      { q: 'Will it change punctuation or numbers?', a: 'No. Only letters change. Punctuation, numbers and spaces stay exactly as they are.' },
      { q: 'Can I get a capital letter at the start of each sentence?', a: 'Yes. Click "Sentence case" in the same tool to capitalize the first letter of each sentence.' },
      { q: 'Does it work on many lines at once?', a: 'Yes. You can convert long text with many lines and paragraphs in one go.' },
      { q: 'Is my text sent to a server?', a: 'No. The conversion happens in your browser.' }
    ]
  },
  {
    id: 'v-title-case-converter',
    parentId: 'case',
    path: '/title-case-converter',
    preset: { mode: 'title' },
    name: 'Title Case Converter',
    seoTitle: 'Title Case Converter – Capitalize Every Word | Wordflow',
    metaDescription: 'Convert text to Title Case by capitalizing the first letter of every word. Free, private, runs in your browser, no signup.',
    description: 'Capitalize the first letter of every word.',
    explanation: 'The Title Case Converter capitalizes the first letter of every word and makes the rest lowercase, which suits headings, article titles, product names and slide titles. Note that it capitalizes every word, including short words such as "of" and "the". If your style guide keeps those lowercase, give the result a quick manual check.',
    howToSteps: [
      'Paste your heading or text into the input box.',
      'Check that "Title Case" is highlighted.',
      'Click "Convert text".',
      'Copy the result and review any small words your style guide wants in lowercase.'
    ],
    examples: [
      'Blog Titles: Giving article headlines a consistent look.',
      'Product Listings: Formatting product names in a catalog.',
      'Presentations: Standardizing slide titles.'
    ],
    faqs: [
      { q: 'Does it follow APA, AP or Chicago style?', a: 'No. It capitalizes every word. Style guides usually keep short words like "a", "of" and "the" lowercase, so check headlines against your guide.' },
      { q: 'What happens to words already in capitals?', a: 'The text is lowercased first, then the first letter of each word is capitalized.' },
      { q: 'Can I use it for long text?', a: 'Yes, but Title Case is meant for headings. For paragraphs, Sentence case is usually the better choice.' },
      { q: 'Is it private?', a: 'Yes. Everything runs locally in your browser.' }
    ]
  },
  {
    id: 'v-sentence-case-converter',
    parentId: 'case',
    path: '/sentence-case-converter',
    preset: { mode: 'sentence' },
    name: 'Sentence Case Converter',
    seoTitle: 'Sentence Case Converter – Fix Capitalization | Wordflow',
    metaDescription: 'Convert text to sentence case so only the first letter of each sentence is capitalized. Free, private, runs in your browser.',
    description: 'Capitalize only the first letter of each sentence.',
    explanation: 'Sentence case capitalizes the first letter of each sentence and leaves the rest in lowercase. It is the easiest way to fix text typed in all capitals or in random capitalization. Because the converter lowercases everything first, proper nouns such as names and places will need to be re-capitalized by hand.',
    howToSteps: [
      'Paste your text into the input box.',
      'Check that "Sentence case" is highlighted.',
      'Click "Convert text".',
      'Copy the result and re-capitalize any names or acronyms.'
    ],
    examples: [
      'Fixing All Caps: Turning a block of shouted text into normal prose.',
      'Transcripts: Cleaning auto-generated text with odd capitalization.',
      'Notes: Making rough notes ready to paste into a document.'
    ],
    faqs: [
      { q: 'Will it keep names and acronyms capitalized?', a: 'No. Everything is lowercased first, so names, places and acronyms need to be capitalized again manually.' },
      { q: 'How does it detect sentences?', a: 'It capitalizes the first letter of the text and the first letter after a period, question mark or exclamation mark.' },
      { q: 'Does it work on several paragraphs?', a: 'Yes, you can convert long text with several paragraphs at once.' },
      { q: 'Is my text uploaded?', a: 'No. Conversion happens in your browser.' }
    ]
  },
  {
    id: 'v-twitter-character-counter',
    parentId: 'social',
    path: '/twitter-character-counter',
    preset: { platform: 'X post' },
    name: 'X (Twitter) Character Counter',
    seoTitle: 'X (Twitter) Character Counter – 280 Limit Checker | Wordflow',
    metaDescription: 'Count characters for X (Twitter) posts against the 280-character limit. Live counter, free, private, no signup.',
    description: 'Check your post against the 280-character limit for X.',
    explanation: 'Draft your post here and see live how many characters you have used and how many remain out of 280. The counter is set to X by default. It counts raw characters, so links, emoji and some special characters may be counted differently by X itself. Leave a small margin if your post contains them.',
    howToSteps: [
      'Type or paste your post into the box.',
      'Watch the live counter and progress bar for the X limit.',
      'Shorten the post if it goes over the limit.',
      'Copy the final text and post it.'
    ],
    examples: [
      'Threads: Making sure each post in a thread fits the limit.',
      'Announcements: Tightening a launch message so it stays short and punchy.',
      'Replies: Checking a long reply before posting it.'
    ],
    faqs: [
      { q: 'What is the character limit on X?', a: 'The standard post limit is 280 characters. Some accounts have a higher limit, so check your own account if you need a longer post.' },
      { q: 'Does this count links and emoji the way X does?', a: 'Not exactly. It counts raw characters. X may count links and some emoji differently, so leave a small margin.' },
      { q: 'Can I check other platforms too?', a: 'Yes. Use the platform dropdown to switch to Instagram, LinkedIn, TikTok and more.' },
      { q: 'Is my draft saved anywhere?', a: 'No. Everything stays in your browser.' }
    ]
  },
  {
    id: 'v-instagram-caption-counter',
    parentId: 'social',
    path: '/instagram-caption-counter',
    preset: { platform: 'Instagram caption' },
    name: 'Instagram Caption Character Counter',
    seoTitle: 'Instagram Caption Character Counter – 2,200 Limit | Wordflow',
    metaDescription: 'Count characters for Instagram captions against the 2,200-character limit. Live counter, free, private, no signup.',
    description: 'Check your caption against the 2,200-character limit.',
    explanation: 'Write or paste your Instagram caption and see how many of the 2,200 characters you have used. The counter is set to Instagram captions by default and updates as you type. Because only the first lines of a caption are shown before the "more" link, it helps to put your key message early.',
    howToSteps: [
      'Paste or write your caption in the box.',
      'Check the live counter against the Instagram limit.',
      'Trim the text if you are over, or add more if you have room.',
      'Copy the caption and paste it into Instagram.'
    ],
    examples: [
      'Brand Posts: Planning a long caption with a clear call to action.',
      'Photo Dumps: Fitting a story and hashtags into one caption.',
      'Scheduling: Preparing captions in advance without hitting the limit.'
    ],
    faqs: [
      { q: 'What is the Instagram caption limit?', a: 'Captions can be up to 2,200 characters. This counter uses that limit.' },
      { q: 'Do emoji and line breaks count?', a: 'This tool counts every character in the box, including spaces, line breaks and emoji.' },
      { q: 'Can I check a different platform?', a: 'Yes. Use the platform dropdown to switch to X, LinkedIn, TikTok and others.' },
      { q: 'Is my caption private?', a: 'Yes. Nothing is uploaded. Everything stays in your browser.' }
    ]
  },
  {
    id: 'v-linkedin-post-character-counter',
    parentId: 'social',
    path: '/linkedin-post-character-counter',
    preset: { platform: 'LinkedIn post' },
    name: 'LinkedIn Post Character Counter',
    seoTitle: 'LinkedIn Post Character Counter – 3,000 Limit | Wordflow',
    metaDescription: 'Count characters for LinkedIn posts against the 3,000-character limit. Live counter, free, private, no signup.',
    description: 'Check your post against the 3,000-character limit.',
    explanation: 'Draft your LinkedIn post and see how many of the 3,000 characters you have used. The counter is set to LinkedIn by default and updates live. LinkedIn only shows the first few lines before the "see more" link, so it is worth putting your strongest sentence at the very start.',
    howToSteps: [
      'Paste or write your post in the box.',
      'Watch the live counter and progress bar.',
      'Edit until you are within the limit.',
      'Copy the final post into LinkedIn.'
    ],
    examples: [
      'Thought Leadership: Fitting a long reflection into one post.',
      'Job Announcements: Keeping a hiring post focused.',
      'Company Updates: Drafting a post before sharing it with your team.'
    ],
    faqs: [
      { q: 'What is the LinkedIn post limit?', a: 'A standard LinkedIn post can be up to 3,000 characters. This counter uses that limit.' },
      { q: 'Does it count spaces and line breaks?', a: 'Yes. Every character in the box is counted, including spaces and line breaks.' },
      { q: 'Can I switch to another platform?', a: 'Yes. Use the platform dropdown to check X, Instagram, TikTok and more.' },
      { q: 'Is my draft stored?', a: 'No. Your text stays in your browser.' }
    ]
  },
  {
    id: 'v-remove-extra-spaces',
    parentId: 'cleaner',
    path: '/remove-extra-spaces',
    preset: { options: { trimLines: true, collapseSpaces: true, removeTrailing: true, removeEmpty: false, collapseBlank: false, smartQuotes: false, lowercase: false, uppercase: false } },
    name: 'Remove Extra Spaces from Text',
    seoTitle: 'Remove Extra Spaces from Text Online – Free | Wordflow',
    metaDescription: 'Remove double spaces, leading and trailing spaces from text in one click. Free, private, runs in your browser.',
    description: 'Collapse double spaces and trim leading and trailing spaces.',
    explanation: 'Extra spaces sneak into text from copy and paste, justified documents and old typing habits. This tool collapses repeated spaces into one, trims spaces at the start of each line and removes spaces at the end of lines. The space-related options are already selected for you, and you can adjust them before cleaning.',
    howToSteps: [
      'Paste your text into the input box.',
      'Check that the space-related options are ticked.',
      'Click "Clean text".',
      'Copy or download the cleaned result.'
    ],
    examples: [
      'Documents: Fixing double spaces after periods before submitting a paper.',
      'Data Entry: Trimming stray spaces from pasted lists.',
      'Web Content: Cleaning copied text before publishing.'
    ],
    faqs: [
      { q: 'Does it remove spaces between words completely?', a: 'No. It reduces repeated spaces to a single space, so words stay separated.' },
      { q: 'Does it remove blank lines?', a: 'Not by default. Tick "Remove empty lines" if you also want to delete blank lines.' },
      { q: 'Can it fix tabs?', a: 'Repeated tabs and spaces are collapsed into a single space.' },
      { q: 'Is my text private?', a: 'Yes. Cleaning happens locally in your browser.' }
    ]
  },
  {
    id: 'v-fix-pdf-copy-paste',
    parentId: 'pdf',
    path: '/fix-pdf-copy-paste',
    name: 'Fix Text Copied from a PDF',
    seoTitle: 'Fix Text Copied from a PDF – Remove Broken Lines | Wordflow',
    metaDescription: 'Fix text copied from a PDF: join broken lines, repair hyphenated words and clean spacing. Free, private, runs in your browser.',
    description: 'Repair broken lines and hyphenation in text copied from PDFs.',
    explanation: 'When you copy text out of a PDF, every visual line often ends with a hard line break and long words may be split with a hyphen. This tool joins the lines back into proper paragraphs, rejoins words split at line ends and tidies repeated spaces. You can upload a PDF or paste the broken text directly.',
    howToSteps: [
      'Upload a PDF or paste the broken text into the editor.',
      'Review the text and edit anything that looks wrong.',
      'Click "Clean line breaks".',
      'Copy or download the repaired text.'
    ],
    examples: [
      'Research Papers: Quoting a paragraph from a journal article without broken lines.',
      'E-books: Copying passages into notes.',
      'Reports: Reusing text from a PDF in a new document.'
    ],
    faqs: [
      { q: 'Why does text copied from a PDF have so many line breaks?', a: 'A PDF stores text positioned line by line rather than as flowing paragraphs, so copied text keeps a break at the end of each visual line.' },
      { q: 'Does it fix hyphenated words?', a: 'It removes a hyphen at the end of a line that is followed by the rest of the word. Genuine hyphenated words split across lines may be joined, so give the result a quick read.' },
      { q: 'Can it read scanned PDFs?', a: 'It reads text that is already in the PDF. Scanned images need OCR software first.' },
      { q: 'Is my PDF uploaded?', a: 'No. The PDF is processed in your browser and never leaves your device.' }
    ]
  },
  {
    id: 'v-sentence-counter',
    parentId: 'counter',
    path: '/sentence-counter',
    name: 'Sentence Counter',
    seoTitle: 'Sentence Counter – Count Sentences in Your Text | Wordflow',
    metaDescription: 'Count the sentences, words, characters and paragraphs in your text instantly. Free, private, runs in your browser.',
    description: 'Count sentences, words and paragraphs as you type.',
    explanation: 'The Sentence Counter shows how many sentences your text contains, alongside words, characters and paragraphs, updating live as you type. Knowing your sentence count helps you check pacing, meet assignment requirements and spot overly long sentences. Sentences are detected by periods, question marks and exclamation marks.',
    howToSteps: [
      'Type or paste your text into the box.',
      'Read the Sentences figure in the statistics panel.',
      'Compare it with the word count to see your average sentence length.',
      'Edit your text and watch the numbers update.'
    ],
    examples: [
      'Assignments: Meeting a required number of sentences in a paragraph.',
      'Editing: Checking whether your sentences are too long.',
      'Language Learning: Counting sentences in practice writing.'
    ],
    faqs: [
      { q: 'How does it count sentences?', a: 'It counts the ends of sentences marked by a period, question mark or exclamation mark followed by a space or the end of the text.' },
      { q: 'Are abbreviations like "Dr." counted as sentences?', a: 'They may be, since the counter looks at punctuation. Treat the figure as a close estimate for text with many abbreviations.' },
      { q: 'How do I find my average sentence length?', a: 'Divide the word count by the sentence count shown in the statistics panel.' },
      { q: 'Is my text stored?', a: 'No. Everything is processed in your browser.' }
    ]
  }
]
