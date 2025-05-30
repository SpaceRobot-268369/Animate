-- MySQL dump 10.13  Distrib 8.0.42, for Linux (x86_64)
--
-- Host: localhost    Database: myappdb
-- ------------------------------------------------------
-- Server version	8.0.42-0ubuntu0.24.10.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `Anime`
--

DROP TABLE IF EXISTS `Anime`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Anime` (
  `note_id` char(36) NOT NULL DEFAULT (uuid()),
  `user_id` char(36) DEFAULT NULL,
  `anime_id` varchar(50) DEFAULT NULL,
  `note_content` text,
  `rating` int DEFAULT NULL,
  `tags` text,
  PRIMARY KEY (`note_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `Anime_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Anime`
--

LOCK TABLES `Anime` WRITE;
/*!40000 ALTER TABLE `Anime` DISABLE KEYS */;
/*!40000 ALTER TABLE `Anime` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `AnimeRoles`
--

DROP TABLE IF EXISTS `AnimeRoles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `AnimeRoles` (
  `quote_id` char(36) NOT NULL DEFAULT (uuid()),
  `user_id` char(36) DEFAULT NULL,
  `quote_text` text,
  `character` varchar(100) DEFAULT NULL,
  `anime_title` varchar(100) DEFAULT NULL,
  `custom_bg_image` text,
  PRIMARY KEY (`quote_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `AnimeRoles_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `AnimeRoles`
--

LOCK TABLES `AnimeRoles` WRITE;
/*!40000 ALTER TABLE `AnimeRoles` DISABLE KEYS */;
/*!40000 ALTER TABLE `AnimeRoles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `Comments`
--

DROP TABLE IF EXISTS `Comments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `Comments` (
  `comment_id` char(36) NOT NULL DEFAULT (uuid()),
  `user_id` char(36) DEFAULT NULL,
  `note_id` char(36) DEFAULT NULL,
  `parent_id` char(36) DEFAULT NULL,
  `comment_text` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`comment_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `Comments_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `Comments`
--

LOCK TABLES `Comments` WRITE;
/*!40000 ALTER TABLE `Comments` DISABLE KEYS */;
/*!40000 ALTER TABLE `Comments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `FriendsFollowing`
--

DROP TABLE IF EXISTS `FriendsFollowing`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `FriendsFollowing` (
  `FF_id` char(36) NOT NULL DEFAULT (uuid()),
  `user_id` char(36) DEFAULT NULL,
  `friend_id` char(36) DEFAULT NULL,
  `status` varchar(20) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`FF_id`),
  KEY `user_id` (`user_id`),
  KEY `friend_id` (`friend_id`),
  CONSTRAINT `FriendsFollowing_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `FriendsFollowing_ibfk_2` FOREIGN KEY (`friend_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `FriendsFollowing`
--

LOCK TABLES `FriendsFollowing` WRITE;
/*!40000 ALTER TABLE `FriendsFollowing` DISABLE KEYS */;
/*!40000 ALTER TABLE `FriendsFollowing` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `commentLikes`
--

DROP TABLE IF EXISTS `commentLikes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `commentLikes` (
  `like_id` char(36) NOT NULL DEFAULT (uuid()),
  `comment_id` char(36) DEFAULT NULL,
  `user_id` char(36) DEFAULT NULL,
  `liked_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`like_id`),
  KEY `comment_id` (`comment_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `commentLikes_ibfk_1` FOREIGN KEY (`comment_id`) REFERENCES `Comments` (`comment_id`),
  CONSTRAINT `commentLikes_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `commentLikes`
--

LOCK TABLES `commentLikes` WRITE;
/*!40000 ALTER TABLE `commentLikes` DISABLE KEYS */;
/*!40000 ALTER TABLE `commentLikes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `role_id` int NOT NULL AUTO_INCREMENT,
  `role_name` varchar(50) NOT NULL,
  `level` int NOT NULL DEFAULT '1',
  `can_manage_users` tinyint(1) NOT NULL DEFAULT '0',
  `can_manage_content` tinyint(1) NOT NULL DEFAULT '0',
  `can_access_admin_panel` tinyint(1) NOT NULL DEFAULT '0',
  `can_manage_roles` tinyint(1) NOT NULL DEFAULT '0',
  `description` text,
  PRIMARY KEY (`role_id`),
  UNIQUE KEY `role_name` (`role_name`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (1,'User',1,0,0,0,0,'Regular user'),(2,'Moderator',5,0,1,0,0,'Can manage content like comments'),(3,'Admin',10,1,1,1,1,'Full administrative privileges');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `user_id` char(36) NOT NULL DEFAULT (uuid()),
  `username` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `avatar` text,
  `anime_preference` json DEFAULT NULL,
  `password` text NOT NULL,
  `description` text,
  `role_id` int NOT NULL DEFAULT '1',
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `email` (`email`),
  KEY `fk_role_id` (`role_id`),
  CONSTRAINT `fk_role_id` FOREIGN KEY (`role_id`) REFERENCES `roles` (`role_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES ('07d05cdb-33b0-11f0-9c68-5600057240d6','Hanson','test11111@gmail.com','',NULL,'123',NULL,1),('3737f109-3328-11f0-9c68-5600057240d6','animeFan01','fan01@example.com','https://example.com/avatars/fan01.png','{\"genre\": \"Action\", \"favorites\": [\"Naruto\", \"Attack on Titan\"]}','hashed_password_01','Loves action-packed anime.',1),('3738fdf0-3328-11f0-9c68-5600057240d6','sliceOfLifeGal','life.gal@example.com','https://example.com/avatars/life.png','{\"genre\": \"Slice of Life\", \"favorites\": [\"Your Lie in April\", \"Clannad\"]}','hashed_password_02','Finds joy in emotional stories.',1),('37395d89-3328-11f0-9c68-5600057240d6','mechaDude','mecha.dude@example.com',NULL,'{\"genre\": \"Mecha\", \"favorites\": [\"Gundam\", \"Evangelion\"]}','hashed_password_03','Giant robots rule!',1),('37396049-3328-11f0-9c68-5600057240d6','mysteryQueen','mystery.q@example.com','https://example.com/avatars/mystery.png','{\"genre\": \"Mystery\", \"favorites\": [\"Death Note\", \"Monster\"]}','hashed_password_04','Crime and deduction all the way.',1),('37396109-3328-11f0-9c68-5600057240d6','newbieChan','newbie.chan@example.com',NULL,NULL,'hashed_password_05','Just started watching anime, recommend me something!',1),('423864b1-3341-11f0-9c68-5600057240d6','asdfadsf','3124q@gmail.com','',NULL,'1234',NULL,1),('4d936865-3332-11f0-9c68-5600057240d6','test','a1980096@adelaide.edu.au','',NULL,'1234',NULL,1),('611927a5-3338-11f0-9c68-5600057240d6','aisdbfiauwdf','asdf@adelaide.edu.au','',NULL,'123',NULL,1),('65d2ed07-33a9-11f0-9c68-5600057240d6','hdl_changetest','sutmoeevo@gmail.com','/uploads/Avatar/1747553132392.jpg',NULL,'1234567890','tc',1),('6ac49ddc-3338-11f0-9c68-5600057240d6','asdwdf','ssasdf@adelaide.edu.au','',NULL,'123',NULL,1),('6c6fca48-339f-11f0-9c68-5600057240d6','adsjfg','9999@gmail.com','',NULL,'123',NULL,1),('7c21873b-33cf-11f0-9c68-5600057240d6','123456789','123456789@gmail.com','',NULL,'1234',NULL,1),('7eaa1fd1-3341-11f0-9c68-5600057240d6','test123','test123@gmail.com','test123.jpeg',NULL,'test456',NULL,1),('80fde005-3338-11f0-9c68-5600057240d6','asdfasdf','asdfasdf@adelaide.edu.au','',NULL,'1234',NULL,1),('c0786235-3339-11f0-9c68-5600057240d6','3h4t9h3pr4h9q3r4','asdkfaisdhf@adelaide.edu.au','',NULL,'1234',NULL,1),('c7edfe0b-3338-11f0-9c68-5600057240d6','asdfasdfgd','assdfdf@adelaide.edu.au','',NULL,'1234',NULL,1),('e435bca9-33cd-11f0-9c68-5600057240d6','asduifh','111111111@gmail.com','',NULL,'1111',NULL,1),('f5cbf4ce-3337-11f0-9c68-5600057240d6','Lucas Tao','bingzhi.tao@student.adelaide.edu.au','',NULL,'test',NULL,1);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-05-24 14:04:19
