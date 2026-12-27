/**
 * Built-in OpenLearn help records used by Dave's offline search mode and as a
 * zero-key fallback when the Gemini API is unavailable.
 *
 * Keep every route here limited to real OpenLearn routes and keep copy in sync
 * with the actual UI and `dave-context.txt`.
 */
export const DAVE_OFFLINE_GUIDES = [
  {
    route: '/',
    title: 'Home Dashboard',
    summary:
      'Pick up where you left off, see today’s tasks, view subject and chapter mastery, and check your weekly summary.',
    keywords:
      'home dashboard continue reading today tasks weekly summary week summary subject progress chapter mastery daily target streak pip',
    snippets: [
      'The Home page picks up where you left off with a Continue card tied to real chapter mastery, plus today’s tasks and subject shortcuts.',
      'On first visit, Home shows three subject launch cards for Physics, Chemistry, and Mathematics with a quick search button.',
      'Home shows your weekly goal summary and optional Pip the newt illustrations. You can hide Pip in Settings > Appearance.',
    ],
  },
  {
    route: '/library',
    title: 'Library and Filters',
    summary:
      'Browse all 105 chapters and 893 lessons in teaching order, and filter by subject, chapter, study status, or search text.',
    keywords:
      'library catalog chapters lessons subjects physics chemistry mathematics exam filter status unread in progress read saved needs review search query',
    snippets: [
      'Open Library from the top header or the bottom mobile bar. Filter by search text, exam (when more than one exists), subject (All, Physics, Chemistry, Mathematics), or study status.',
      'Status filters are All, Unread, In progress, Read, Saved, and Needs review.',
      'Each chapter row shows lesson counts and study status, and expands to show every lesson in reading order.',
    ],
  },
  {
    route: '/flashcards',
    title: 'Flashcards and Decks',
    summary:
      'Practice 23,600 flashcards across 1,180 decks covering all 893 lessons. Flip, use hints, star tricky cards, filter, shuffle, and rate recall.',
    keywords:
      'flashcards cards decks atomic active recall flip hint star shuffle filter missed starred again hard good easy swipe keyboard shortcuts space',
    snippets: [
      'Open Cards from the top header or bottom mobile bar, or click the flashcards button inside any lesson to jump straight into that lesson’s deck.',
      'After flipping a card, rate it Again, Hard, Good, or Easy. On touch screens, swipe left for Again and right for Good.',
      'Inside a deck you can view a Hint, Star tricky cards, Shuffle, or filter by card type, starred, or missed cards.',
      'Keyboard shortcuts: Space flip, H hint, 1–4 rate card, Left/Right arrows navigate, B star, S shuffle, Z undo, and ? to show or hide shortcuts.',
    ],
  },
  {
    route: '/library',
    title: 'Lessons, Notes, Diagrams, and Quizzes',
    summary:
      'Open any lesson to read structured notes with math formulas, diagrams, figures, checkpoints, bookmarks, clean printing, and inline MCQ practice.',
    keywords:
      'lesson reader notes math formulas diagrams figures zoom pan white dark diagram background toc on this page contents bookmark save section note checkpoint mark read mark done practice quiz mcq print',
    snippets: [
      'Inside a lesson, use Reading display settings near the top to change text size (90%, 100%, 115%, 130%) and line width (Narrow or Wide).',
      'Hover, focus, or tap a figure or diagram to switch between White and Dark diagram backgrounds. Click any figure or diagram to zoom and pan.',
      'Click Mark read when finishing a lesson, and use the topic checkpoint buttons under sections in On this page to track chapter progress. On mobile, open the Contents drawer to view chapter progress.',
      'Save a lesson or specific section with a personal note up to 500 characters, then manage it on Saved.',
      'Inline MCQ practice locks your first answer, reveals the solution, lets you jump to unanswered questions, or reset that quiz. Use Ctrl/Cmd+P to print cleanly with light diagrams.',
    ],
  },
  {
    route: '/review',
    title: 'Review and Mistake Notebook',
    summary:
      'Retry wrong answers on a simple spaced schedule: +1 day, +3 days, and +7 days, retiring after the fourth correct attempt.',
    keywords:
      'review mistake notebook retry schedule due questions wrong answers practice quiz correct incorrect retire subject filter',
    snippets: [
      'Wrong answers enter the Review queue automatically and become due in +1 day. Correct retries advance to +3 days, then +7 days, and retire after the fourth correct attempt.',
      'Open Review to answer due questions one by one, filter the queue by subject, and clear the due count shown in the navigation bar.',
      'Review reveals the explanation and solution after each attempt, just like lesson practice.',
    ],
  },
  {
    route: '/progress',
    title: 'Progress and Mastery',
    summary:
      'See overall syllabus mastery, subject and chapter breakdowns, weekly study rhythm, and Field Journal milestones.',
    keywords:
      'progress mastery weekly rhythm subject chapter breakdown field journal milestones overall syllabus',
    snippets: [
      'Progress summarizes your overall syllabus mastery and breaks it down by subject and chapter.',
      'The Field Journal records milestones based on real study actions like reading lessons and answering questions.',
    ],
  },
  {
    route: '/saved',
    title: 'Saved Lessons and Notes',
    summary:
      'View bookmarked lessons and sections with your personal notes (up to 500 characters). Edit notes or remove bookmarks with undo.',
    keywords:
      'saved bookmarks notes personal note edit remove undo saved sections lessons',
    snippets: [
      'Open Saved to jump straight back to any bookmarked lesson or saved section anchor.',
      'You can edit personal notes (up to 500 characters) or undo a removal right away.',
    ],
  },
  {
    route: '/rewards',
    title: 'Rewards, Coins, and Focus Sprints',
    summary:
      'Earn Momentum coins from study actions, spend coins on break reward rolls, and run timed focus sprints.',
    keywords:
      'rewards coins momentum break roll focus sprint timer mastered chapters free roll sound effects daily action target checkpoints chapter progress reset rewards',
    snippets: [
      'Reading lessons, answering quizzes, reviewing mistakes, and mastering chapters earn Momentum coins.',
      'Visit Rewards to spend coins on break reward rolls (or use free rolls earned from chapter mastery) and run a focus sprint timer.',
      'Go to Settings > Rewards & focus to toggle topic checkpoints in lessons, chapter progress in contents, sound effects, daily action target, focus sprint duration, or reset coins and break log without deleting study progress.',
    ],
  },
  {
    route: '/settings',
    title: 'Light Mode, Dark Mode, and Appearance',
    summary:
      'Flip between Light and Dark mode using the sun/moon icon in the top-right header, or customize theme, accent color, text size, line width, animations, and Pip in Settings.',
    keywords:
      'light mode dark mode system theme toggle sun moon header accent color royal blue teal indigo forest green amber rose text size font scale line width narrow wide reduce animations pip mascot restore defaults',
    snippets: [
      'Quick toggle: click the sun or moon icon in the top-right header to switch instantly between Light mode and Dark mode.',
      'For more options, go to Settings > Appearance to choose System, Light, or Dark theme and pick an accent color (Royal blue, Teal, Indigo, Forest green, Amber, or Rose).',
      'Go to Settings > Reading to change text size (90%, 100%, 115%, 130%) and line width (Narrow or Wide).',
      'Show Pip the newt, Reduce animations, and Restore appearance defaults are all under Settings > Appearance.',
    ],
  },
  {
    route: '/settings',
    title: 'Read Aloud and Voice Settings',
    summary:
      'Click Listen inside any lesson to hear it read aloud. Choose voices, speaking speed, downloads, and how math equations are read in Settings.',
    keywords:
      'read aloud listen speech text to speech tts voice engine auto system kokoro gemini api key voice speed rate download delete model equation mode natural detailed skip',
    snippets: [
      'Open any lesson and click Listen to open the narration bar.',
      'Go to Settings > Read aloud to choose a voice source (Auto, System, local neural voices like Kokoro, or optional Gemini API with your own key), adjust speaking speed, or download and delete local voice models.',
      'Choose how math equations are read aloud: Natural (default), Detailed, or Skip.',
      'If a local voice model is not downloaded yet, the player lets you download it or switch to built-in System voices.',
    ],
  },
  {
    route: '/settings',
    title: 'Backup, Export, Import, and Clear Data',
    summary:
      'There are no accounts or cloud sync. Everything stays in this browser — export a JSON backup in Settings to keep or move your progress.',
    keywords:
      'backup export import json data storage local browser sync move devices restore clear all study data warning corrupt account privacy',
    snippets: [
      'OpenLearn has no accounts and no automatic cross-device sync. Your progress, bookmarks, notes, flashcards, and settings stay saved only in this browser.',
      'Use Settings > Data & backup to click Export backup JSON or Import backup (up to 10 MB). Imports show a preview before replacing your current data.',
      'Click Clear all study data to wipe progress from this browser (you can choose to keep your appearance preferences).',
      'If a storage warning appears, open Settings to retry saving, download a raw copy of your data, or start fresh safely.',
    ],
  },
  {
    route: '/library',
    title: 'Search Chapters, Lessons, and Formulas',
    summary:
      'Click Search in the header, press /, or press Ctrl/Cmd+K anywhere to search chapters, lessons, subjects, and summaries.',
    keywords:
      'search find command k ctrl k shortcut slash keyboard chapters lessons subjects formulas abbreviations alias shm com nlm emi ktg goc mot vbt vsepr',
    snippets: [
      'Press / (when not typing in a box) or Ctrl/Cmd+K anywhere to open global search, or click Search in the top header.',
      'Common abbreviations like SHM, COM, NLM, EMI, KTG, AC, DC, GOC, MOT, VBT, and VSEPR are supported.',
    ],
  },
  {
    route: '/dave',
    title: 'Ask Dave, API Key, and Temporal Storm',
    summary:
      'Ask Dave solves study doubts and helps you find features. Add an optional Gemini API key for AI chat and image/PDF uploads, or use Offline search without a key.',
    keywords:
      'dave assistant ask dave gemini api key custom key byok chat offline search mode thinking level low medium high attachments files images pdf chats history fork pin rename delete hide show temporal storm chill dave sorry dave easter egg',
    snippets: [
      'Click Ask Dave in the header, click the floating Need help? button in the bottom-right corner, or open the full page at /dave. Right-click or long-press opens the quick menu.',
      'To hide or show Dave, go to Settings > Ask Dave and toggle Show Dave assistant, or choose Hide Dave in the right-click menu.',
      'Add an optional free Gemini API key from Dave’s three-dot menu, the right-click menu, or Settings > Ask Dave > Manage Gemini API key. Without a key, Dave uses Offline search.',
      'In Chat mode with a key, you can switch thinking level (Low, Medium, High) and attach images, PDFs, or documents by paperclip, paste, or drag and drop.',
      'Saved chats live in the Chats tab or the sidebar on /dave, where you can search, pin, rename, fork a reply, or delete chats.',
      'Clicking Dave on the empty welcome screen triggers the Temporal Storm Easter egg. Type chill dave (levels 1–2) or sorry dave (level 3) to calm him down before hiding Dave.',
    ],
  },
  {
    route: '/',
    title: 'Pip the Newt Mascot',
    summary:
      'Pip is the small line-art newt mascot shown on Home, Review, and Progress. You can hide Pip in Settings > Appearance.',
    keywords:
      'pip newt mascot illustration show mascot hide appearance settings',
    snippets: [
      'Pip appears on Home, Review, and Progress as a small line-art illustration. Toggle Show Pip the newt in Settings > Appearance.',
      'Pip is separate from Dave: Pip is the quiet study mascot, while Dave is the Ask Dave assistant.',
    ],
  },
]
