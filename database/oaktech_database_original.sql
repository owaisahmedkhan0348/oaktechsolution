CREATE DATABASE IF NOT EXISTS oaktech_software_hub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE oaktech_software_hub;
CREATE TABLE IF NOT EXISTS admins (id INT AUTO_INCREMENT PRIMARY KEY, username VARCHAR(80) NOT NULL UNIQUE, password_hash VARCHAR(255) NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS categories (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120) NOT NULL UNIQUE);
CREATE TABLE IF NOT EXISTS software (id INT AUTO_INCREMENT PRIMARY KEY, category_id INT NULL, name VARCHAR(160) NOT NULL, slug VARCHAR(190) NOT NULL, short_description TEXT, introduction MEDIUMTEXT, installation_guide MEDIUMTEXT, download_url TEXT, youtube_url TEXT, logo VARCHAR(255), is_published TINYINT(1) NOT NULL DEFAULT 1, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY(category_id) REFERENCES categories(id) ON DELETE SET NULL);
CREATE TABLE IF NOT EXISTS service_categories (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(160) NOT NULL UNIQUE);
CREATE TABLE IF NOT EXISTS services (id INT AUTO_INCREMENT PRIMARY KEY, category_id INT NULL, title VARCHAR(190) NOT NULL, description TEXT, is_published TINYINT(1) NOT NULL DEFAULT 1, FOREIGN KEY(category_id) REFERENCES service_categories(id) ON DELETE SET NULL);
CREATE TABLE IF NOT EXISTS website_settings (setting_key VARCHAR(120) PRIMARY KEY, setting_value TEXT);
CREATE TABLE IF NOT EXISTS pages (id INT AUTO_INCREMENT PRIMARY KEY, title VARCHAR(190) NOT NULL, slug VARCHAR(190) NOT NULL UNIQUE, content MEDIUMTEXT, is_published TINYINT(1) DEFAULT 1);
CREATE TABLE IF NOT EXISTS enquiries (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120) NOT NULL, email VARCHAR(190) NOT NULL, phone VARCHAR(40), service_required VARCHAR(160), message TEXT NOT NULL, status ENUM('pending','completed') DEFAULT 'pending', created_at DATETIME NOT NULL);
CREATE TABLE IF NOT EXISTS login_attempts (id INT AUTO_INCREMENT PRIMARY KEY, ip_address VARCHAR(45) NOT NULL, attempted_at DATETIME NOT NULL, INDEX(ip_address,attempted_at));

INSERT IGNORE INTO categories(name) VALUES
('Programming & Development'),('Database Management'),('Graphic Designing & Multimedia'),('Virtualization & Networking'),('Office & Productivity');
INSERT IGNORE INTO service_categories(name) VALUES
('IT Infrastructure & Networking'),('Server & Data Center Solutions'),('CCTV & Security Solutions'),('Software & Web Development'),('IT Support & Maintenance'),('Educational & Institutional IT Solutions');

