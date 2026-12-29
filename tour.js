// Timey's tour of the home page. Press "Tour with Timey" and it plays one part after another.
// Timey is a computer voice.
//
// Each part has a sound recording in assets/tour, named by its number: 01.mp3, 02.mp3 and so on.
// To change a part, edit its words here and replace its sound file.
//   show: what the page scrolls to. It is an id on the page, or the title of a project.

const TOUR = [
  {
    title: "Hi, I'm Timey",
    show: "about",
    words: [
      "Hi, I'm Timey, Aryan's assistant. Yes, I'm a computer voice. Try to contain your excitement.",
      "Aryan recorded this tour first, then realized anyone could copy that voice with AI. So the recordings stayed private, and you got me. Lucky you.",
      "Aryan studies cybersecurity at Purdue, and likes breaking into systems, then fixing them. With permission. I checked.",
    ],
  },
  {
    title: "Internships",
    show: "experience",
    words: [
      "Two summer internships. At Verizon, Aryan got setting up a practice network down to one click. I respect anyone who saves time.",
      "At Comcast, Aryan built a shared library for AI prompts, then locked it down properly. A security person who does security. Shocking, I know.",
    ],
  },
  {
    title: "Secure company network",
    show: "Secure company network",
    words: [
      "Three students, sixteen machines, and one entire company network. For a company that doesn't exist. Totally normal behavior.",
      "Then they sent themselves fake emails to test it. The ones that failed both checks got blocked. Rude, but fair.",
    ],
  },
  {
    title: "AI model robustness testing",
    show: "AI model robustness testing",
    words: [
      "Aryan and a partner fooled an AI by changing one word. One. As an AI voice, I'm choosing not to take that personally.",
      "Then they wrote up how to defend against it. On behalf of robots everywhere, thanks.",
    ],
  },
  {
    title: "Cloud security review",
    show: "Cloud security review",
    words: [
      "Someone deleted a file, but left a way to get the secret inside it. Great plan.",
      "Aryan and a partner found it, got into a practice cloud, and wrote the fixes. The lesson? If a secret gets out, deleting it won't save you. Change it.",
    ],
  },
  {
    title: "Fraud detection tool",
    show: "Fraud detection tool",
    words: [
      "This one spots shady payments. Clear rules catch the old tricks, and machine learning looks for the weird ones.",
      "All the payments were made up. So no, you can't have any.",
    ],
  },
  {
    title: "Argus",
    show: "Argus, a Mac security dashboard",
    words: [
      "Argus gives a Mac a health score, then explains the problems in plain English.",
      "Plain English. From a security tool. I needed a moment, too.",
    ],
  },
  {
    title: "Linux attack and defense",
    show: "Linux attack and defense",
    words: [
      "Three people attacked a practice Linux system, then switched sides and worked on fixing it.",
      "So, basically, arguing with yourself. But productive.",
    ],
  },
  {
    title: "How it started",
    show: "school",
    words: [
      "Freshman year. Aryan turned a tiny Raspberry Pi into a web server. It broke. Naturally. So Aryan figured out why, and got it working.",
      "Aryan also overloaded one on purpose, just to see what would happen. It lasted about three seconds. Curiosity, one. Computer, zero.",
    ],
  },
  {
    title: "Say hi",
    show: "contact",
    words: [
      "Want more? The Timeline page has all 36 projects. Relax, I'm not reading them to you.",
      "Aryan graduates in May 2027, and is applying now for entry-level cybersecurity jobs. The email button is right there. Tick tock.",
    ],
  },
];
