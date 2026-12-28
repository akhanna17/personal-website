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
//     short: "One short line that anyone can understand.",
//     problem: "",             // optional: why it matters
//     summary: "What you did. It shows under More.",
//     size: "big",             // optional: "big" or "medium", for a bigger stop
//     stat: ["90%", "what the number means"],   // optional, for big ones
//     result: "",              // optional: what came out of it
//     tech: ["Python"],        // optional
//     team: true,              // optional: says it was a team project
//     myPart: "",              // optional: your own part of a team project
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
        short: "Set up a WordPress website on a Raspberry Pi.",
        size: "medium",
        summary: "Turned a Raspberry Pi into a web server running WordPress on Apache, with RAID 1 storage that keeps a copy of the files on a second disk. Tracked down a 403 error and a port conflict to get it working.",
        tech: ["Raspberry Pi", "Apache", "WordPress", "RAID 1"],
      },
      { title: "How computers work labs", topic: "Basics", short: "Logic circuits, memory and Linux basics.", summary: "Built logic circuits in a simulator, including a flip-flop that remembers one bit. Overloaded a Raspberry Pi on purpose and watched it run out of resources in about 3 seconds. Ran Pi apps on a laptop screen over SSH.", tech: ["vmstat", "htop", "PuTTY", "X11"] },
      { title: "Python programs", topic: "Code", short: "Small tools, from a GPA average to a word counter.", summary: "An interest calculator, triangle checker, GPA average, grade reader and word-count window." },
      { title: "Database labs", topic: "Data", short: "Designed small databases and wrote queries for them.", summary: "Drew system and database diagrams, built Access databases and wrote queries." },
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
        short: "Moved a practice company from physical machines to virtual ones.",
        size: "medium",
        team: true,
        summary: "Moved a practice company from physical machines to virtual ones with shared storage.",
        tech: ["VMware ESXi", "vCenter", "vMotion", "iSCSI SAN", "Windows Server 2019", "Active Directory"],
      },
      { title: "C programs", topic: "Code", short: "A maze solver, data structures and sort-speed tests.", summary: "A maze solver, linked lists, stacks and queues, and sort-speed tests on up to 50,000 items." },
      { title: "Blood donation database", topic: "Data", short: "Designed a database for blood donations.", team: true, summary: "Designed the database and drew its diagram." },
      { title: "SQL labs", topic: "Data", short: "Pulled answers out of relational databases.", summary: "Wrote queries for relational databases." },
      { title: "Java programs", topic: "Code", short: "Small programs, including a calculator with its own window.", summary: "Includes a calculator with its own window, built in Swing." },
      { title: "Convention center booking design", topic: "Basics", short: "Designed a booking system with use cases and diagrams.", summary: "Designed a booking system on paper with use cases, sequence diagrams and activity diagrams." },
      { title: "Data projects", topic: "Data", short: "Analyzed flight, Olympics and store data in R and Python.", summary: "Worked through flight, Olympics and store data in R and Python." },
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
        short: "A web dashboard that checks a Mac for security risks and explains them in plain English.",
        size: "big",
        stat: ["5 checks", "in one dashboard"],
        problem: "The facts about a Mac's security sit in many different places and are hard to read.",
        summary: "Built a web dashboard that shows network info, open ports, devices on the Wi-Fi, newly published software vulnerabilities and a password check. Also wrote scripts that can send alerts to Discord.",
        result: "One place to look instead of five, with a local AI model that explains the findings in plain English.",
        tech: ["Python", "Flask", "scapy", "NVD data", "Ollama"],
      },
      {
        title: "Hack it, then fix it",
        topic: "Attack",
        short: "Found four ways into a practice Linux system, then fixed the holes and tested again.",
        size: "big",
        stat: ["4 ways in", "found, fixed and tested again"],
        team: true,
        problem: "A few weak settings can give an attacker control of a whole server.",
        summary: "Got into a practice Linux system four ways: an open database, SQL injection, admin rights through vim, and a weak scheduled script. Then fixed the holes and tested again.",
        result: "After the fixes, the database access, vim and scheduled-script attacks were blocked.",
        tech: ["Redis", "SQL injection", "sudo", "cron", "UFW"],
      },
      {
        title: "Digital forensics labs",
        topic: "Defense",
        short: "Examined disks, emails and phones for evidence.",
        size: "medium",
        summary:
          "Read raw disks by hand, recovered hidden data, traced email headers, and examined computer and phone evidence in a practice case.",
        tech: ["Magnet AXIOM", "FTK Imager", "Hex editors"],
      },
      {
        title: "Office network",
        topic: "Networks",
        short: "Built a small office network with separate departments and Wi-Fi.",
        size: "medium",
        team: true,
        summary: "Built a small office network with routing, separate departments, address sharing, traffic rules and Wi-Fi. It met every goal set for it.",
        tech: ["Cisco", "HP Aruba", "VyOS", "OSPF", "VLANs", "NAT", "ACLs"],
      },
      {
        title: "Cloud security labs",
        topic: "Cloud",
        short: "Set up accounts, encryption and network rules in AWS and Azure.",
        size: "medium",
        summary: "Set up users, roles, encryption keys and encrypted storage in AWS, and Windows and Ubuntu machines with network rules in Azure.",
        tech: ["AWS IAM", "KMS", "S3", "EBS", "Azure"],
      },
      {
        title: "dosutil",
        topic: "Code",
        short: "A Bash tool that runs Windows-style commands on Linux.",
        size: "medium",
        summary: "Wrote a Bash script that lets you type Windows-style commands on Linux, with file checks and overwrite protection. It ran unchanged on AlmaLinux, Rocky and Fedora containers.",
        tech: ["Bash", "Docker"],
      },
      {
        title: "Making Linux safer",
        topic: "Defense",
        short: "Scanned an Ubuntu machine, then locked it down.",
        size: "medium",
        summary: "Scanned an Ubuntu machine, removed services it did not need, set a firewall and strong password rules, and turned on file-change checking.",
        tech: ["UFW", "SSH", "AIDE", "Nmap"],
      },
      {
        title: "Attack practice lab",
        topic: "Attack",
        short: "Practiced web attacks and known exploits in a safe lab.",
        size: "medium",
        summary: "Practiced SQL injection, cross-site scripting and known exploits on machines made to be broken.",
        tech: ["Kali Linux", "Metasploit", "DVWA"],
      },
      {
        title: "Phishing and web attack labs",
        topic: "Attack",
        short: "Studied real scam emails and tested website attacks and fixes.",
        size: "medium",
        team: true,
        summary: "Studied real scam emails, compared our own judgment with AI, and tested SQL injection and its fixes on a practice site.",
      },
      {
        title: "Raspberry Pi and cloud security",
        topic: "Cloud",
        short: "Connected a Raspberry Pi to AWS using certificates.",
        size: "medium",
        summary: "Connected a Raspberry Pi to AWS with certificates and sent messages, then showed how a weak SSH password can be guessed.",
        tech: ["AWS IoT Core", "MQTT", "Hydra", "Crunch"],
      },
      {
        title: "Backup and restore scripts",
        topic: "Code",
        short: "Bash scripts for daily, weekly and monthly backups.",
        size: "medium",
        summary: "Wrote backups driven by one settings file, with daily, weekly and monthly copies.",
        tech: ["Bash"],
      },
      { title: "Linux and Windows file sharing", topic: "Networks", short: "Set up file sharing between Linux and Windows machines.", summary: "SSH, NFS, Samba and patching across Ubuntu, Rocky and Windows Server." },
      { title: "Certificates and Google sign-in", topic: "Defense", short: "Made security certificates and set up Google sign-in.", summary: "Made OpenSSL certificates and used OAuth with a Google API." },
      { title: "Testing AI chatbots", topic: "Attack", short: "Compared how two chatbots handle security questions.", summary: "Compared how two chatbots handled security questions." },
      { title: "Talk: secure messaging", topic: "Defense", short: "A team talk on running your own private chat.", team: true, summary: "Presented self-hosted chat with Matrix and Element." },
      { title: "Talk: the Poland power grid attack", topic: "Defense", short: "A talk on the December 2025 attack on a power grid.", summary: "Explained the December 2025 attack, Sandworm and DynoWiper." },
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
        short: "Built a full company network with a firewall, email and a website, then secured it.",
        size: "big",
        stat: ["2 servers", "so the website stays up if one fails"],
        team: true,
        problem: "A company needs its website and email to keep working while attackers are kept out.",
        summary: "Built the network from nothing: a firewall with separate zones, DNS, a Windows domain, email with spam filtering, a web filter, and a website on two servers behind a load balancer. Then secured it with trusted certificates, HTTPS, signed DNS, protected email and secure admin logins.",
        result: "The website stayed up when either web server failed. Outside servers could no longer send mail in the company's name.",
        tech: ["pfSense", "Active Directory", "BIND", "Exchange", "Postfix", "NGINX", "IIS", "Docker", "SPF, DKIM and DMARC"],
      },
      {
        title: "Tricking an AI model",
        topic: "Attack",
        short: "Showed that one changed word can fool an AI that reads reviews.",
        size: "big",
        stat: ["99%", "sure of the wrong answer, after one changed word"],
        team: true,
        problem: "Some companies let AI read and sort text. Small typing tricks might be enough to fool it.",
        summary: "Changed an attack script so it swaps letters for look-alikes, such as \"great\" to \"gr3at\". Then tested it on a class AI that decides whether reviews are happy or unhappy.",
        result: "One changed word flipped a happy review to negative at about 99% confidence. In a small test of ten reviews, accuracy fell from 90% to 80%. The original script had flipped none.",
        tech: ["Python", "Sentiment classifier", "LLMmap"],
      },
      {
        title: "Cloud break-in and review",
        topic: "Cloud",
        short: "Reached a private file through a leftover access token in a class cloud, then wrote the fixes.",
        size: "big",
        stat: ["25 of 36", "storage checks failed, and we explained why"],
        team: true,
        problem: "Old files and loose settings in the cloud can give strangers a way to private data.",
        summary: "In a class Azure lab, found an access token in an old deleted settings file and used it to reach a private file. Then studied the reports from two security scanners, which the instructor had run, and wrote the fixes.",
        result: "Explained why 25 of 36 storage checks failed, and what each scanner missed.",
        tech: ["Azure CLI", "Prowler reports", "ScoutSuite reports"],
      },
      {
        title: "Fraud finder",
        topic: "Data",
        short: "Flags suspicious bank payments using clear rules and machine learning.",
        size: "big",
        stat: ["90%", "of fraud caught in made-up test data, against 41% with rules alone"],
        problem: "Fixed rules catch the tricks you already know about, but they miss new ones.",
        summary: "Built a tool that scores each bank payment two ways: clear rules for known tricks, and a machine learning model that looks for unusual payments.",
        result: "On about 48,700 made-up payments it caught 90% of the fraud, and 81% of its alerts were right. Rules alone caught 41%.",
        tech: ["Python", "Isolation Forest", "Jupyter"],
      },
      {
        title: "Security testing report",
        topic: "Attack",
        short: "Scanned four lab machines and ranked the risks in a professional report.",
        size: "medium",
        team: true,
        summary: "Scanned four class lab machines, worked out what each one was running, and wrote a professional report with ranked risks and fixes.",
        tech: ["Nmap", "ADB", "Kali Linux"],
      },
      {
        title: "Fast network scanner",
        topic: "Code",
        short: "A Bash script that finds the machines and services on a network.",
        size: "medium",
        team: true,
        summary: "A script that finds live machines, checks their ports, records their services and takes pictures of their websites. Tested on a class network.",
        tech: ["Bash"],
      },
      { title: "Campus crime data", topic: "Data", short: "Analyzed 386 entries from the public police log.", summary: "Analyzed 386 entries from the public police log." },
      { title: "Bookstore project plan", topic: "Basics", short: "Compared four projects by money and fit, then planned the best one.", summary: "Compared four projects for a practice company by money and fit, picked one, and planned its tasks, people and costs." },
      { title: "Emergency management training", topic: "Basics", short: "Completed four emergency management courses.", summary: "Completed FEMA IS-100.c, IS-700.b and IS-241.c, plus AWR-187-W." },
    ],
  },
];
