// Add or edit projects here. Each entry becomes one row in the Projects section.
//
// Fields:
//   title     Short project name
//   category  Used for the filter buttons (e.g. "Tool", "Lab", "Coursework")
//   status    Optional label such as "Completed" or "In progress"
//   summary   Two or three sentences: what it is and why you built it
//   result    Optional one-line outcome with a concrete number or finding
//   tech      List of tools or languages used
//   link      Optional URL to the code, write-up, or demo
//
// Lead with your strongest or most recent work.

const PROJECTS = [
  {
    title: "Argus",
    category: "Tool",
    status: "In progress",
    summary:
      "A personal security dashboard for Mac. It shows VPN status, open ports, devices on the network, and recent vulnerabilities from the National Vulnerability Database, along with an overall health score. It can also send Discord alerts with plain-English explanations from a local AI model.",
    result: "",
    tech: ["Python", "Flask", "JavaScript", "NVD API", "Ollama"],
    link: "",
  },
];
