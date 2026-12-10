import 'dotenv/config.js'
/**
 * Data migration: imports all existing live OakTech Software Hub records
 * (1 admin, 5 categories, 6 service categories, 61 services, 30 software,
 * and 10 website settings) from the original SQL dump into MongoDB.
 */

const EXISTING_ADMIN = {
  username: 'owais',
  passwordHash: '$2a$10$chcnfbS35jgj6wXdWmneye02WwurerSZQP2UUe7FtZYbKd8li.fyy',
  createdAt: new Date('2026-11-24T04:41:52.000Z'),
};

const CATEGORIES = [
  'Programming & Development',
  'Database Management',
  'Graphic Designing & Multimedia',
  'Virtualization & Networking',
  'Office & Productivity',
];

const SERVICE_CATEGORIES = [
  'IT Infrastructure & Networking',
  'Server & Data Center Solutions',
  'CCTV & Security Solutions',
  'Software & Web Development',
  'IT Support & Maintenance',
  'Educational & Institutional IT Solutions',
];

const INSTALL_GUIDE =
  'Step 1: Publisher ki official website open karein.\n' +
  'Step 2: Apne operating system ke mutabiq installer download karein.\n' +
  'Step 3: Download complete hone par file ko scan karein.\n' +
  'Step 4: Setup run karein aur on-screen instructions follow karein.\n' +
  'Step 5: Installation ke baad software open karein aur updates check karein.';

const SOFTWARE_CREATED_AT = new Date('2026-11-24T04:36:18.000Z');