INSERT INTO software(category_id,name,slug,short_description,introduction,installation_guide,download_url,youtube_url,is_published)
SELECT c.id,x.name,LOWER(REPLACE(x.name,' ','-')),x.description,
CONCAT(x.name,' aik software/tool hai jo ',x.purpose,' ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.'),
'Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.',
'', '', 1
FROM (
SELECT 'Programming & Development' cat,'Visual Studio Code' name,'code editing aur programming' purpose,'Lightweight source-code editor for web and application development.' description UNION ALL
SELECT 'Programming & Development','Microsoft Visual Studio','desktop, web aur application development','Integrated development environment for building applications.' UNION ALL
SELECT 'Programming & Development','IntelliJ IDEA','Java aur JVM development','IDE with code assistance and project tools.' UNION ALL
SELECT 'Programming & Development','Android Studio','Android application development','Official IDE for Android application development.' UNION ALL
SELECT 'Programming & Development','Git','version control','Distributed version control for source code.' UNION ALL
SELECT 'Programming & Development','Node.js','JavaScript server-side applications','JavaScript runtime for backend and tooling.' UNION ALL
SELECT 'Programming & Development','XAMPP','local PHP aur MySQL development','Local web development stack including Apache, PHP and MariaDB.' UNION ALL
SELECT 'Programming & Development','Eclipse IDE','Java aur dusri programming languages','Extensible integrated development environment.' UNION ALL
SELECT 'Programming & Development','Python','automation, scripting aur development','Programming language and runtime.' UNION ALL
SELECT 'Programming & Development','Java JDK','Java application development','Java Development Kit for compiling and running Java applications.' UNION ALL
SELECT 'Database Management','Microsoft SQL Server','relational database management','Enterprise relational database platform.' UNION ALL
SELECT 'Database Management','SQL Server Management Studio (SSMS)','SQL Server administration','Management environment for SQL Server.' UNION ALL
SELECT 'Database Management','MySQL','relational database applications','Open-source relational database management system.' UNION ALL
SELECT 'Database Management','MongoDB','document-based data storage','Document-oriented NoSQL database.' UNION ALL
SELECT 'Database Management','Oracle Database','enterprise data management','Enterprise relational database platform.' UNION ALL
SELECT 'Graphic Designing & Multimedia','Adobe Photoshop','image editing aur graphic design','Raster image editing and creative design application.' UNION ALL
SELECT 'Graphic Designing & Multimedia','Adobe Illustrator','vector graphic design','Vector graphics and illustration application.' UNION ALL
SELECT 'Graphic Designing & Multimedia','Adobe Premiere Pro','video editing','Professional video editing application.' UNION ALL
SELECT 'Graphic Designing & Multimedia','Adobe After Effects','motion graphics aur visual effects','Motion graphics and compositing application.' UNION ALL
SELECT 'Graphic Designing & Multimedia','Canva','online graphic design','Template-based visual design platform.' UNION ALL
SELECT 'Virtualization & Networking','Oracle VirtualBox','virtual machines chalana','Desktop virtualization software.' UNION ALL
SELECT 'Virtualization & Networking','VMware Workstation','virtualization and lab environments','Desktop hypervisor for virtual machines.' UNION ALL
SELECT 'Virtualization & Networking','Cisco Packet Tracer','network simulation','Network simulation and learning tool.' UNION ALL
SELECT 'Virtualization & Networking','WinSCP','secure file transfer','SFTP, SCP and FTP client for file transfer.' UNION ALL
SELECT 'Virtualization & Networking','PuTTY','remote terminal access','SSH and terminal client.' UNION ALL
SELECT 'Office & Productivity','Microsoft Office','documents, spreadsheets aur presentations','Productivity suite for office work.' UNION ALL
SELECT 'Office & Productivity','Microsoft Project','project planning','Project scheduling and management application.' UNION ALL
SELECT 'Office & Productivity','Microsoft Visio','diagrams aur flowcharts','Diagramming and vector graphics application.' UNION ALL
SELECT 'Office & Productivity','Adobe Acrobat Reader','PDF documents read karna','PDF viewing and annotation application.' UNION ALL
SELECT 'Office & Productivity','7-Zip','file compression aur extraction','File archiver and compression utility.'
) x JOIN categories c ON c.name=x.cat
WHERE NOT EXISTS (SELECT 1 FROM software s WHERE s.name=x.name);

