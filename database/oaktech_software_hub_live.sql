/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19  Distrib 10.11.19-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: oaktech_software_hub
-- ------------------------------------------------------
-- Server version	10.11.19-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `_prisma_migrations`
--

DROP TABLE IF EXISTS `_prisma_migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) NOT NULL,
  `checksum` varchar(64) NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) NOT NULL,
  `logs` text DEFAULT NULL,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `applied_steps_count` int(10) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `_prisma_migrations`
--

LOCK TABLES `_prisma_migrations` WRITE;
/*!40000 ALTER TABLE `_prisma_migrations` DISABLE KEYS */;
INSERT INTO `_prisma_migrations` VALUES
('16194f66-f1f6-40ca-8bc5-f17712b917a0','41f93cffb4744725accd8c5fc1841843ea1f8582adb3df62eda3e7e626939fb6','2026-12-08 05:18:21.310','0001_init','',NULL,'2026-12-08 05:18:21.310',0);
/*!40000 ALTER TABLE `_prisma_migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `admins` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(80) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES
(1,'owais','$2a$10$chcnfbS35jgj6wXdWmneye02WwurerSZQP2UUe7FtZYbKd8li.fyy','2026-11-24 04:41:52');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(120) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES
(2,'Database Management'),
(3,'Graphic Designing & Multimedia'),
(5,'Office & Productivity'),
(1,'Programming & Development'),
(4,'Virtualization & Networking');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `enquiries`
--

DROP TABLE IF EXISTS `enquiries`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `enquiries` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(120) NOT NULL,
  `email` varchar(190) NOT NULL,
  `phone` varchar(40) DEFAULT NULL,
  `service_required` varchar(160) DEFAULT NULL,
  `message` text NOT NULL,
  `status` enum('pending','completed') DEFAULT 'pending',
  `created_at` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `enquiries`
--

