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
-- Dumping data for table `prescriptions`
--

LOCK TABLES `prescriptions` WRITE;
/*!40000 ALTER TABLE `prescriptions` DISABLE KEYS */;
INSERT INTO `prescriptions` VALUES (1,1,'Paracetamol','500 mg','Every 7 hours'),(2,2,'Amoxicillin','500 mg','3 times a day'),(3,6,'Ibuprofen','200 mg','Every 8 hours'),(4,4,'Cetirizine','10 mg','Once daily'),(5,6,'Vitamin C','500 mg','Once daily'),(6,7,'Metformin','500 mg','Twice daily'),(7,8,'Losartan','50 mg','Once daily'),(8,38,'Azithromycin','500 mg','Once daily (3 days)'),(9,10,'Omeprazole','20 mg','Before breakfast'),(10,32,'Atorvastatin','20 mg','Once at night'),(11,12,'Amlodipine','5 mg','Once daily'),(12,34,'Paracetamol','500 mg','Every 6 hours'),(13,29,'Vitamin D','1000 IU','Once daily'),(14,16,'Amoxicillin','500 mg','3 times a day'),(15,17,'Cetirizine','10 mg','Once daily'),(16,18,'Losartan','50 mg','Once daily'),(17,19,'Omeprazole','20 mg','Once daily'),(18,33,'Paracetamol','500 mg','Every 6 hours'),(19,21,'Ibuprofen','200 mg','Every 8 hours'),(20,22,'Azithromycin','500 mg','Once daily'),(21,23,'Metformin','500 mg','Twice daily'),(22,35,'Atorvastatin','20 mg','Once nightly'),(23,37,'Amlodipine','5 mg','Once daily'),(24,26,'Paracetamol','500 mg','Every 6 hours'),(25,43,'Losartan','50 mg','Once daily'),(26,28,'Vitamin C','500 mg','Once daily'),(27,29,'Ibuprofen','200 mg','Every 8 hours'),(28,40,'Cetirizine','10 mg','Once daily'),(29,31,'Metformin','500 mg','Twice daily'),(30,32,'Atorvastatin','20 mg','Once nightly'),(31,33,'Paracetamol','500 mg','Every 6 hours'),(32,34,'Amoxicillin','500 mg','3 times daily'),(33,35,'Losartan','50 mg','Once daily'),(34,37,'Amlodipine','5 mg','Once daily'),(35,38,'Azithromycin','500 mg','Once daily'),(36,39,'Vitamin D','1000 IU','Once daily'),(37,40,'Cetirizine','10 mg','Once daily'),(38,41,'Ibuprofen','400 mg','Every 8 hours'),(39,42,'Paracetamol','500 mg','Every 6 hours'),(40,43,'Losartan','50 mg','Once daily'),(41,44,'Amoxicillin','500 mg','3 times daily'),(42,45,'Amlodipine','5 mg','Once daily'),(43,51,'Atorvastatin','20 mg','Once nightly'),(44,52,'Cetirizine','10 mg','Once daily'),(45,14,'Ibuprofen','400 mg','Every 8 hours'),(46,36,'Omeprazole','20 mg','Before breakfast');
/*!40000 ALTER TABLE `prescriptions` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-04-05 17:18:59
