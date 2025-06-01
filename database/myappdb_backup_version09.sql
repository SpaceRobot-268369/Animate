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
-- Table structure for table `admin_action_records`
--

DROP TABLE IF EXISTS `admin_action_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin_action_records` (
  `action_id` int NOT NULL AUTO_INCREMENT,
  `admin_user_id` char(36) NOT NULL,
  `target_user_id` char(36) NOT NULL,
  `action_type_id` int NOT NULL,
  `action_reason` text,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`action_id`),
  KEY `admin_user_id` (`admin_user_id`),
  KEY `target_user_id` (`target_user_id`),
  KEY `action_type_id` (`action_type_id`),
  CONSTRAINT `admin_action_records_ibfk_1` FOREIGN KEY (`admin_user_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `admin_action_records_ibfk_2` FOREIGN KEY (`target_user_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `admin_action_records_ibfk_3` FOREIGN KEY (`action_type_id`) REFERENCES `admin_action_types` (`action_type_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin_action_records`
--

LOCK TABLES `admin_action_records` WRITE;
/*!40000 ALTER TABLE `admin_action_records` DISABLE KEYS */;
/*!40000 ALTER TABLE `admin_action_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `admin_action_types`
--

DROP TABLE IF EXISTS `admin_action_types`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin_action_types` (
  `action_type_id` int NOT NULL AUTO_INCREMENT,
  `action_name` varchar(50) NOT NULL,
  `description` text,
  PRIMARY KEY (`action_type_id`),
  UNIQUE KEY `action_name` (`action_name`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin_action_types`
--

LOCK TABLES `admin_action_types` WRITE;
/*!40000 ALTER TABLE `admin_action_types` DISABLE KEYS */;
INSERT INTO `admin_action_types` VALUES (1,'suspend','Temporarily disable a user'),(2,'unsuspend','Restore a suspended user'),(3,'delete','Remove a user (soft delete)'),(4,'reset_password','Reset user\'s password'),(5,'edit_role','Change privilege');
/*!40000 ALTER TABLE `admin_action_types` ENABLE KEYS */;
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
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (1,'User',1,0,0,0,0,'Regular user'),(2,'Moderator',5,0,1,0,0,'Can manage content like comments'),(3,'Admin',10,1,1,1,1,'Full administrative privileges'),(7,'Owner',100,1,1,1,1,'Highest level user with full system ownership');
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
  `password` varchar(255) DEFAULT NULL,
  `description` text,
  `role_id` int NOT NULL DEFAULT '1',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `suspended_at` datetime DEFAULT NULL,
  `suspension_reason` text,
  `password_hashed` varchar(255) DEFAULT NULL,
  `signup_time` datetime DEFAULT CURRENT_TIMESTAMP,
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
INSERT INTO `users` VALUES ('07d05cdb-33b0-11f0-9c68-5600057240d6','Hanson','test11111@gmail.com','',NULL,'123','Your description has been reset by admin',1,1,NULL,NULL,'$2b$10$pKW89gID.yE/sacKtb.EKOVqt6nhcqi81be5BDKjtxVbH9LPXkGlG','2025-05-27 09:26:37'),('07f0e622-3c3c-11f0-9c68-5600057240d6','steven','admin@gmail.com','',NULL,NULL,NULL,3,1,NULL,NULL,'$2b$10$VzCGmpYHM22QYUaFr49JHOL5Gm8NbN3i8lACHwQc0WBAuvDMMEm6m','2025-05-29 03:21:37'),('15e817ca-3e08-11f0-9c68-5600057240d6','bana','bana@gmail.com','bb.jpeg',NULL,NULL,NULL,1,1,NULL,NULL,'$2b$10$W33Uuycw1smIuST1.DubyOuKgzvcDASnZu2eeeovO7w2j6LQGkPIG','2025-05-31 10:14:49'),('1dff0166-3aec-11f0-9c68-5600057240d6','testhash','testhash@gmail.com','',NULL,'ymca','Your description has been reset by admin',1,1,NULL,NULL,'$2b$10$yc9pmNHXr9UAerv/h7kore4NEQ8gcqbl67rVS0LPW0nqzGh2eTUNe','2025-05-27 11:17:03'),('240b1dd7-3b8d-11f0-9c68-5600057240d6','Ba06FIVtWXVTSXDS','asdfasd@gmail.com','default_avatar.png',NULL,'test123',NULL,1,1,NULL,NULL,'$2b$10$P1/Xk/Z2ccj5MQEYzC5RIuS/jSjqkI6b4ZBi.dK1WDrYq/3I4g1NS','2025-05-28 06:29:42'),('306a5e18-3ade-11f0-9c68-5600057240d6','steventest','a1951826@adelaide.edu.au','',NULL,'testtime','Your description has been reset by admin',1,1,NULL,NULL,'$2b$10$Y.zUupZRuH5dJBJ.7wDLnumL11icQhW4vEqw1Zbe3NKR4Bx5FapnO','2025-05-27 09:37:21'),('35c98ef4-3e02-11f0-9c68-5600057240d6','profile_avatar_Lucas','123456789@qq.com','35c98ef4-3e02-11f0-9c68-5600057240d6.JPG',NULL,NULL,'null',1,1,NULL,NULL,'$2b$10$BD7iY96PyR7Sj2zvMQ2he.I/qh8JzPC5HA9ijOXPim.fNvNeZed5u','2025-05-31 09:32:46'),('3737f109-3328-11f0-9c68-5600057240d6','animeFan01','fan01@example.com','https://example.com/avatars/fan01.png','{\"genre\": \"Action\", \"favorites\": [\"Naruto\", \"Attack on Titan\"]}','hashed_password_01','Loves action-packed anime.',1,1,NULL,NULL,'$2b$10$STSF4EdsKmgr606J1PG/e.QmPN4pqKmbPhOTUvMycHc7FeznQRFFi','2025-05-27 09:26:37'),('3738fdf0-3328-11f0-9c68-5600057240d6','sliceOfLifeGal','life.gal@example.com','https://example.com/avatars/life.png','{\"genre\": \"Slice of Life\", \"favorites\": [\"Your Lie in April\", \"Clannad\"]}','hashed_password_02','Finds joy in emotional stories.',1,1,NULL,NULL,'$2b$10$FlMjetKoTdpmdxUTYZE5rurmS4244a0FWOakqkDz2OyrKThGNVT6.','2025-05-27 09:26:37'),('37395d89-3328-11f0-9c68-5600057240d6','mechaDude','mecha.dude@example.com',NULL,'{\"genre\": \"Mecha\", \"favorites\": [\"Gundam\", \"Evangelion\"]}','hashed_password_03','Giant robots rule!',1,1,NULL,NULL,'$2b$10$7hbu5.GRXPUfmwhuMJggduvutFxA956BJkqHnuUg3bU4tE8GR43OW','2025-05-27 09:26:37'),('37396049-3328-11f0-9c68-5600057240d6','mysteryQueen','mystery.q@example.com','https://example.com/avatars/mystery.png','{\"genre\": \"Mystery\", \"favorites\": [\"Death Note\", \"Monster\"]}','hashed_password_04','Crime and deduction all the way.',1,1,NULL,NULL,'$2b$10$W9RiYHxTf3oFXJysLn9Hdu30vWL4tnrMXWWXYopaJv.Pb1XKQYSC6','2025-05-27 09:26:37'),('37396109-3328-11f0-9c68-5600057240d6','newbieChan','newbie.chan@example.com',NULL,NULL,'hashed_password_05','Just started watching anime, recommend me something!',1,1,NULL,NULL,'$2b$10$BZINVroj15ukZOovSb.rfO9MgbDqGzfwZ5qfOV6nyW7xcd4ktIteK','2025-05-27 09:26:37'),('423864b1-3341-11f0-9c68-5600057240d6','asdfadsf','3124q@gmail.com','',NULL,'1234','Your description has been reset by admin',1,1,NULL,NULL,'$2b$10$DccDovv2DpX5EjwwA6gc..9In3945RZnNERz.OjAwvQXn5i0hOmyO','2025-05-27 09:26:37'),('47eb35e5-3c62-11f0-9c68-5600057240d6','hdl_t_p','1122334455@12345.com','47eb35e5-3c62-11f0-9c68-5600057240d6.jpg',NULL,'$2b$10$TV9R6HLjpAyMWOvVHCuuG.6X8wazTIjQEWN5PFtPQ57HAuzaQRtPa','test password ',1,1,NULL,NULL,'$2b$10$bCNGUpzTT06hDF2aLCOGzePLMOyjunxCWZUguQrYhTTPElOSn1.kG','2025-05-29 07:55:25'),('4d936865-3332-11f0-9c68-5600057240d6','test','a1980096@adelaide.edu.au','',NULL,'1234','Your description has been reset by admin',1,1,NULL,NULL,'$2b$10$AauHyUEGG7oqflJiz9l7DekmybhsmayWs93nQW4dPisfDFwaNnDCq','2025-05-27 09:26:37'),('52fb907c-3dfd-11f0-9c68-5600057240d6','aaabbb','aaabbb@gmail.com','',NULL,NULL,NULL,1,1,NULL,NULL,'$2b$10$PyP4F5ljpHbCEnuSgDFnqOcXq7/p5MU7GO42pTfnd5sQwfrWDh0XC','2025-05-31 08:57:47'),('5ea226c9-3ae0-11f0-9c68-5600057240d6','testsignuptime','a1951821@adelaide.edu.au','',NULL,'test123',NULL,1,1,NULL,NULL,'$2b$10$DI95lQobrED7Y/0UWTuySOWc6gpiYi7qkbsgAy7ujyoxGWKxX8sHi','2025-05-27 09:52:58'),('611927a5-3338-11f0-9c68-5600057240d6','aisdbfiauwdf','asdf@adelaide.edu.au','',NULL,'123',NULL,1,1,NULL,NULL,'$2b$10$ELRosL/i0UMZrdwjJNTXU.x3BXRE//b4646dinbkrvz8thth.eUrq','2025-05-27 09:26:37'),('61bd2b38-3ac9-11f0-9c68-5600057240d6','st2874321','st2874321@gmail.com','https://lh3.googleusercontent.com/a/ACg8ocLyHAQ0g30vkWyO7kkCpsln8D9Yaqcxe4Cf8WQ6RH3bb8I82A=s96-c',NULL,NULL,NULL,1,0,'2025-05-28 12:56:08','Suspended by admin',NULL,'2025-05-27 09:26:37'),('62ba7c45-3e17-11f0-9c68-5600057240d6','ddd','ddd@gmail.com','bb.jpeg',NULL,NULL,NULL,1,1,NULL,NULL,'$2b$10$aJf5LgTG1NZ5zCWwq5MWZ.2nztLnB5qBzTIw2/yDO6xUYfKaLpJZ2','2025-05-31 12:04:21'),('65d2ed07-33a9-11f0-9c68-5600057240d6','sutmoeevo','sutmoeevo@gmail.com','https://lh3.googleusercontent.com/a/ACg8ocLRf2Kbl6S4TwbbbVnRe5gMjgVrHKNO4_1rkoMFXvmERJx1PjPk=s96-c',NULL,'$2b$10$P6ULErX3Z99f0kaspCqTM.cT3n1b0NTx3TFwhRctl1aeHRQYQXr7.','test-5/29/2025',3,1,NULL,NULL,'$2b$10$TO4Hh0D5YHukdVwxQ5vdD.8TpgMa93pVF4.8sDIBchboXEYVTmB66','2025-05-27 09:26:37'),('6ac49ddc-3338-11f0-9c68-5600057240d6','kKBlawu15XVpoJAM','ssasdf@adelaide.edu.au','',NULL,'123',NULL,1,1,NULL,NULL,'$2b$10$L6dY8BrB9pGsHUkZhCdTl.lXuo3qgMxCB3JdWJ6gFdG08rXZISMJS','2025-05-27 09:26:37'),('6c6fca48-339f-11f0-9c68-5600057240d6','2nBJMsNQ4lEGPtLb','9999@gmail.com','',NULL,'123',NULL,1,1,NULL,NULL,'$2b$10$33iIFqpqX9ignwx0dckRje1nSU/.ljLCqxZXrjhASI8tuziqd1H1S','2025-05-27 09:26:37'),('7790a6c0-3dfe-11f0-9c68-5600057240d6','apple','apple@gmail.com','ripe-apple-royalty-free-image-1659454396.avif',NULL,NULL,NULL,1,1,NULL,NULL,'$2b$10$5V9mFcF239.LvgigZFlB2OOo46gEXgrcisge..hr8T81pQGIANZA6','2025-05-31 09:05:58'),('7c21873b-33cf-11f0-9c68-5600057240d6','123456789','123456789@gmail.com','',NULL,'1234',NULL,1,1,NULL,NULL,'$2b$10$0I5czdkxsvx.p5XS8ZXV1OM2bqlO2WzULd4OEWJzG08cIzoMwhC/K','2025-05-27 09:26:37'),('7eaa1fd1-3341-11f0-9c68-5600057240d6','test123','test123@gmail.com','test123.jpeg',NULL,'test456',NULL,1,1,NULL,NULL,'$2b$10$CMo7h05uPgZjbvCAKJEUmu8HIY8wuvC647GonM5ZnyN8h2e3HEfKG','2025-05-27 09:26:37'),('80fde005-3338-11f0-9c68-5600057240d6','asdfasdf','asdfasdf@adelaide.edu.au','',NULL,'1234','Your description has been reset by admin',1,1,NULL,NULL,'$2b$10$WLGVxw6V9K7b3p27CD6uN.wAjxGzKcEnZT.fTsnIgGyB5JaYHCwCm','2025-05-27 09:26:37'),('81504dd2-3e0c-11f0-9c68-5600057240d6','adc','adc@gmail.com','bb.jpeg',NULL,NULL,NULL,1,1,NULL,NULL,'$2b$10$/jyuxqvTa5gmDHyZEu09xepiteQ3jYyduGnNKaTH.yeB1Wfyyp8dG','2025-05-31 10:46:27'),('8ab24217-3b8e-11f0-9c68-5600057240d6','3EwswhrVoiJkmy5l','duplicate_email_test@gmail.com','default_avatar.png',NULL,'test123',NULL,1,1,NULL,NULL,'$2b$10$adF387lDqZq2Lq/tY3fvhOI3QnAEVtCc94YRhISyDhp0fEJ3.mJCK','2025-05-28 06:39:44'),('8ac16480-3e11-11f0-9c68-5600057240d6','uuu','uuu@gmail.com','bb.jpeg',NULL,NULL,NULL,1,1,NULL,NULL,'$2b$10$Jf8L4fV7o5DEMU/f99pNEOzzsFSEAGYET1OCVlJhlt7YgVFxrTMam','2025-05-31 11:22:31'),('8fbb28bc-3e16-11f0-9c68-5600057240d6','adcd','adcd@gmail.com','bb.jpeg',NULL,NULL,NULL,1,1,NULL,NULL,'$2b$10$ShZDWeTbdslUWJytgg0/hebS3mNZDcvS8cBad37a25VGBddSOcUce','2025-05-31 11:58:27'),('989bbc28-3c3b-11f0-9c68-5600057240d6','st998814','st998814@gmail.com','https://lh3.googleusercontent.com/a/ACg8ocIcNrZ-VluebUse_RESYd76hMsWOq5FR-EAV2VT6H-6xcktF_Zaaw=s96-c',NULL,NULL,NULL,1,1,NULL,NULL,'$2b$10$EldpDylUp2KHe3muMQXFsOiABnZ12VGSKnYJuQYt/LLe2FqsTinRu','2025-05-29 03:18:30'),('9b9b422f-38a9-11f0-9c68-5600057240d6','Lucas-admin','Lucashasanidea@gmail.com','',NULL,'1234',NULL,7,1,NULL,NULL,'$2b$10$Cn1f2JDqnqkUIzvDuv6i6Ojk8HRpwrU767xy91tGTJNqMvww4uUT2','2025-05-27 09:26:37'),('9ed79894-3e14-11f0-9c68-5600057240d6','dcc','dcc@gmail.com','bb.jpeg',NULL,NULL,NULL,1,1,NULL,NULL,'$2b$10$dGUvlCue/AO4.uwvGC1SWuZJktEEPUVus9ag1r56T3n.p9ET7mBjm','2025-05-31 11:44:33'),('a94f04e1-3dff-11f0-9c68-5600057240d6','fallback','fallback@gmail.com','',NULL,NULL,NULL,1,1,NULL,NULL,'$2b$10$JiCFQRZ1Pgb7AXyH3US3R.yLRSIwiI4IDnA6pY9V3fWwEsNzeBuy6','2025-05-31 09:14:31'),('a973b8f1-3b8e-11f0-9c68-5600057240d6','DS9moF4hNVXZvcY4','add_user_test@gmail.com','default_avatar.png',NULL,'test123',NULL,1,1,NULL,NULL,'$2b$10$MgZqJShL9bRdPIwDrk0TjOkT4BbWE98BJJU9TtFUqYuCvmJhc7F1W','2025-05-28 06:40:36'),('ac4cdca6-3e0d-11f0-9c68-5600057240d6','cdc','cdc@gmail.com','',NULL,NULL,NULL,1,1,NULL,NULL,'$2b$10$YO67GQYnRN.t9cq.kDRXiubPJebufFD.alhWp3zMj8vh.Ea/XXQ0y','2025-05-31 10:54:49'),('c0786235-3339-11f0-9c68-5600057240d6','3h4t9h3pr4h9q3r4','asdkfaisdhf@adelaide.edu.au','',NULL,'1234','Your description has been reset by admin',1,1,NULL,NULL,'$2b$10$.V0nN1.asG0nlC9cv4yJXOZzHVNlJz7LM.I6Cep9jJ3qNKtpE1mL.','2025-05-27 09:26:37'),('c7edfe0b-3338-11f0-9c68-5600057240d6','asdfasdfgd','assdfdf@adelaide.edu.au','',NULL,'1234','Your description has been reset by admin',1,1,NULL,NULL,'$2b$10$yZv2B34RkMSkYP6euTDzzei2q0ADoXVXjKwAkpzOQXx9Q057LKvCu','2025-05-27 09:26:37'),('cba73ecb-3aed-11f0-9c68-5600057240d6','hashhash','hash@gmail.com','',NULL,NULL,'Your description has been reset by admin',1,1,NULL,NULL,'$2b$10$m6NEav/jwvdwtj5ncmDglut5vBg9IKrCCIIeEtGHGpPxgRMxAYCme','2025-05-27 11:29:04'),('cfcc6723-3c3c-11f0-9c68-5600057240d6','Hansoner','hansonair6666@gmail.com','',NULL,'Hanson',NULL,3,1,NULL,NULL,'$2b$10$Dz7A8U3QmtOYJBZduqpgYOJAex7h0eYVFZ1vOvCHmKeo4WB.3qT7.','2025-05-29 03:27:13'),('dd8b90a0-3b8d-11f0-9c68-5600057240d6','t7Zd19k7sSWBaGNI','asdibfiuaf@gmail.com','default_avatar.png',NULL,'test123',NULL,1,1,NULL,NULL,'$2b$10$nfpgABKQ50kHu36rCZdr8OTzT6B/H74C4.T2AubruQ9zNv38uy4EC','2025-05-28 06:34:54'),('e435bca9-33cd-11f0-9c68-5600057240d6','asduifh','111111111@gmail.com','',NULL,'1111',NULL,1,1,NULL,NULL,'$2b$10$zGxwaV1P8I7re9y.nt966eokuFoljnffmSrGVqkeIK7QlU9eDKyQ2','2025-05-27 09:26:37'),('e5dda551-3b20-11f0-9c68-5600057240d6','86ZZU2EofcT4KF0A','ts13020970267@gmail.com','https://lh3.googleusercontent.com/a/ACg8ocIgFtnPfcQsE0vEG6Cl6jKq48lRLDk9VMRw5HKx8722FAuiZoE=s96-c',NULL,NULL,'Your description has been reset by admin',1,0,'2025-05-28 18:27:38','Suspended by admin',NULL,'2025-05-27 17:34:52'),('e89fdd30-3b8d-11f0-9c68-5600057240d6','kE7yUiXdL2T4ullQ','23452345@gmail.com','default_avatar.png',NULL,'test123',NULL,1,1,NULL,NULL,'$2b$10$9SYsM5lvuP5WHOB4AcmUS.O7pVtpUsV6dFMC5hzNjlroRPv2/mQ.C','2025-05-28 06:35:12'),('f5cbf4ce-3337-11f0-9c68-5600057240d6','Lucas Tao','bingzhi.tao@student.adelaide.edu.au','',NULL,'test','Your description has been reset by admin',1,1,NULL,NULL,'$2b$10$qFDoQI3npcLpgde82UpfKeeMIY5ivpFGxRhR6I2n1xcXCz3Vl8FUi','2025-05-27 09:26:37'),('f9edb790-3ae0-11f0-9c68-5600057240d6','testsignuptime2','a1313131@adelaide.edu.au','',NULL,'test123',NULL,1,1,NULL,NULL,'$2b$10$n0F3pg7iggd5N4xrNu22XONB//DoNfJv2y9zib.OKLswC3VWrzS9K','2025-05-27 09:57:18'),('fb422369-3e16-11f0-9c68-5600057240d6','ed','ed@gmail.com','bb.jpeg',NULL,NULL,NULL,1,1,NULL,NULL,'$2b$10$92J.mYR9hZInESZoevVVi.tgu9gTpxRSOo6tkS4fgZJnOJO7N.M..','2025-05-31 12:01:27'),('fbe42390-3e17-11f0-9c68-5600057240d6','dsc','dsc@gmail.com','bb.jpeg',NULL,NULL,NULL,1,1,NULL,NULL,'$2b$10$y8gYJAlBjFCSpB7RC8MH3OWmiJIUoZ7zwGX5LaQ4hCFDVZ8RSaBmO','2025-05-31 12:08:37');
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

-- Dump completed on 2025-06-01 11:06:05
