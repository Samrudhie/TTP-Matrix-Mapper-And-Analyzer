export const tactics = [
  { id: "TA0001", name: "Initial Access" },
  { id: "TA0002", name: "Execution" },
  { id: "TA0003", name: "Persistence" },
  { id: "TA0004", name: "Privilege Escalation" },
  { id: "TA0005", name: "Defense Evasion" },
  { id: "TA0006", name: "Credential Access" },
  { id: "TA0007", name: "Discovery" },
  { id: "TA0008", name: "Lateral Movement" },
  { id: "TA0009", name: "Collection" },
  { id: "TA0011", name: "Command and Control" },
  { id: "TA0010", name: "Exfiltration" },
  { id: "TA0040", name: "Impact" }
];

export const techniques = [
  // Initial Access
  {
    id: "T1566", tacticId: "TA0001", name: "Phishing",
    description: "Adversaries may send phishing messages to gain access to victim systems. All forms of phishing are electronically delivered social engineering.",
    mitigations: ["Anti-virus/Anti-malware", "Network Intrusion Prevention", "User Training"],
    keywords: ["phishing", "email", "attachment", "spearphishing", "link", "social engineering", "lure"]
  },
  {
    id: "T1190", tacticId: "TA0001", name: "Exploit Public-Facing Application",
    description: "Adversaries may attempt to take advantage of a weakness in an Internet-facing computer or program using software, data, or commands in order to cause unintended or unanticipated behavior.",
    mitigations: ["Application Isolation", "Exploit Protection", "Update Software", "Vulnerability Scanning"],
    keywords: ["exploit", "cve", "vulnerability", "public-facing", "web server", "unpatched", "zero-day", "0-day"]
  },
  {
    id: "T1078", tacticId: "TA0001", name: "Valid Accounts",
    description: "Adversaries may obtain and abuse credentials of existing accounts as a means of gaining Initial Access, Persistence, Privilege Escalation, or Defense Evasion.",
    mitigations: ["Multi-factor Authentication", "Password Policies", "Privileged Account Management"],
    keywords: ["credentials", "password", "login", "stolen", "account", "compromised account", "valid credentials"]
  },
  // Execution
  {
    id: "T1059", tacticId: "TA0002", name: "Command and Scripting Interpreter",
    description: "Adversaries may abuse command and script interpreters to execute commands, scripts, or binaries.",
    mitigations: ["Execution Prevention", "Privileged Account Management", "Code Signing"],
    keywords: ["powershell", "cmd", "bash", "shell", "script", "python", "macro", "vba", "wscript", "cscript"]
  },
  {
    id: "T1204", tacticId: "TA0002", name: "User Execution",
    description: "Adversaries may rely upon specific actions by a user in order to gain execution. Users may be subjected to social engineering to get them to execute malicious payloads by, for example, opening a malicious document file or link.",
    mitigations: ["Execution Prevention", "User Training", "Restrict Web-Based Content"],
    keywords: ["clicked", "opened", "user clicked", "downloaded", "executed by user", "macro enablement"]
  },
  // Persistence
  {
    id: "T1053", tacticId: "TA0003", name: "Scheduled Task/Job",
    description: "Adversaries may abuse task scheduling functionality to facilitate initial or recurring execution of malicious code.",
    mitigations: ["Audit", "Privileged Account Management", "User Account Management"],
    keywords: ["scheduled task", "cron", "schtasks", "at", "job", "persistence"]
  },
  {
    id: "T1547", tacticId: "TA0003", name: "Boot or Logon Autostart Execution",
    description: "Adversaries may configure system settings to automatically execute a program during system boot or logon to maintain persistence or gain higher-level privileges.",
    mitigations: ["Audit", "Filter Network Traffic", "User Account Management"],
    keywords: ["registry", "run key", "startup", "boot", "logon", "autorun", "services"]
  },
  // Privilege Escalation
  {
    id: "T1068", tacticId: "TA0004", name: "Exploitation for Privilege Escalation",
    description: "Adversaries may exploit software vulnerabilities in an attempt to elevate privileges.",
    mitigations: ["Exploit Protection", "Update Software", "Vulnerability Scanning"],
    keywords: ["privilege escalation", "privesc", "root", "system", "uac bypass", "elevation", "local exploit"]
  },
  {
    id: "T1548", tacticId: "TA0004", name: "Abuse Elevation Control Mechanism",
    description: "Adversaries may circumvent mechanisms designed to control elevate privileges to gain higher-level permissions.",
    mitigations: ["User Account Management", "Operating System Configuration"],
    keywords: ["uac", "sudo", "bypass uac", "elevation", "runas"]
  },
  // Defense Evasion
  {
    id: "T1140", tacticId: "TA0005", name: "Deobfuscate/Decode Files or Information",
    description: "Adversaries may use Obfuscated Files or Information to hide artifacts of an intrusion from analysis.",
    mitigations: ["Anti-virus/Anti-malware", "Execution Prevention"],
    keywords: ["base64", "obfuscation", "encoded", "decode", "payload", "packer", "encrypted payload"]
  },
  {
    id: "T1070", tacticId: "TA0005", name: "Indicator Removal",
    description: "Adversaries may delete or modify artifacts generated within systems to remove evidence of their presence or hinder defenses.",
    mitigations: ["Audit", "File System Access Controls"],
    keywords: ["clear logs", "wevtutil", "delete evidence", "timestomp", "clean up", "cleared event logs"]
  },
  // Credential Access
  {
    id: "T1003", tacticId: "TA0006", name: "OS Credential Dumping",
    description: "Adversaries may attempt to dump credentials to obtain account login and credential material, normally in the form of a hash or a clear text password, from the operating system and software.",
    mitigations: ["Credential Access Protection", "Update Software"],
    keywords: ["mimikatz", "lsass", "dump", "hash", "ntds", "sam", "passwords", "tickets"]
  },
  {
    id: "T1110", tacticId: "TA0006", name: "Brute Force",
    description: "Adversaries may use brute force techniques to attempt access to accounts when passwords are unknown or when password hashes are obtained.",
    mitigations: ["Account Use Policies", "Multi-factor Authentication", "User Account Management"],
    keywords: ["brute force", "password spray", "dictionary", "guessing", "failed logins"]
  },
  // Discovery
  {
    id: "T1082", tacticId: "TA0007", name: "System Information Discovery",
    description: "Adversaries may attempt to get detailed information about the operating system and hardware, including version, patches, hotfixes, service packs, and architecture.",
    mitigations: ["Operating System Configuration"],
    keywords: ["systeminfo", "whoami", "discovery", "recon", "version", "architecture", "hostname"]
  },
  {
    id: "T1049", tacticId: "TA0007", name: "System Network Connections Discovery",
    description: "Adversaries may attempt to get a listing of network connections to or from the compromised system.",
    mitigations: ["Network Intrusion Prevention"],
    keywords: ["netstat", "connections", "network", "listening", "ports"]
  },
  // Lateral Movement
  {
    id: "T1021", tacticId: "TA0008", name: "Remote Services",
    description: "Adversaries may use Valid Accounts to log into a service specifically designed to accept remote connections, such as telnet, SSH, and RDP.",
    mitigations: ["Disable or Remove Feature or Program", "Multi-factor Authentication", "Network Segmentation"],
    keywords: ["rdp", "ssh", "telnet", "winrm", "smb", "remote desktop", "lateral movement"]
  },
  {
    id: "T1550", tacticId: "TA0008", name: "Use Alternate Authentication Material",
    description: "Adversaries may use alternate authentication material, such as password hashes, Kerberos tickets, and application access tokens, in order to laterally move within a network and bypass normal system access controls.",
    mitigations: ["Privileged Account Management", "User Account Management"],
    keywords: ["pass the hash", "pth", "pass the ticket", "ptt", "overpass the hash", "golden ticket"]
  },
  // Collection
  {
    id: "T1119", tacticId: "TA0009", name: "Automated Collection",
    description: "Once established within a system or network, an adversary may use automated techniques for collecting internal data.",
    mitigations: ["Encrypt Sensitive Information", "File System Access Controls"],
    keywords: ["collection", "gather", "search", "find", "automated", "script", "crawl"]
  },
  // Command and Control
  {
    id: "T1071", tacticId: "TA0011", name: "Application Layer Protocol",
    description: "Adversaries may communicate using application layer protocols to avoid detection/network filtering by blending in with existing traffic. Commands to the remote system, and often the results of those commands, will be embedded within the protocol traffic between the client and server.",
    mitigations: ["Network Intrusion Prevention", "Filter Network Traffic"],
    keywords: ["http", "https", "dns", "c2", "beacon", "command and control", "traffic", "callback"]
  },
  // Exfiltration
  {
    id: "T1041", tacticId: "TA0010", name: "Exfiltration Over C2 Channel",
    description: "Adversaries may steal data by exfiltrating it over an existing command and control channel.",
    mitigations: ["Network Intrusion Prevention", "Data Loss Prevention"],
    keywords: ["exfil", "exfiltration", "steal", "upload", "transfer", "c2 channel", "data leak"]
  },
  // Impact
  {
    id: "T1486", tacticId: "TA0040", name: "Data Encrypted for Impact",
    description: "Adversaries may encrypt data on target systems or on large numbers of systems in a network to interrupt availability to system and network resources.",
    mitigations: ["Data Backup", "Encrypt Sensitive Information"],
    keywords: ["ransomware", "encrypt", "encrypted", "decryptor", "extortion", "impact", "locked"]
  },
  {
    id: "T1489", tacticId: "TA0040", name: "Service Stop",
    description: "Adversaries may stop or disable services on a system to render those services unavailable to legitimate users.",
    mitigations: ["Operating System Configuration", "User Account Management"],
    keywords: ["stop service", "disable", "kill process", "denial of service", "unavailable"]
  }
];