LOCK TABLES `enquiries` WRITE;
/*!40000 ALTER TABLE `enquiries` DISABLE KEYS */;
/*!40000 ALTER TABLE `enquiries` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `login_attempts`
--

DROP TABLE IF EXISTS `login_attempts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `login_attempts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `ip_address` varchar(45) NOT NULL,
  `attempted_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `ip_address` (`ip_address`,`attempted_at`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `login_attempts`
--

LOCK TABLES `login_attempts` WRITE;
/*!40000 ALTER TABLE `login_attempts` DISABLE KEYS */;
/*!40000 ALTER TABLE `login_attempts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pages`
--

DROP TABLE IF EXISTS `pages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `pages` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(190) NOT NULL,
  `slug` varchar(190) NOT NULL,
  `content` mediumtext DEFAULT NULL,
  `is_published` tinyint(1) DEFAULT 1,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pages`
--

LOCK TABLES `pages` WRITE;
/*!40000 ALTER TABLE `pages` DISABLE KEYS */;
/*!40000 ALTER TABLE `pages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `service_categories`
--

DROP TABLE IF EXISTS `service_categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `service_categories` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(160) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `service_categories`
--

LOCK TABLES `service_categories` WRITE;
/*!40000 ALTER TABLE `service_categories` DISABLE KEYS */;
INSERT INTO `service_categories` VALUES
(3,'CCTV & Security Solutions'),
(6,'Educational & Institutional IT Solutions'),
(1,'IT Infrastructure & Networking'),
(5,'IT Support & Maintenance'),
(2,'Server & Data Center Solutions'),
(4,'Software & Web Development');
/*!40000 ALTER TABLE `service_categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `services`
--

DROP TABLE IF EXISTS `services`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `services` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category_id` int(11) DEFAULT NULL,
  `title` varchar(190) NOT NULL,
  `description` text DEFAULT NULL,
  `is_published` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  KEY `category_id` (`category_id`),
  CONSTRAINT `services_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `service_categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=64 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `services`
--

LOCK TABLES `services` WRITE;
/*!40000 ALTER TABLE `services` DISABLE KEYS */;
INSERT INTO `services` VALUES
(1,3,'Security System Integration','Integrate compatible surveillance and access-control components.',1),
(2,3,'Attendance Machine Installation','Install and configure attendance devices and related software.',1),
(3,3,'Biometric Access Control','Deploy biometric identity verification for controlled entry.',1),
(4,3,'Remote CCTV Monitoring','Set up authorized remote viewing for surveillance systems.',1),
(5,3,'DVR & NVR Configuration','Configure recording devices, storage and camera channels.',1),
(6,3,'IP Camera Installation','Deploy IP-based surveillance cameras on a network.',1),
(7,3,'CCTV Camera Installation','Install cameras with appropriate placement and coverage.',1),
(8,6,'Institutional IT Infrastructure','Support institution-wide IT systems, networks and endpoints.',1),
(9,6,'Computer Lab Networking','Connect lab computers and shared resources through managed networking.',1),
(10,6,'Learning Management Systems','Deploy platforms for learning content, classes and assessments.',1),
(11,6,'School & College Management Systems','Develop or configure management workflows for educational institutions.',1),
(12,6,'Biometric Attendance Integration','Integrate biometric attendance devices with supported systems.',1),
(13,6,'Student Attendance Systems','Set up student attendance tracking workflows.',1),
(14,6,'Online Examination Systems','Implement online assessment workflows and supporting systems.',1),
(15,6,'Examination Server Setup','Configure server infrastructure for examination environments.',1),
(16,6,'Computer Lab Maintenance','Maintain lab equipment and troubleshoot operational issues.',1),
(17,6,'Computer Lab Setup','Plan and deploy computer lab systems, network and software.',1),
(18,1,'Multi-Branch Network Connectivity','Connect branch locations using suitable secure site-to-site networking.',1),
(19,1,'Network Troubleshooting','Diagnose connectivity, performance and configuration issues across network devices.',1),
(20,1,'Network Security Solutions','Review network exposure and apply practical controls to reduce unauthorized access.',1),
(21,1,'Firewall Installation & Configuration','Deploy firewall policies, filtering and secure connectivity for network protection.',1),
(22,1,'VLAN Configuration','Segment networks into logical groups to improve traffic management and access control.',1),
(23,1,'Enterprise Wi-Fi Installation','Deploy wireless coverage with suitable access points, secure authentication and coverage planning.',1),
(24,1,'Router Configuration','Configure routing, WAN connectivity and network access according to operational requirements.',1),
(25,1,'Network Switch Configuration','Configure managed switches, ports, trunks and VLANs to support secure network segmentation.',1),
(26,1,'Structured Cabling','Organize and install structured cabling for maintainable network and communications infrastructure.',1),
(27,1,'LAN & WAN Network Installation','Design and implement wired and wide-area connectivity for reliable communication between teams and sites.',1),
(28,1,'Complete IT Infrastructure Setup','Plan and deploy the core IT environment, including endpoint connectivity, equipment layout and network foundations.',1),
(29,5,'IT Consultancy','Assess requirements and recommend practical technology options.',1),
(30,5,'Remote Technical Support','Assist users remotely through authorized support sessions.',1),
(31,5,'IT Annual Maintenance Contracts','Provide planned support and maintenance under an agreed service scope.',1),
(32,5,'RAM & SSD Upgrades','Upgrade system memory and storage where supported.',1),
(33,5,'Hardware Upgrades','Recommend and install compatible hardware upgrades.',1),
(34,5,'System Troubleshooting','Identify and resolve common hardware and software problems.',1),
(35,5,'Computer Networking','Set up endpoint connectivity and resolve local network issues.',1),
(36,5,'Software Installation','Install and configure licensed software and essential tools.',1),
(37,5,'Windows Installation','Install and configure supported Windows operating systems.',1),
(38,5,'Computer Hardware Repair','Diagnose and repair supported desktop and laptop hardware issues.',1),
(39,2,'Data Center Infrastructure','Support structured rack, power, network and server infrastructure.',1),
(40,2,'Server Maintenance','Perform routine health checks, updates and troubleshooting.',1),
(41,2,'VMware & Hyper-V Configuration','Configure hypervisor platforms and virtual machine environments.',1),
(42,2,'Virtualization Setup','Build virtualized infrastructure for efficient server resource utilization.',1),
(43,2,'Backup Server Solutions','Plan and implement backup storage and recovery workflows.',1),
(44,2,'File Server Setup','Set up shared storage, permissions and access controls.',1),
(45,2,'DNS & DHCP Configuration','Configure name resolution and automated IP address assignment.',1),
(46,2,'Domain Controller Setup','Configure domain controller services for centralized authentication and policy management.',1),
(47,2,'Active Directory Configuration','Set up centralized identity, users, groups and domain-based administration.',1),
(48,2,'Linux Server Installation','Deploy Linux server environments for hosting, applications and infrastructure services.',1),
(49,2,'Windows Server Installation','Install and configure Windows Server for organizational workloads.',1),
(50,4,'Website Maintenance','Provide updates, fixes and routine website maintenance.',1),
(51,4,'API Integration','Connect applications and services through documented APIs.',1),
(52,4,'Database Development','Design database schemas, queries and data workflows.',1),
(53,4,'Game Development','Develop interactive game experiences and prototypes.',1),
(54,4,'Android Application Development','Build Android applications with user-focused functionality.',1),
(55,4,'Java Application Development','Develop Java-based applications for suitable business and learning needs.',1),
(56,4,'PHP & MySQL Development','Create database-driven web applications using PHP and MySQL.',1),
(57,4,'Custom Software Development','Build software around defined operational requirements.',1),
(58,4,'Business Management Systems','Develop systems to support business processes and reporting.',1),
(59,4,'E-Commerce Website Development','Develop online stores with product, order and customer workflows.',1),
(60,4,'Website Development','Build and maintain functional websites using suitable web technologies.',1),
(61,4,'Professional Website Designing','Create responsive website layouts aligned with the organization’s identity.',1);
/*!40000 ALTER TABLE `services` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `software`
--

DROP TABLE IF EXISTS `software`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `software` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category_id` int(11) DEFAULT NULL,
  `name` varchar(160) NOT NULL,
  `slug` varchar(190) NOT NULL,
  `short_description` text DEFAULT NULL,
  `introduction` mediumtext DEFAULT NULL,
  `installation_guide` mediumtext DEFAULT NULL,
  `download_url` text DEFAULT NULL,
  `youtube_url` text DEFAULT NULL,
  `logo` varchar(255) DEFAULT NULL,
  `is_published` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `category_id` (`category_id`),
  CONSTRAINT `software_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=33 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `software`
--

LOCK TABLES `software` WRITE;
/*!40000 ALTER TABLE `software` DISABLE KEYS */;
INSERT INTO `software` VALUES
(1,2,'Oracle Database','oracle-database','Enterprise relational database platform.','Oracle Database aik software/tool hai jo enterprise data management ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://www.oracle.com/in/downloads/','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(2,2,'MongoDB','mongodb','Document-oriented NoSQL database.','MongoDB aik software/tool hai jo document-based data storage ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://mega.nz/folder/dQcxVCTS#rMXG2MDZcBN0ArBIYGt2Sw','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(3,2,'MySQL','mysql','Open-source relational database management system.','MySQL aik software/tool hai jo relational database applications ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://info.microsoft.com/ww-landing-sql-server-2025.html?lcid=en-us','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(4,2,'SQL Server Management Studio (SSMS)','sql-server-management-studio-(ssms)','Management environment for SQL Server.','SQL Server Management Studio (SSMS) aik software/tool hai jo SQL Server administration ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://mega.nz/folder/dMdEQSRI#0m_yG8XHPwFpeZimttGZQQ','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(5,2,'Microsoft SQL Server','microsoft-sql-server','Enterprise relational database platform.','Microsoft SQL Server aik software/tool hai jo relational database management ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://www.microsoft.com/en-us/evalcenter/evaluate-sql-server-2025','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(6,3,'Canva','canva','Template-based visual design platform.','Canva aik software/tool hai jo online graphic design ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://www.canva.com/download/windows/','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(7,3,'Adobe After Effects','adobe-after-effects','Motion graphics and compositing application.','Adobe After Effects aik software/tool hai jo motion graphics aur visual effects ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://www.adobe.com/products/aftereffects/free-trial-download.html','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(8,3,'Adobe Premiere Pro','adobe-premiere-pro','Professional video editing application.','Adobe Premiere Pro aik software/tool hai jo video editing ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://www.adobe.com/products/premiere.html','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(9,3,'Adobe Illustrator','adobe-illustrator','Vector graphics and illustration application.','Adobe Illustrator aik software/tool hai jo vector graphic design ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://www.adobe.com/products/illustrator/free-trial-download.html','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(10,3,'Adobe Photoshop','adobe-photoshop','Raster image editing and creative design application.','Adobe Photoshop aik software/tool hai jo image editing aur graphic design ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://www.adobe.com/products/photoshop/free-trial-download.html','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(11,5,'7-Zip','7-zip','File archiver and compression utility.','7-Zip aik software/tool hai jo file compression aur extraction ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://www.win-rar.com/open-zip-file.html','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(12,5,'Adobe Acrobat Reader','adobe-acrobat-reader','PDF viewing and annotation application.','Adobe Acrobat Reader aik software/tool hai jo PDF documents read karna ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://get.adobe.com/reader/','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(13,5,'Microsoft Visio','microsoft-visio','Diagramming and vector graphics application.','Microsoft Visio aik software/tool hai jo diagrams aur flowcharts ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://www.microsoft.com/en-us/microsoft-365/visio?ocid=ORSEARCH_Bing','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(14,5,'Microsoft Project','microsoft-project','Project scheduling and management application.','Microsoft Project aik software/tool hai jo project planning ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://www.microsoft.com/en-us/microsoft-365/visio?ocid=ORSEARCH_Bing','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(15,5,'Microsoft Office','microsoft-office','Productivity suite for office work.','Microsoft Office aik software/tool hai jo documents, spreadsheets aur presentations ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://mega.nz/file/pIVnVZ6b#wLadneLMhu2vQnysfbUwSReaDt9jI9wCNmFVnfvALxw','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(16,1,'Java JDK','java-jdk','Java Development Kit for compiling and running Java applications.','Java JDK aik software/tool hai jo Java application development ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://www.geeksforgeeks.org/java/download-and-install-jdk-on-windows-mac-and-linux/','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(17,1,'Python','python','Programming language and runtime.','Python aik software/tool hai jo automation, scripting aur development ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://www.python.org/downloads/','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(18,1,'Eclipse IDE','eclipse-ide','Extensible integrated development environment.','Eclipse IDE aik software/tool hai jo Java aur dusri programming languages ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://www.eclipse.org/downloads/','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(19,1,'XAMPP','xampp','Local web development stack including Apache, PHP and MariaDB.','XAMPP aik software/tool hai jo local PHP aur MySQL development ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://www.apachefriends.org/download.html','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(20,1,'Node.js','node.js','JavaScript runtime for backend and tooling.','Node.js aik software/tool hai jo JavaScript server-side applications ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://nodejs.org/en/download','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(21,1,'Git','git','Distributed version control for source code.','Git aik software/tool hai jo version control ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://git-scm.com/install/','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(22,1,'Android Studio','android-studio','Official IDE for Android application development.','Android Studio aik software/tool hai jo Android application development ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://developer.android.com/studio','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(23,1,'IntelliJ IDEA','intellij-idea','IDE with code assistance and project tools.','IntelliJ IDEA aik software/tool hai jo Java aur JVM development ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://www.jetbrains.com/idea/download/?section=windows','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(24,1,'Microsoft Visual Studio','microsoft-visual-studio','Integrated development environment for building applications.','Microsoft Visual Studio aik software/tool hai jo desktop, web aur application development ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://mega.nz/file/pMEDxJpT#ct8Elkj09GaaeqJYnrXPuoiDyQ1X8jC7P9Z_SjUsjho','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(25,1,'Visual Studio Code','visual-studio-code','Lightweight source-code editor for web and application development.','Visual Studio Code aik software/tool hai jo code editing aur programming ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','https://code.visualstudio.com/download','https://www.youtube.com/@Softwareshub-g3p',NULL,1,'2026-11-24 04:36:18'),
(26,4,'PuTTY','putty','SSH and terminal client.','PuTTY aik software/tool hai jo remote terminal access ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','','',NULL,1,'2026-11-24 04:36:18'),
(27,4,'WinSCP','winscp','SFTP, SCP and FTP client for file transfer.','WinSCP aik software/tool hai jo secure file transfer ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','','',NULL,1,'2026-11-24 04:36:18'),
(28,4,'Cisco Packet Tracer','cisco-packet-tracer','Network simulation and learning tool.','Cisco Packet Tracer aik software/tool hai jo network simulation ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','','',NULL,1,'2026-11-24 04:36:18'),
(29,4,'VMware Workstation','vmware-workstation','Desktop hypervisor for virtual machines.','VMware Workstation aik software/tool hai jo virtualization and lab environments ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','','',NULL,1,'2026-11-24 04:36:18'),
(30,4,'Oracle VirtualBox','oracle-virtualbox','Desktop virtualization software.','Oracle VirtualBox aik software/tool hai jo virtual machines chalana ke liye use hota hai. Iske features aur istemal aapke project aur skill level ke mutabiq madadgar ho sakte hain. Students isay learning aur practical projects ke liye, jabke professionals development aur daily workflows ke liye use karte hain.','Step 1: Publisher ki official website open karein.\\nStep 2: Apne operating system ke mutabiq installer download karein.\\nStep 3: Download complete hone par file ko scan karein.\\nStep 4: Setup run karein aur on-screen instructions follow karein.\\nStep 5: Installation ke baad software open karein aur updates check karein.','','',NULL,1,'2026-11-24 04:36:18');
/*!40000 ALTER TABLE `software` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `website_settings`
--

DROP TABLE IF EXISTS `website_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `website_settings` (
  `setting_key` varchar(120) NOT NULL,
  `setting_value` text DEFAULT NULL,
  PRIMARY KEY (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `website_settings`
--

LOCK TABLES `website_settings` WRITE;
/*!40000 ALTER TABLE `website_settings` DISABLE KEYS */;
INSERT INTO `website_settings` VALUES
('business_email',''),
('facebook_url',''),
('footer_text','Software Resources & Professional IT Solutions'),
('instagram_url',''),
('linkedin_url',''),
('office_address',''),
('site_title','OakTech buddy'),
('tagline','Your Technology Partner – Software, Solutions & Digital Innovation.'),
('whatsapp_number','0348025445'),
('youtube_url','');
/*!40000 ALTER TABLE `website_settings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'oaktech_software_hub'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-08 10:30:46
