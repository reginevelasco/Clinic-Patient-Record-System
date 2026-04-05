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
-- Dumping data for table `patients`
--

LOCK TABLES `patients` WRITE;
/*!40000 ALTER TABLE `patients` DISABLE KEYS */;
INSERT INTO `patients` VALUES (1,'John','Doe','1985-05-13','555-0101','john.doe@example.com'),(2,'Jane','Smith','1990-08-22','555-0102','jane.smith@example.com'),(3,'Robert','Wilson','1975-11-30','555-0103','robert.w@example.com'),(4,'jashi','aguilar','2005-04-19','123456778781','r73259675@gmail.com'),(5,'Ludgiey','Monzales','2005-01-16','0987654321','ludg@gmail.com'),(6,'Joanna','Daming ','2005-01-04','0987654321','jnfjreb@gmail.com'),(7,'John','Daming ','2005-01-04','0987654321','john@gmail.com'),(8,'jane','jose','2006-09-12','7388385787','jane@gmail.com'),(9,'Irene','leyros','2003-12-05','76945971','irene@gmail.com'),(10,'bem','joe','1999-02-24','883764656','bem@gmail.com'),(11,'Ashly','Morales','2025-12-30','9857893246','ash@gmail.com'),(12,'mike','tan','2003-02-20','683553948','mike@gmail.com'),(13,'jashi','joe','2000-02-24','894576','jas@gmail.com'),(14,'Reg','Velasquez','1998-02-13','89346892','reg@gmail.com'),(15,'John','Dave','2002-12-01','83595905','john@gmail.com'),(16,'jashi','joe',NULL,'894576','jas@gmail.com'),(17,'Julia','Turner','1999-02-05','94599587476','Jualia@gmail.com'),(18,'Angela','Walker','2000-12-29','74758687365','angela@gmail.com'),(19,'Diannne','Skinner','2005-12-03','75756665','dianne@gmail.com'),(20,'Trevor ','Jones','2000-03-04','7q675376','Trevor@gmail.com'),(21,'Lilian','Morrison','2003-04-06','7435765476','lilian@gmail.com'),(22,'William','Gibson','1998-12-04','098766988','william@gmail.com'),(23,'Leonard','Black','2007-02-24','09876543','leonard@gmail.com'),(24,'Michael','Orden','2005-12-31','0987655','michael@gmail.com'),(25,'Elizabeth','Manning','2008-03-04','09877654','elizabeth@gmail.com'),(26,'Keith','Scott','2006-04-20','887784587','keith@gmail.com'),(27,'Ryan','Dyer','2008-03-06','734743764','ryan@gmail.com'),(28,'Wendy','wHITE','2004-02-02','874587458745','wendy@gmail.com'),(29,'Richard','Taylor','1997-02-12','09887665','richard@gmail.com'),(30,'Alexander','Peters','1990-10-28','098877','alexander@gmail.com'),(31,'Paul','Harries','1995-12-23','0976655','paul@gmail.com'),(32,'Evan','Arnold','1994-12-31','656544099','evan@gmail.com'),(33,'Max','Sutherland','1998-12-05','09887665','max@gmail.com'),(34,'Joan ','Ellion','1090-04-23','8484848874','joan@gmail.com'),(35,'Amy','Berry','1999-04-09','09988777','amy@gmail.com'),(36,'Justin','Howard','1998-12-23','09348438','justin@gmail.com'),(37,'Adrian','Sam','2000-04-30','0984585','adrian@gmail.com'),(38,'Brian','Welch','1997-02-21','0834877834','brian@gmail.com'),(39,'Ella','Lee','2000-12-04','099887776','ella@gmail.com'),(40,'Carolyn','Churchill','1978-12-04','09877655','carolyn@gmail.com'),(41,'Victor','Duncan','2000-11-11','09876655','victor@gmail.com'),(42,'Austin','Vance','2008-02-23','0923456','austin@gmail.com'),(43,'Kylie','Slater','1997-09-08','0546656','kylie@gmail.com'),(44,'Leah','Young','1999-12-13','0987766555','leah@gmail.com'),(45,'Michael','Dowd','2005-12-05','097766556','michael@gmail.com'),(46,'Pippa','Lagdon','1997-12-05','096655445','pippa@gmail.com'),(47,'Isaac','Skinner','1959-12-12','095754574','isaac@gmail.com'),(48,'Michael','Dowd','1959-03-14','09876','michael@gmail.com'),(49,'Nathalie','Vaughan','2008-12-23','09243568','nathalie@gmail.com'),(50,'Irene','Carr','1985-04-15','0953553','irenee@gmail.com');
/*!40000 ALTER TABLE `patients` ENABLE KEYS */;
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
