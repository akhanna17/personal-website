// This is the only file you need to change to add your work.
//
// Each school year has a list called "projects". Each project becomes one
// stop on the subway map. Big and medium ones also get a card on the
// home page.
//
// To add one, copy this between the [ ] of the right year:
//
//   {
//     title: "Project name",
//     topic: "Networks",       // Networks, Attack, Defense, Cloud, Code, Data or Basics
//     summary: "What it is and what you did.",
//     size: "big",             // optional: "big" or "medium", for a bigger stop
//     stat: ["90%", "what the number means"],   // optional, for big ones
//     result: "",              // optional: what came out of it
//     tech: ["Python"],        // optional
//     team: true,              // optional: says it was a team project
//     link: "",                // optional: web address of the code or demo
//   },

const YEARS = [
  {
    id: "freshman",
    name: "Freshman",
    title: "Freshman year",
    projects: [
      {
        title: "Raspberry Pi web server",
        topic: "Networks",
        size: "medium",
        summary: "Turned a Raspberry Pi into a web server running WordPress. Fixed a \"403 Forbidden\" error and a port clash to get it working.",
        tech: ["Raspberry Pi", "Apache", "WordPress"],
      },
      { title: "How computers work labs", topic: "Basics", summary: "Logic circuits, binary and hex, memory overload on a Raspberry Pi, Linux files, and remote windows over SSH." },
      { title: "Python programs", topic: "Code", summary: "An interest calculator, triangle checker, GPA average, grade reader and word-count window." },
      { title: "Database labs", topic: "Data", summary: "Drew system and database diagrams, built Access databases and wrote queries." },
    ],
  },
  {
    id: "sophomore",
    name: "Sophomore",
    title: "Sophomore year",
    projects: [
      {
        title: "Company network on virtual machines",
        topic: "Networks",
        size: "medium",
        team: true,
        summary: "Moved a practice company from physical machines to virtual ones with shared storage.",
        tech: ["VMware ESXi", "vCenter", "vMotion", "iSCSI SAN", "Windows Server 2019", "Active Directory"],
      },
      { title: "C programs", topic: "Code", summary: "A maze solver, linked lists, stacks and queues, and sort-speed tests on up to 50,000 items." },
      { title: "Blood donation database", topic: "Data", team: true, summary: "Designed the database and drew its diagram." },
      { title: "SQL labs", topic: "Data", summary: "Wrote queries for relational databases." },
      { title: "Java programs", topic: "Code", summary: "Includes a calculator with its own window, built in Swing." },
      { title: "Convention center booking design", topic: "Basics", summary: "Designed a booking system on paper with use cases, sequence diagrams and activity diagrams." },
      { title: "Data projects", topic: "Data", summary: "Worked through flight, Olympics and store data in R and Python." },
    ],
  },
  {
    id: "junior",
    name: "Junior",
    title: "Junior year",
    projects: [
      {
        title: "Argus, a Mac security dashboard",
        topic: "Defense",
        size: "big",
        stat: ["5 checks", "in one place, from open ports to passwords"],
        summary:
          "Built a web dashboard that brings a Mac's security into one place: network info, open ports, devices on the Wi-Fi, newly published software vulnerabilities and a password check. A local AI model explains the findings in plain English, and scripts can send alerts to Discord.",
        tech: ["Python", "Flask", "scapy", "NVD data", "Ollama"],
      },
      {
        title: "Hack it, then fix it",
        topic: "Attack",
        size: "big",
        stat: ["4 ways", "into a practice system, then fixed and tested again"],
        team: true,
        summary:
          "Broke into a practice Linux system four ways: an open database, SQL injection, admin rights through vim, and a weak scheduled script. Then fixed the holes and tested again.",
        result: "After the fixes, the database access, vim and scheduled-script attacks were blocked.",
        tech: ["Redis", "SQL injection", "sudo", "cron", "UFW"],
      },
      {
        title: "Digital forensics labs",
        topic: "Defense",
        size: "medium",
        summary:
          "Read raw disks by hand, recovered hidden data, traced email headers, and examined computer and phone evidence in a practice case.",
        tech: ["Magnet AXIOM", "FTK Imager", "Hex editors"],
      },
      {
        title: "Office network",
        topic: "Networks",
        size: "medium",
        team: true,
        summary: "Built a small office network with routing, separate departments, address sharing, traffic rules and Wi-Fi. It met every goal set for it.",
        tech: ["Cisco", "HP Aruba", "VyOS", "OSPF", "VLANs", "NAT", "ACLs"],
      },
      {
        title: "Cloud security labs",
        topic: "Cloud",
        size: "medium",
        summary: "Set up users, roles, encryption keys and encrypted storage in AWS, and Windows and Ubuntu machines with network rules in Azure.",
        tech: ["AWS IAM", "KMS", "S3", "EBS", "Azure"],
      },
      {
        title: "dosutil",
        topic: "Code",
        size: "medium",
        summary: "Wrote a Bash script that lets you type Windows-style commands on Linux, with file checks and overwrite protection. It ran unchanged on AlmaLinux, Rocky and Fedora containers.",
        tech: ["Bash", "Docker"],
      },
      {
        title: "Making Linux safer",
        topic: "Defense",
        size: "medium",
        summary: "Scanned an Ubuntu machine, removed services it did not need, set a firewall and strong password rules, and turned on file-change checking.",
        tech: ["UFW", "SSH", "AIDE", "Nmap"],
      },
      {
        title: "Attack practice lab",
        topic: "Attack",
        size: "medium",
        summary: "Practiced SQL injection, cross-site scripting and known exploits on machines made to be broken.",
        tech: ["Kali Linux", "Metasploit", "DVWA"],
      },
      {
        title: "Phishing and web attack labs",
        topic: "Attack",
        size: "medium",
        team: true,
        summary: "Studied real scam emails, compared our own judgment with AI, and tested SQL injection and its fixes on a practice site.",
      },
      {
        title: "Raspberry Pi and cloud security",
        topic: "Cloud",
        size: "medium",
        summary: "Connected a Raspberry Pi to AWS with certificates and sent messages, then showed how a weak SSH password can be guessed.",
        tech: ["AWS IoT Core", "MQTT", "Hydra", "Crunch"],
      },
      {
        title: "Backup and restore scripts",
        topic: "Code",
        size: "medium",
        summary: "Wrote backups driven by one settings file, with daily, weekly and monthly copies.",
        tech: ["Bash"],
      },
      { title: "Linux and Windows file sharing", topic: "Networks", summary: "SSH, NFS, Samba and patching across Ubuntu, Rocky and Windows Server." },
      { title: "Certificates and Google sign-in", topic: "Defense", summary: "Made OpenSSL certificates and used OAuth with a Google API." },
      { title: "Testing AI chatbots", topic: "Attack", summary: "Compared how two chatbots handled security questions." },
      { title: "Talk: secure messaging", topic: "Defense", team: true, summary: "Presented self-hosted chat with Matrix and Element." },
      { title: "Talk: the Poland power grid attack", topic: "Defense", summary: "Explained the December 2025 attack, Sandworm and DynoWiper." },
    ],
  },
  {
    id: "senior",
    name: "Senior",
    title: "Senior year, first semester",
    projects: [
      {
        title: "Secure company network, built from zero",
        topic: "Networks",
        size: "big",
        stat: ["2 servers", "share the website, so it stays up when either one fails"],
        team: true,
        summary:
          "Built a full network for a practice company: a firewall with separate zones, DNS, a Windows domain, email with spam filtering, a web filter, and a website on two servers behind a load balancer. Then locked it down with trusted certificates, HTTPS, signed DNS, protected email and secure admin logins.",
        result: "Outside servers could no longer send mail in the company's name.",
        tech: ["pfSense", "Active Directory", "BIND", "Exchange", "Postfix", "NGINX", "IIS", "Docker", "SPF, DKIM and DMARC"],
      },
      {
        title: "Tricking an AI model",
        topic: "Attack",
        size: "big",
        stat: ["99%", "sure of the wrong answer, after \"great\" became \"gr3at\""],
        team: true,
        summary:
          "Changed an attack script so it swaps letters for look-alikes, then tested it on a class AI that decides whether reviews are happy or unhappy.",
        result: "One changed word flipped a happy review to negative at about 99% confidence. In a small test of ten reviews, accuracy fell from 90% to 80%.",
        tech: ["Python", "Sentiment classifier", "LLMmap"],
      },
      {
        title: "Cloud break-in and review",
        topic: "Cloud",
        size: "big",
        stat: ["25 of 36", "storage checks failed, and we explained why"],
        team: true,
        summary:
          "In a class Azure lab, found an access token in an old deleted settings file and used it to reach a private file. Then analyzed the reports from two security scanners and wrote the fixes.",
        result: "Also showed what each scanner missed.",
        tech: ["Azure CLI", "Prowler reports", "ScoutSuite reports"],
      },
      {
        title: "Fraud finder",
        topic: "Data",
        size: "big",
        stat: ["90%", "of the fraud caught in about 48,700 made-up payments"],
        summary: "Scores bank payments two ways: clear rules for known tricks, plus a machine learning model for new ones.",
        result: "Precision was 81%. Rules alone caught only 41% of the fraud.",
        tech: ["Python", "Isolation Forest", "Jupyter"],
      },
      {
        title: "Security testing report",
        topic: "Attack",
        size: "medium",
        team: true,
        summary: "Scanned four class lab machines, worked out what each one was running, and wrote a professional report with ranked risks and fixes.",
        tech: ["Nmap", "ADB", "Kali Linux"],
      },
      {
        title: "Fast network scanner",
        topic: "Code",
        size: "medium",
        team: true,
        summary: "A script that finds live machines, checks their ports, records their services and takes pictures of their websites. Tested on a class network.",
        tech: ["Bash"],
      },
      { title: "Campus crime data", topic: "Data", summary: "Analyzed 386 entries from the public police log." },
      { title: "Bookstore project plan", topic: "Basics", summary: "Compared four projects for a practice company by money and fit, picked one, and planned its tasks, people and costs." },
      { title: "Emergency management training", topic: "Basics", summary: "Completed FEMA IS-100.c, IS-700.b and IS-241.c, plus AWR-187-W." },
    ],
  },
];
