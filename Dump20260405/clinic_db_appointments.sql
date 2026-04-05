-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: clinic_db
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Dumping data for table `appointments`
--

LOCK TABLES `appointments` WRITE;
/*!40000 ALTER TABLE `appointments` DISABLE KEYS */;
INSERT INTO `appointments` VALUES (1,2,1,'2026-03-30 05:32:00','Scheduled'),(2,8,2,'2026-04-02 11:20:00','Cancelled'),(3,7,3,'2026-01-08 13:23:00','Scheduled'),(4,3,1,'2026-03-30 23:21:00','Completed'),(5,8,7,'2026-04-04 01:23:00','Scheduled'),(6,1,6,'2025-12-31 03:50:00','Completed'),(7,11,10,'2026-04-04 15:59:00','Completed'),(8,38,14,'2026-04-04 04:03:00','Cancelled'),(9,13,32,'2026-04-04 17:04:00','Completed'),(10,26,32,'2026-07-06 00:23:00','Scheduled'),(11,50,7,'2025-12-13 12:00:00','Cancelled'),(12,24,10,'2026-02-23 12:45:00','Completed'),(13,20,31,'2024-12-23 00:09:00','Scheduled'),(14,12,13,'2026-03-05 04:00:00','Completed'),(15,5,9,'2024-02-23 05:05:00','Cancelled'),(16,14,16,'2026-02-24 16:08:00','Completed'),(17,17,19,'2025-08-05 12:12:00','Scheduled'),(18,9,50,'2024-12-04 02:04:00','Scheduled'),(19,35,4,'2026-12-14 02:05:00','Scheduled'),(20,29,24,'2026-02-24 14:56:00','Scheduled'),(21,19,19,'2026-12-13 05:23:00','Scheduled'),(22,27,21,'2025-12-05 06:00:00','Completed'),(23,30,13,'2024-05-06 09:56:00','Scheduled'),(24,49,12,'2025-06-05 07:00:00','Scheduled'),(25,15,15,'2026-12-04 16:08:00','Completed'),(26,31,6,'2025-04-25 15:08:00','Completed'),(27,12,33,'2024-12-08 14:04:00','Completed'),(28,32,21,'2025-02-25 05:00:00','Scheduled'),(29,49,11,'2025-05-06 19:08:00','Scheduled'),(30,19,50,'2026-06-05 21:08:00','Cancelled'),(31,46,24,'2025-08-25 20:06:00','Completed'),(32,1,20,'2026-09-08 04:00:00','Cancelled'),(33,39,8,'2026-07-09 09:08:00','Scheduled'),(34,22,30,'2026-02-06 09:06:00','Scheduled'),(35,26,34,'2024-08-05 07:05:00','Completed'),(36,35,13,'2025-04-25 17:07:00','Scheduled'),(37,24,22,'2025-02-04 19:07:00','Cancelled'),(38,30,8,'2026-08-08 14:22:00','Scheduled'),(39,34,26,'2025-07-05 20:07:00','Scheduled'),(40,28,1,'2026-07-06 09:08:00','Scheduled'),(41,18,10,'2026-12-07 20:07:00','Scheduled'),(42,25,10,'2026-07-09 21:09:00','Completed'),(43,43,38,'2026-08-05 20:06:00','Scheduled'),(44,31,40,'2026-02-09 20:08:00','Completed'),(45,44,30,'2026-07-06 09:08:00','Scheduled'),(46,47,52,'2026-02-05 09:06:00','Scheduled'),(47,39,17,'2026-02-07 20:07:00','Completed'),(48,33,22,'2027-02-04 08:06:00','Scheduled'),(49,38,50,'2024-08-26 17:07:00','Cancelled'),(50,49,34,'2026-06-26 10:00:00','Scheduled');
/*!40000 ALTER TABLE `appointments` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-04-05 17:18:58