INSERT INTO services(category_id,title,description,is_published)
SELECT c.id,x.title,x.description,1 FROM (
SELECT 'IT Infrastructure & Networking' cat,'Complete IT Infrastructure Setup' title,'Plan and deploy the core IT environment, including endpoint connectivity, equipment layout and network foundations.' description UNION ALL
SELECT 'IT Infrastructure & Networking','LAN & WAN Network Installation','Design and implement wired and wide-area connectivity for reliable communication between teams and sites.' UNION ALL
SELECT 'IT Infrastructure & Networking','Structured Cabling','Organize and install structured cabling for maintainable network and communications infrastructure.' UNION ALL
SELECT 'IT Infrastructure & Networking','Network Switch Configuration','Configure managed switches, ports, trunks and VLANs to support secure network segmentation.' UNION ALL
SELECT 'IT Infrastructure & Networking','Router Configuration','Configure routing, WAN connectivity and network access according to operational requirements.' UNION ALL
SELECT 'IT Infrastructure & Networking','Enterprise Wi-Fi Installation','Deploy wireless coverage with suitable access points, secure authentication and coverage planning.' UNION ALL
SELECT 'IT Infrastructure & Networking','VLAN Configuration','Segment networks into logical groups to improve traffic management and access control.' UNION ALL
SELECT 'IT Infrastructure & Networking','Firewall Installation & Configuration','Deploy firewall policies, filtering and secure connectivity for network protection.' UNION ALL
SELECT 'IT Infrastructure & Networking','Network Security Solutions','Review network exposure and apply practical controls to reduce unauthorized access.' UNION ALL
SELECT 'IT Infrastructure & Networking','Network Troubleshooting','Diagnose connectivity, performance and configuration issues across network devices.' UNION ALL
SELECT 'IT Infrastructure & Networking','Multi-Branch Network Connectivity','Connect branch locations using suitable secure site-to-site networking.' UNION ALL
SELECT 'Server & Data Center Solutions','Windows Server Installation','Install and configure Windows Server for organizational workloads.' UNION ALL
SELECT 'Server & Data Center Solutions','Linux Server Installation','Deploy Linux server environments for hosting, applications and infrastructure services.' UNION ALL
SELECT 'Server & Data Center Solutions','Active Directory Configuration','Set up centralized identity, users, groups and domain-based administration.' UNION ALL
SELECT 'Server & Data Center Solutions','Domain Controller Setup','Configure domain controller services for centralized authentication and policy management.' UNION ALL
SELECT 'Server & Data Center Solutions','DNS & DHCP Configuration','Configure name resolution and automated IP address assignment.' UNION ALL
SELECT 'Server & Data Center Solutions','File Server Setup','Set up shared storage, permissions and access controls.' UNION ALL
SELECT 'Server & Data Center Solutions','Backup Server Solutions','Plan and implement backup storage and recovery workflows.' UNION ALL
SELECT 'Server & Data Center Solutions','Virtualization Setup','Build virtualized infrastructure for efficient server resource utilization.' UNION ALL
SELECT 'Server & Data Center Solutions','VMware & Hyper-V Configuration','Configure hypervisor platforms and virtual machine environments.' UNION ALL
SELECT 'Server & Data Center Solutions','Server Maintenance','Perform routine health checks, updates and troubleshooting.' UNION ALL
SELECT 'Server & Data Center Solutions','Data Center Infrastructure','Support structured rack, power, network and server infrastructure.' UNION ALL
SELECT 'CCTV & Security Solutions','CCTV Camera Installation','Install cameras with appropriate placement and coverage.' UNION ALL
SELECT 'CCTV & Security Solutions','IP Camera Installation','Deploy IP-based surveillance cameras on a network.' UNION ALL
SELECT 'CCTV & Security Solutions','DVR & NVR Configuration','Configure recording devices, storage and camera channels.' UNION ALL
SELECT 'CCTV & Security Solutions','Remote CCTV Monitoring','Set up authorized remote viewing for surveillance systems.' UNION ALL
SELECT 'CCTV & Security Solutions','Biometric Access Control','Deploy biometric identity verification for controlled entry.' UNION ALL
SELECT 'CCTV & Security Solutions','Attendance Machine Installation','Install and configure attendance devices and related software.' UNION ALL
SELECT 'CCTV & Security Solutions','Security System Integration','Integrate compatible surveillance and access-control components.' UNION ALL
SELECT 'Software & Web Development','Professional Website Designing','Create responsive website layouts aligned with the organization’s identity.' UNION ALL
SELECT 'Software & Web Development','Website Development','Build and maintain functional websites using suitable web technologies.' UNION ALL
SELECT 'Software & Web Development','E-Commerce Website Development','Develop online stores with product, order and customer workflows.' UNION ALL
SELECT 'Software & Web Development','Business Management Systems','Develop systems to support business processes and reporting.' UNION ALL
SELECT 'Software & Web Development','Custom Software Development','Build software around defined operational requirements.' UNION ALL
SELECT 'Software & Web Development','PHP & MySQL Development','Create database-driven web applications using PHP and MySQL.' UNION ALL
SELECT 'Software & Web Development','Java Application Development','Develop Java-based applications for suitable business and learning needs.' UNION ALL
SELECT 'Software & Web Development','Android Application Development','Build Android applications with user-focused functionality.' UNION ALL
SELECT 'Software & Web Development','Game Development','Develop interactive game experiences and prototypes.' UNION ALL
SELECT 'Software & Web Development','Database Development','Design database schemas, queries and data workflows.' UNION ALL
SELECT 'Software & Web Development','API Integration','Connect applications and services through documented APIs.' UNION ALL
SELECT 'Software & Web Development','Website Maintenance','Provide updates, fixes and routine website maintenance.' UNION ALL
SELECT 'IT Support & Maintenance','Computer Hardware Repair','Diagnose and repair supported desktop and laptop hardware issues.' UNION ALL
SELECT 'IT Support & Maintenance','Windows Installation','Install and configure supported Windows operating systems.' UNION ALL
SELECT 'IT Support & Maintenance','Software Installation','Install and configure licensed software and essential tools.' UNION ALL
SELECT 'IT Support & Maintenance','Computer Networking','Set up endpoint connectivity and resolve local network issues.' UNION ALL
SELECT 'IT Support & Maintenance','System Troubleshooting','Identify and resolve common hardware and software problems.' UNION ALL
SELECT 'IT Support & Maintenance','Hardware Upgrades','Recommend and install compatible hardware upgrades.' UNION ALL
SELECT 'IT Support & Maintenance','RAM & SSD Upgrades','Upgrade system memory and storage where supported.' UNION ALL
SELECT 'IT Support & Maintenance','IT Annual Maintenance Contracts','Provide planned support and maintenance under an agreed service scope.' UNION ALL
SELECT 'IT Support & Maintenance','Remote Technical Support','Assist users remotely through authorized support sessions.' UNION ALL
SELECT 'IT Support & Maintenance','IT Consultancy','Assess requirements and recommend practical technology options.' UNION ALL
SELECT 'Educational & Institutional IT Solutions','Computer Lab Setup','Plan and deploy computer lab systems, network and software.' UNION ALL
SELECT 'Educational & Institutional IT Solutions','Computer Lab Maintenance','Maintain lab equipment and troubleshoot operational issues.' UNION ALL
SELECT 'Educational & Institutional IT Solutions','Examination Server Setup','Configure server infrastructure for examination environments.' UNION ALL
SELECT 'Educational & Institutional IT Solutions','Online Examination Systems','Implement online assessment workflows and supporting systems.' UNION ALL
SELECT 'Educational & Institutional IT Solutions','Student Attendance Systems','Set up student attendance tracking workflows.' UNION ALL
SELECT 'Educational & Institutional IT Solutions','Biometric Attendance Integration','Integrate biometric attendance devices with supported systems.' UNION ALL
SELECT 'Educational & Institutional IT Solutions','School & College Management Systems','Develop or configure management workflows for educational institutions.' UNION ALL
SELECT 'Educational & Institutional IT Solutions','Learning Management Systems','Deploy platforms for learning content, classes and assessments.' UNION ALL
SELECT 'Educational & Institutional IT Solutions','Computer Lab Networking','Connect lab computers and shared resources through managed networking.' UNION ALL
SELECT 'Educational & Institutional IT Solutions','Institutional IT Infrastructure','Support institution-wide IT systems, networks and endpoints.'
) x JOIN service_categories c ON c.name=x.cat
WHERE NOT EXISTS (SELECT 1 FROM services s WHERE s.title=x.title);

INSERT IGNORE INTO website_settings(setting_key,setting_value) VALUES
('site_title','OakTech Software Hub'),('tagline','Your Technology Partner – Software, Solutions & Digital Innovation.'),('footer_text','Software Resources & Professional IT Solutions');