const SOFTWARE_ITEMS = [
  ['Database Management', 'Oracle Database', 'oracle-database', 'Enterprise relational database platform.', 'enterprise data management', 'https://www.oracle.com/in/downloads/', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Database Management', 'MongoDB', 'mongodb', 'Document-oriented NoSQL database.', 'document-based data storage', 'https://mega.nz/folder/dQcxVCTS#rMXG2MDZcBN0ArBIYGt2Sw', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Database Management', 'MySQL', 'mysql', 'Open-source relational database management system.', 'relational database applications', 'https://info.microsoft.com/ww-landing-sql-server-2025.html?lcid=en-us', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Database Management', 'SQL Server Management Studio (SSMS)', 'sql-server-management-studio-(ssms)', 'Management environment for SQL Server.', 'SQL Server administration', 'https://mega.nz/folder/dMdEQSRI#0m_yG8XHPwFpeZimttGZQQ', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Database Management', 'Microsoft SQL Server', 'microsoft-sql-server', 'Enterprise relational database platform.', 'relational database management', 'https://www.microsoft.com/en-us/evalcenter/evaluate-sql-server-2025', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Graphic Designing & Multimedia', 'Canva', 'canva', 'Template-based visual design platform.', 'online graphic design', 'https://www.canva.com/download/windows/', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Graphic Designing & Multimedia', 'Adobe After Effects', 'adobe-after-effects', 'Motion graphics and compositing application.', 'motion graphics aur visual effects', 'https://www.adobe.com/products/aftereffects/free-trial-download.html', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Graphic Designing & Multimedia', 'Adobe Premiere Pro', 'adobe-premiere-pro', 'Professional video editing application.', 'video editing', 'https://www.adobe.com/products/premiere.html', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Graphic Designing & Multimedia', 'Adobe Illustrator', 'adobe-illustrator', 'Vector graphics and illustration application.', 'vector graphic design', 'https://www.adobe.com/products/illustrator/free-trial-download.html', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Graphic Designing & Multimedia', 'Adobe Photoshop', 'adobe-photoshop', 'Raster image editing and creative design application.', 'image editing aur graphic design', 'https://www.adobe.com/products/photoshop/free-trial-download.html', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Office & Productivity', '7-Zip', '7-zip', 'File archiver and compression utility.', 'file compression aur extraction', 'https://www.win-rar.com/open-zip-file.html', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Office & Productivity', 'Adobe Acrobat Reader', 'adobe-acrobat-reader', 'PDF viewing and annotation application.', 'PDF documents read karna', 'https://get.adobe.com/reader/', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Office & Productivity', 'Microsoft Visio', 'microsoft-visio', 'Diagramming and vector graphics application.', 'diagrams aur flowcharts', 'https://www.microsoft.com/en-us/microsoft-365/visio?ocid=ORSEARCH_Bing', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Office & Productivity', 'Microsoft Project', 'microsoft-project', 'Project scheduling and management application.', 'project planning', 'https://www.microsoft.com/en-us/microsoft-365/visio?ocid=ORSEARCH_Bing', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Office & Productivity', 'Microsoft Office', 'microsoft-office', 'Productivity suite for office work.', 'documents, spreadsheets aur presentations', 'https://mega.nz/file/pIVnVZ6b#wLadneLMhu2vQnysfbUwSReaDt9jI9wCNmFVnfvALxw', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Programming & Development', 'Java JDK', 'java-jdk', 'Java Development Kit for compiling and running Java applications.', 'Java application development', 'https://www.geeksforgeeks.org/java/download-and-install-jdk-on-windows-mac-and-linux/', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Programming & Development', 'Python', 'python', 'Programming language and runtime.', 'automation, scripting aur development', 'https://www.python.org/downloads/', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Programming & Development', 'Eclipse IDE', 'eclipse-ide', 'Extensible integrated development environment.', 'Java aur dusri programming languages', 'https://www.eclipse.org/downloads/', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Programming & Development', 'XAMPP', 'xampp', 'Local web development stack including Apache, PHP and MariaDB.', 'local PHP aur MySQL development', 'https://www.apachefriends.org/download.html', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Programming & Development', 'Node.js', 'node.js', 'JavaScript runtime for backend and tooling.', 'JavaScript server-side applications', 'https://nodejs.org/en/download', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Programming & Development', 'Git', 'git', 'Distributed version control for source code.', 'version control', 'https://git-scm.com/install/', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Programming & Development', 'Android Studio', 'android-studio', 'Official IDE for Android application development.', 'Android application development', 'https://developer.android.com/studio', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Programming & Development', 'IntelliJ IDEA', 'intellij-idea', 'IDE with code assistance and project tools.', 'Java aur JVM development', 'https://www.jetbrains.com/idea/download/?section=windows', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Programming & Development', 'Microsoft Visual Studio', 'microsoft-visual-studio', 'Integrated development environment for building applications.', 'desktop, web aur application development', 'https://mega.nz/file/pMEDxJpT#ct8Elkj09GaaeqJYnrXPuoiDyQ1X8jC7P9Z_SjUsjho', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Programming & Development', 'Visual Studio Code', 'visual-studio-code', 'Lightweight source-code editor for web and application development.', 'code editing aur programming', 'https://code.visualstudio.com/download', 'https://www.youtube.com/@Softwareshub-g3p'],
  ['Virtualization & Networking', 'PuTTY', 'putty', 'SSH and terminal client.', 'remote terminal access', '', ''],
  ['Virtualization & Networking', 'WinSCP', 'winscp', 'SFTP, SCP and FTP client for file transfer.', 'secure file transfer', '', ''],
  ['Virtualization & Networking', 'Cisco Packet Tracer', 'cisco-packet-tracer', 'Network simulation and learning tool.', 'network simulation', '', ''],
  ['Virtualization & Networking', 'VMware Workstation', 'vmware-workstation', 'Desktop hypervisor for virtual machines.', 'virtualization and lab environments', '', ''],
  ['Virtualization & Networking', 'Oracle VirtualBox', 'oracle-virtualbox', 'Desktop virtualization software.', 'virtual machines chalana', '', ''],
];

const SERVICES = [
  ['CCTV & Security Solutions', 'Security System Integration', 'Integrate compatible surveillance and access-control components.'],
  ['CCTV & Security Solutions', 'Attendance Machine Installation', 'Install and configure attendance devices and related software.'],
  ['CCTV & Security Solutions', 'Biometric Access Control', 'Deploy biometric identity verification for controlled entry.'],
  ['CCTV & Security Solutions', 'Remote CCTV Monitoring', 'Set up authorized remote viewing for surveillance systems.'],
  ['CCTV & Security Solutions', 'DVR & NVR Configuration', 'Configure recording devices, storage and camera channels.'],
  ['CCTV & Security Solutions', 'IP Camera Installation', 'Deploy IP-based surveillance cameras on a network.'],
  ['CCTV & Security Solutions', 'CCTV Camera Installation', 'Install cameras with appropriate placement and coverage.'],
  ['Educational & Institutional IT Solutions', 'Institutional IT Infrastructure', 'Support institution-wide IT systems, networks and endpoints.'],
  ['Educational & Institutional IT Solutions', 'Computer Lab Networking', 'Connect lab computers and shared resources through managed networking.'],
  ['Educational & Institutional IT Solutions', 'Learning Management Systems', 'Deploy platforms for learning content, classes and assessments.'],
  ['Educational & Institutional IT Solutions', 'School & College Management Systems', 'Develop or configure management workflows for educational institutions.'],
  ['Educational & Institutional IT Solutions', 'Biometric Attendance Integration', 'Integrate biometric attendance devices with supported systems.'],
  ['Educational & Institutional IT Solutions', 'Student Attendance Systems', 'Set up student attendance tracking workflows.'],
  ['Educational & Institutional IT Solutions', 'Online Examination Systems', 'Implement online assessment workflows and supporting systems.'],
  ['Educational & Institutional IT Solutions', 'Examination Server Setup', 'Configure server infrastructure for examination environments.'],
  ['Educational & Institutional IT Solutions', 'Computer Lab Maintenance', 'Maintain lab equipment and troubleshoot operational issues.'],
  ['Educational & Institutional IT Solutions', 'Computer Lab Setup', 'Plan and deploy computer lab systems, network and software.'],
  ['IT Infrastructure & Networking', 'Multi-Branch Network Connectivity', 'Connect branch locations using suitable secure site-to-site networking.'],
  ['IT Infrastructure & Networking', 'Network Troubleshooting', 'Diagnose connectivity, performance and configuration issues across network devices.'],
  ['IT Infrastructure & Networking', 'Network Security Solutions', 'Review network exposure and apply practical controls to reduce unauthorized access.'],
  ['IT Infrastructure & Networking', 'Firewall Installation & Configuration', 'Deploy firewall policies, filtering and secure connectivity for network protection.'],
  ['IT Infrastructure & Networking', 'VLAN Configuration', 'Segment networks into logical groups to improve traffic management and access control.'],
  ['IT Infrastructure & Networking', 'Enterprise Wi-Fi Installation', 'Deploy wireless coverage with suitable access points, secure authentication and coverage planning.'],
  ['IT Infrastructure & Networking', 'Router Configuration', 'Configure routing, WAN connectivity and network access according to operational requirements.'],
  ['IT Infrastructure & Networking', 'Network Switch Configuration', 'Configure managed switches, ports, trunks and VLANs to support secure network segmentation.'],
  ['IT Infrastructure & Networking', 'Structured Cabling', 'Organize and install structured cabling for maintainable network and communications infrastructure.'],
  ['IT Infrastructure & Networking', 'LAN & WAN Network Installation', 'Design and implement wired and wide-area connectivity for reliable communication between teams and sites.'],
  ['IT Infrastructure & Networking', 'Complete IT Infrastructure Setup', 'Plan and deploy the core IT environment, including endpoint connectivity, equipment layout and network foundations.'],
  ['IT Support & Maintenance', 'IT Consultancy', 'Assess requirements and recommend practical technology options.'],
  ['IT Support & Maintenance', 'Remote Technical Support', 'Assist users remotely through authorized support sessions.'],
  ['IT Support & Maintenance', 'IT Annual Maintenance Contracts', 'Provide planned support and maintenance under an agreed service scope.'],
  ['IT Support & Maintenance', 'RAM & SSD Upgrades', 'Upgrade system memory and storage where supported.'],
  ['IT Support & Maintenance', 'Hardware Upgrades', 'Recommend and install compatible hardware upgrades.'],
  ['IT Support & Maintenance', 'System Troubleshooting', 'Identify and resolve common hardware and software problems.'],
  ['IT Support & Maintenance', 'Computer Networking', 'Set up endpoint connectivity and resolve local network issues.'],
  ['IT Support & Maintenance', 'Software Installation', 'Install and configure licensed software and essential tools.'],
  ['IT Support & Maintenance', 'Windows Installation', 'Install and configure supported Windows operating systems.'],
  ['IT Support & Maintenance', 'Computer Hardware Repair', 'Diagnose and repair supported desktop and laptop hardware issues.'],
  ['Server & Data Center Solutions', 'Data Center Infrastructure', 'Support structured rack, power, network and server infrastructure.'],
  ['Server & Data Center Solutions', 'Server Maintenance', 'Perform routine health checks, updates and troubleshooting.'],
  ['Server & Data Center Solutions', 'VMware & Hyper-V Configuration', 'Configure hypervisor platforms and virtual machine environments.'],
  ['Server & Data Center Solutions', 'Virtualization Setup', 'Build virtualized infrastructure for efficient server resource utilization.'],
  ['Server & Data Center Solutions', 'Backup Server Solutions', 'Plan and implement backup storage and recovery workflows.'],
  ['Server & Data Center Solutions', 'File Server Setup', 'Set up shared storage, permissions and access controls.'],
  ['Server & Data Center Solutions', 'DNS & DHCP Configuration', 'Configure name resolution and automated IP address assignment.'],
  ['Server & Data Center Solutions', 'Domain Controller Setup', 'Configure domain controller services for centralized authentication and policy management.'],
  ['Server & Data Center Solutions', 'Active Directory Configuration', 'Set up centralized identity, users, groups and domain-based administration.'],
  ['Server & Data Center Solutions', 'Linux Server Installation', 'Deploy Linux server environments for hosting, applications and infrastructure services.'],
  ['Server & Data Center Solutions', 'Windows Server Installation', 'Install and configure Windows Server for organizational workloads.'],
  ['Software & Web Development', 'Website Maintenance', 'Provide updates, fixes and routine website maintenance.'],
  ['Software & Web Development', 'API Integration', 'Connect applications and services through documented APIs.'],
  ['Software & Web Development', 'Database Development', 'Design database schemas, queries and data workflows.'],
  ['Software & Web Development', 'Game Development', 'Develop interactive game experiences and prototypes.'],
  ['Software & Web Development', 'Android Application Development', 'Build Android applications with user-focused functionality.'],
  ['Software & Web Development', 'Java Application Development', 'Develop Java-based applications for suitable business and learning needs.'],
  ['Software & Web Development', 'PHP & MySQL Development', 'Create database-driven web applications using PHP and MySQL.'],
  ['Software & Web Development', 'Custom Software Development', 'Build software around defined operational requirements.'],
  ['Software & Web Development', 'Business Management Systems', 'Develop systems to support business processes and reporting.'],
  ['Software & Web Development', 'E-Commerce Website Development', 'Develop online stores with product, order and customer workflows.'],
  ['Software & Web Development', 'Website Development', 'Build and maintain functional websites using suitable web technologies.'],
  ['Software & Web Development', 'Professional Website Designing', 'Create responsive website layouts aligned with the organization’s identity.'],
];

const WEBSITE_SETTINGS = [
  ['business_email', ''],
  ['facebook_url', ''],
  ['footer_text', 'Software Resources & Professional IT Solutions'],
  ['instagram_url', ''],
  ['linkedin_url', ''],
  ['office_address', ''],
  ['site_title', 'OakTech buddy'],
  ['tagline', 'Your Technology Partner – Software, Solutions & Digital Innovation.'],
  ['whatsapp_number', '0348025445'],
  ['youtube_url', ''],
];


import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { Admin, Category, ServiceCategory, Software, Service, Setting } from '../models/index.js';

await mongoose.connect(process.env.DATABASE_URL);
const adminHash = EXISTING_ADMIN.passwordHash;
await Admin.updateOne({ username: EXISTING_ADMIN.username }, {$setOnInsert: EXISTING_ADMIN}, {upsert:true});
for (const name of CATEGORIES) await Category.updateOne({name}, {$setOnInsert:{name}}, {upsert:true});
for (const name of SERVICE_CATEGORIES) await ServiceCategory.updateOne({name}, {$setOnInsert:{name}}, {upsert:true});
const cats = await Category.find().lean();
const scats = await ServiceCategory.find().lean();
const cm = new Map(cats.map(x=>[x.name,x._id]));
const sm = new Map(scats.map(x=>[x.name,x._id]));
for (const [catName,name,slug,shortDescription,purpose,downloadUrl,youtubeUrl] of SOFTWARE_ITEMS) {
  const introduction = `${name} aik software/tool hai jo ${purpose} ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.`;
  await Software.updateOne({name}, {$setOnInsert:{categoryId:cm.get(catName),name,slug,shortDescription,introduction,installationGuide:INSTALL_GUIDE,downloadUrl,youtubeUrl,logo:'',isPublished:true,createdAt:SOFTWARE_CREATED_AT}}, {upsert:true});
}
for (const [catName,title,description] of SERVICES) await Service.updateOne({title}, {$setOnInsert:{categoryId:sm.get(catName),title,description,isPublished:true}}, {upsert:true});
for (const [key,value] of WEBSITE_SETTINGS) 
  await Setting.updateOne({_id:key}, {$setOnInsert:{value}}, {upsert:true});
console.log('Seed complete. Existing admin username:', EXISTING_ADMIN.username);
await mongoose.disconnect();
