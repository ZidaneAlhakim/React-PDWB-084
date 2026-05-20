export const networkStats = [
  { id: 1, label: "Active Connections", value: "1,204", status: "normal" },
  { id: 2, label: "Blocked Threats", value: "45", status: "warning" },
  { id: 3, label: "System Uptime", value: "99.9%", status: "good" }
];

export const recentAlerts = [
  { 
    id: 101, 
    type: "Ransomware Signature Detected", 
    source: "192.168.1.45", 
    time: "10:24 AM", 
    severity: "High" 
  },
  { 
    id: 102, 
    type: "Unauthorized Port Scan (Nmap)", 
    source: "10.0.0.12", 
    time: "09:12 AM", 
    severity: "Medium" 
  },
  { 
    id: 103, 
    type: "Multiple Failed Logins", 
    source: "External IP", 
    time: "08:45 AM", 
    severity: "Low" 
  }
];