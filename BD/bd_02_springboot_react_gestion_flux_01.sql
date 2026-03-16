-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : jeu. 12 mars 2026 à 19:38
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `bd_02_springboot_react_gestion_flux_01`
--

-- --------------------------------------------------------

--
-- Structure de la table `audit_flux`
--

CREATE TABLE `audit_flux` (
  `id` bigint(20) NOT NULL,
  `action` varchar(20) NOT NULL,
  `action_date` datetime(6) DEFAULT NULL,
  `field_name` varchar(100) DEFAULT NULL,
  `flux_id` bigint(20) NOT NULL,
  `new_value` text DEFAULT NULL,
  `old_value` text DEFAULT NULL,
  `user_id` bigint(20) NOT NULL,
  `username` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `audit_flux`
--

INSERT INTO `audit_flux` (`id`, `action`, `action_date`, `field_name`, `flux_id`, `new_value`, `old_value`, `user_id`, `username`) VALUES
(1, 'CREATE', '2026-01-27 03:28:39.000000', NULL, 3, NULL, NULL, 1, 'admin'),
(2, 'UPDATE', '2026-01-28 00:05:39.000000', NULL, 3, NULL, NULL, 1, 'admin'),
(3, 'UPDATE', '2026-01-28 00:05:59.000000', NULL, 3, NULL, NULL, 1, 'admin'),
(4, 'UPDATE', '2026-01-28 01:34:13.000000', NULL, 3, NULL, NULL, 1, 'admin'),
(5, 'UPDATE', '2026-01-28 01:34:42.000000', NULL, 3, NULL, NULL, 1, 'admin'),
(6, 'CREATE', '2026-01-29 01:17:24.000000', NULL, 4, NULL, NULL, 1, 'admin'),
(7, 'CREATE', '2026-01-29 01:58:02.000000', NULL, 5, NULL, NULL, 1, 'admin'),
(8, 'CREATE', '2026-01-31 02:00:13.000000', NULL, 6, NULL, NULL, 9, 'user1'),
(9, 'CREATE', '2026-01-31 02:01:14.000000', NULL, 7, NULL, NULL, 9, 'user1'),
(10, 'CREATE', '2026-02-12 00:15:26.000000', NULL, 8, NULL, NULL, 1, 'admin'),
(11, 'CREATE', '2026-02-12 00:16:25.000000', NULL, 9, NULL, NULL, 1, 'admin'),
(12, 'CREATE', '2026-02-12 00:17:41.000000', NULL, 10, NULL, NULL, 9, 'user1'),
(13, 'CREATE', '2026-02-12 00:19:04.000000', NULL, 11, NULL, NULL, 9, 'user1'),
(14, 'CREATE', '2026-02-12 00:19:41.000000', NULL, 12, NULL, NULL, 9, 'user1'),
(15, 'CREATE', '2026-03-09 00:27:47.000000', NULL, 13, NULL, NULL, 9, 'user1'),
(16, 'UPDATE', '2026-03-09 00:36:52.000000', NULL, 13, NULL, NULL, 9, 'user1'),
(17, 'CREATE', '2026-03-09 10:34:01.000000', NULL, 14, NULL, NULL, 9, 'user1'),
(18, 'CREATE', '2026-03-09 12:00:28.000000', NULL, 15, NULL, NULL, 12, 'ahgueye'),
(19, 'CREATE', '2026-03-09 12:01:29.000000', NULL, 16, NULL, NULL, 12, 'ahgueye'),
(20, 'CREATE', '2026-03-09 23:30:20.000000', NULL, 17, NULL, NULL, 5, 'mdiatta'),
(21, 'UPDATE', '2026-03-09 23:30:34.000000', NULL, 17, NULL, NULL, 5, 'mdiatta'),
(22, 'CREATE', '2026-03-10 01:00:15.000000', NULL, 18, NULL, NULL, 1, 'admin'),
(23, 'CREATE', '2026-03-12 17:42:23.000000', NULL, 19, NULL, NULL, 5, 'mdiatta'),
(24, 'CREATE', '2026-03-12 17:43:16.000000', NULL, 20, NULL, NULL, 5, 'mdiatta'),
(25, 'CREATE', '2026-03-12 17:44:03.000000', NULL, 21, NULL, NULL, 5, 'mdiatta');

-- --------------------------------------------------------

--
-- Structure de la table `audit_logs`
--

CREATE TABLE `audit_logs` (
  `id` bigint(20) NOT NULL,
  `action` varchar(255) DEFAULT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `details` varchar(100) DEFAULT NULL,
  `ip_address` varchar(20) NOT NULL,
  `username` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `audit_logs`
--

INSERT INTO `audit_logs` (`id`, `action`, `created_at`, `details`, `ip_address`, `username`) VALUES
(1, 'LOGIN_SUCCESS', '2026-01-23 01:19:36.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(2, 'LOGIN_SUCCESS', '2026-01-23 01:27:27.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(3, 'LOGIN_SUCCESS', '2026-01-23 22:56:57.000000', NULL, '127.0.0.1', 'user1'),
(4, 'LOGIN_SUCCESS', '2026-01-23 23:03:36.000000', NULL, '127.0.0.1', 'admin'),
(5, 'LOGIN_SUCCESS', '2026-01-23 23:03:50.000000', NULL, '127.0.0.1', 'user1'),
(6, 'LOGIN_SUCCESS', '2026-01-24 00:34:37.000000', NULL, '127.0.0.1', 'admin'),
(7, 'LOGIN_SUCCESS', '2026-01-24 00:54:58.000000', NULL, '127.0.0.1', 'admin'),
(8, 'LOGIN_SUCCESS', '2026-01-24 00:55:09.000000', NULL, '127.0.0.1', 'user1'),
(9, 'LOGIN_SUCCESS', '2026-01-24 09:36:43.000000', NULL, '127.0.0.1', 'ysane'),
(10, 'LOGIN_SUCCESS', '2026-01-24 09:37:38.000000', NULL, '127.0.0.1', 'admin'),
(11, 'LOGIN_SUCCESS', '2026-01-24 09:40:38.000000', NULL, '127.0.0.1', 'ysane'),
(12, 'LOGIN_SUCCESS', '2026-01-24 10:11:15.000000', NULL, '127.0.0.1', 'admin'),
(13, 'LOGIN_SUCCESS', '2026-01-24 10:14:22.000000', NULL, '127.0.0.1', 'abeye'),
(14, 'LOGIN_SUCCESS', '2026-01-24 10:16:45.000000', NULL, '127.0.0.1', 'admin'),
(15, 'LOGIN_SUCCESS', '2026-01-24 10:17:16.000000', NULL, '127.0.0.1', 'admin'),
(16, 'LOGIN_SUCCESS', '2026-01-24 10:22:11.000000', NULL, '127.0.0.1', 'admin'),
(17, 'LOGIN_SUCCESS', '2026-01-24 23:26:48.000000', NULL, '127.0.0.1', 'user1'),
(18, 'LOGIN_SUCCESS', '2026-01-24 23:28:42.000000', NULL, '127.0.0.1', 'admin'),
(19, 'LOGIN_SUCCESS', '2026-01-24 23:47:50.000000', NULL, '127.0.0.1', 'admin'),
(20, 'LOGIN_SUCCESS', '2026-01-25 00:31:42.000000', NULL, '127.0.0.1', 'admin'),
(21, 'LOGIN_SUCCESS', '2026-01-25 00:44:50.000000', NULL, '127.0.0.1', 'admin'),
(22, 'LOGIN_SUCCESS', '2026-01-25 01:11:16.000000', NULL, '127.0.0.1', 'user1'),
(23, 'LOGIN_SUCCESS', '2026-01-25 01:12:16.000000', NULL, '127.0.0.1', 'user1'),
(24, 'LOGIN_SUCCESS', '2026-01-25 01:14:03.000000', NULL, '127.0.0.1', 'user1'),
(25, 'LOGIN_SUCCESS', '2026-01-25 01:15:02.000000', NULL, '127.0.0.1', 'abeye'),
(26, 'LOGIN_SUCCESS', '2026-01-25 01:17:26.000000', NULL, '127.0.0.1', 'user1'),
(27, 'LOGIN_SUCCESS', '2026-01-25 01:23:05.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(28, 'LOGIN_SUCCESS', '2026-01-25 01:45:00.000000', NULL, '127.0.0.1', 'admin'),
(29, 'LOGIN_SUCCESS', '2026-01-25 02:15:32.000000', NULL, '127.0.0.1', 'admin'),
(30, 'LOGIN_SUCCESS', '2026-01-25 02:23:00.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(31, 'LOGIN_SUCCESS', '2026-01-25 02:24:11.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(32, 'LOGIN_SUCCESS', '2026-01-25 02:26:19.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(33, 'LOGIN_SUCCESS', '2026-01-25 02:27:47.000000', NULL, '127.0.0.1', 'admin'),
(34, 'LOGIN_SUCCESS', '2026-01-25 02:48:54.000000', NULL, '127.0.0.1', 'admin'),
(35, 'LOGIN_SUCCESS', '2026-01-25 03:06:41.000000', NULL, '127.0.0.1', 'abeye'),
(36, 'LOGIN_SUCCESS', '2026-01-25 03:07:48.000000', NULL, '127.0.0.1', 'user1'),
(37, 'LOGIN_SUCCESS', '2026-01-25 03:18:35.000000', NULL, '127.0.0.1', 'ctthiouf'),
(38, 'LOGIN_SUCCESS', '2026-01-26 00:38:24.000000', NULL, '127.0.0.1', 'admin'),
(39, 'LOGIN_SUCCESS', '2026-01-26 01:05:29.000000', NULL, '127.0.0.1', 'ctthiouf'),
(40, 'LOGIN_SUCCESS', '2026-01-26 02:02:31.000000', NULL, '127.0.0.1', 'admin'),
(41, 'LOGIN_SUCCESS', '2026-01-26 02:03:12.000000', NULL, '127.0.0.1', 'user1'),
(42, 'LOGIN_SUCCESS', '2026-01-26 02:04:12.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(43, 'LOGIN_SUCCESS', '2026-01-26 02:15:02.000000', NULL, '127.0.0.1', 'admin'),
(44, 'LOGIN_SUCCESS', '2026-01-26 02:18:20.000000', NULL, '0:0:0:0:0:0:0:1', 'user1'),
(45, 'LOGIN_SUCCESS', '2026-01-26 02:32:20.000000', NULL, '127.0.0.1', 'admin'),
(46, 'LOGIN_SUCCESS', '2026-01-26 02:32:58.000000', NULL, '127.0.0.1', 'user1'),
(47, 'LOGIN_SUCCESS', '2026-01-26 03:03:02.000000', NULL, '127.0.0.1', 'user1'),
(48, 'LOGIN_SUCCESS', '2026-01-26 03:05:14.000000', NULL, '127.0.0.1', 'admin'),
(49, 'LOGIN_SUCCESS', '2026-01-26 03:08:16.000000', NULL, '127.0.0.1', 'user1'),
(50, 'LOGIN_SUCCESS', '2026-01-26 03:12:08.000000', NULL, '127.0.0.1', 'user1'),
(51, 'LOGIN_SUCCESS', '2026-01-26 03:13:58.000000', NULL, '127.0.0.1', 'ctthiouf'),
(52, 'LOGIN_SUCCESS', '2026-01-26 03:14:22.000000', NULL, '127.0.0.1', 'admin'),
(53, 'LOGIN_SUCCESS', '2026-01-26 03:18:59.000000', NULL, '127.0.0.1', 'admin'),
(54, 'LOGIN_SUCCESS', '2026-01-26 03:20:52.000000', NULL, '127.0.0.1', 'user1'),
(55, 'LOGIN_SUCCESS', '2026-01-26 03:21:28.000000', NULL, '0:0:0:0:0:0:0:1', 'user1'),
(56, 'LOGIN_SUCCESS', '2026-01-27 00:55:17.000000', NULL, '127.0.0.1', 'admin'),
(57, 'LOGIN_SUCCESS', '2026-01-27 01:00:14.000000', NULL, '127.0.0.1', 'admin'),
(58, 'LOGIN_SUCCESS', '2026-01-27 01:09:06.000000', NULL, '127.0.0.1', 'user1'),
(59, 'LOGIN_SUCCESS', '2026-01-27 01:27:57.000000', NULL, '127.0.0.1', 'admin'),
(60, 'LOGIN_SUCCESS', '2026-01-27 01:59:08.000000', NULL, '127.0.0.1', 'admin'),
(61, 'LOGIN_SUCCESS', '2026-01-27 02:06:48.000000', NULL, '127.0.0.1', 'admin'),
(62, 'LOGIN_SUCCESS', '2026-01-27 02:16:21.000000', NULL, '127.0.0.1', 'admin'),
(63, 'LOGIN_SUCCESS', '2026-01-27 02:31:53.000000', NULL, '127.0.0.1', 'admin'),
(64, 'LOGIN_SUCCESS', '2026-01-27 03:20:50.000000', NULL, '127.0.0.1', 'admin'),
(65, 'LOGIN_SUCCESS', '2026-01-27 03:28:11.000000', NULL, '127.0.0.1', 'admin'),
(66, 'LOGIN_SUCCESS', '2026-01-27 03:35:27.000000', NULL, '127.0.0.1', 'admin'),
(67, 'LOGIN_SUCCESS', '2026-01-27 23:40:11.000000', NULL, '127.0.0.1', 'user1'),
(68, 'LOGIN_SUCCESS', '2026-01-27 23:59:43.000000', NULL, '127.0.0.1', 'admin'),
(69, 'LOGIN_SUCCESS', '2026-01-28 00:29:12.000000', NULL, '127.0.0.1', 'admin'),
(70, 'LOGIN_SUCCESS', '2026-01-28 00:44:22.000000', NULL, '127.0.0.1', 'admin'),
(71, 'LOGIN_SUCCESS', '2026-01-28 01:14:38.000000', NULL, '127.0.0.1', 'admin'),
(72, 'LOGIN_SUCCESS', '2026-01-28 01:17:28.000000', NULL, '127.0.0.1', 'admin'),
(73, 'LOGIN_SUCCESS', '2026-01-28 01:18:21.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(74, 'LOGIN_SUCCESS', '2026-01-28 01:23:21.000000', NULL, '127.0.0.1', 'admin'),
(75, 'LOGIN_SUCCESS', '2026-01-29 00:58:02.000000', NULL, '127.0.0.1', 'admin'),
(76, 'LOGIN_SUCCESS', '2026-01-29 01:16:42.000000', NULL, '127.0.0.1', 'admin'),
(77, 'LOGIN_SUCCESS', '2026-01-29 02:09:09.000000', NULL, '0:0:0:0:0:0:0:1', 'user1'),
(78, 'LOGIN_SUCCESS', '2026-01-29 02:17:21.000000', NULL, '127.0.0.1', 'admin'),
(79, 'LOGIN_SUCCESS', '2026-01-30 00:12:30.000000', NULL, '127.0.0.1', 'admin'),
(80, 'LOGIN_SUCCESS', '2026-01-30 00:42:36.000000', NULL, '127.0.0.1', 'admin'),
(81, 'LOGIN_SUCCESS', '2026-01-30 00:43:43.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(82, 'LOGIN_SUCCESS', '2026-01-30 19:08:34.000000', NULL, '127.0.0.1', 'user1'),
(83, 'LOGIN_SUCCESS', '2026-01-30 19:11:57.000000', NULL, '127.0.0.1', 'ctthiouf'),
(84, 'LOGIN_SUCCESS', '2026-01-30 19:12:56.000000', NULL, '127.0.0.1', 'admin'),
(85, 'LOGIN_SUCCESS', '2026-01-30 19:20:19.000000', NULL, '127.0.0.1', 'admin'),
(86, 'LOGIN_SUCCESS', '2026-01-30 20:10:13.000000', NULL, '127.0.0.1', 'admin'),
(87, 'LOGIN_SUCCESS', '2026-01-30 20:25:03.000000', NULL, '127.0.0.1', 'admin'),
(88, 'LOGIN_SUCCESS', '2026-01-30 20:32:12.000000', NULL, '127.0.0.1', 'admin'),
(89, 'LOGIN_SUCCESS', '2026-01-30 23:23:26.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(90, 'LOGIN_SUCCESS', '2026-01-31 00:12:30.000000', NULL, '127.0.0.1', 'admin'),
(91, 'LOGIN_SUCCESS', '2026-01-31 00:28:11.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(92, 'LOGIN_SUCCESS', '2026-01-31 00:30:34.000000', NULL, '127.0.0.1', 'admin'),
(93, 'LOGIN_SUCCESS', '2026-01-31 00:44:44.000000', NULL, '127.0.0.1', 'admin'),
(94, 'LOGIN_SUCCESS', '2026-01-31 01:05:31.000000', NULL, '127.0.0.1', 'admin'),
(95, 'LOGIN_SUCCESS', '2026-01-31 01:21:53.000000', NULL, '127.0.0.1', 'user1'),
(96, 'LOGIN_SUCCESS', '2026-01-31 01:22:28.000000', NULL, '127.0.0.1', 'ctthiouf'),
(97, 'LOGIN_SUCCESS', '2026-01-31 01:23:02.000000', NULL, '127.0.0.1', 'admin'),
(98, 'LOGIN_SUCCESS', '2026-01-31 01:37:13.000000', NULL, '127.0.0.1', 'ctthiouf'),
(99, 'LOGIN_SUCCESS', '2026-01-31 01:47:18.000000', NULL, '127.0.0.1', 'user1'),
(100, 'LOGIN_SUCCESS', '2026-01-31 01:58:23.000000', NULL, '127.0.0.1', 'user1'),
(101, 'LOGIN_SUCCESS', '2026-01-31 02:15:03.000000', NULL, '127.0.0.1', 'user1'),
(102, 'LOGIN_SUCCESS', '2026-01-31 02:25:42.000000', NULL, '127.0.0.1', 'user1'),
(103, 'LOGIN_SUCCESS', '2026-01-31 02:31:02.000000', NULL, '127.0.0.1', 'user1'),
(104, 'LOGIN_SUCCESS', '2026-01-31 23:55:09.000000', NULL, '127.0.0.1', 'user1'),
(105, 'LOGIN_SUCCESS', '2026-02-01 00:05:45.000000', NULL, '127.0.0.1', 'admin'),
(106, 'LOGIN_SUCCESS', '2026-02-01 00:08:13.000000', NULL, '0:0:0:0:0:0:0:1', 'user1'),
(107, 'LOGIN_SUCCESS', '2026-02-01 00:16:58.000000', NULL, '127.0.0.1', 'user1'),
(108, 'LOGIN_SUCCESS', '2026-02-01 00:55:56.000000', NULL, '127.0.0.1', 'admin'),
(109, 'LOGIN_SUCCESS', '2026-02-01 01:29:59.000000', NULL, '127.0.0.1', 'user1'),
(110, 'LOGIN_SUCCESS', '2026-02-01 01:52:40.000000', NULL, '127.0.0.1', 'admin'),
(111, 'LOGIN_SUCCESS', '2026-02-01 22:54:53.000000', NULL, '127.0.0.1', 'user1'),
(112, 'LOGIN_SUCCESS', '2026-02-01 22:55:58.000000', NULL, '127.0.0.1', 'abeye'),
(113, 'LOGIN_SUCCESS', '2026-02-01 22:59:37.000000', NULL, '127.0.0.1', 'abeye'),
(114, 'LOGIN_SUCCESS', '2026-02-01 23:01:47.000000', NULL, '127.0.0.1', 'malang'),
(115, 'LOGIN_SUCCESS', '2026-02-01 23:16:17.000000', NULL, '127.0.0.1', 'malang'),
(116, 'LOGIN_SUCCESS', '2026-02-01 23:20:58.000000', NULL, '127.0.0.1', 'abeye'),
(117, 'LOGIN_SUCCESS', '2026-02-01 23:21:27.000000', NULL, '127.0.0.1', 'malang'),
(118, 'LOGIN_SUCCESS', '2026-02-01 23:22:17.000000', NULL, '127.0.0.1', 'admin'),
(119, 'LOGIN_SUCCESS', '2026-02-02 01:30:42.000000', NULL, '127.0.0.1', 'admin'),
(120, 'LOGIN_SUCCESS', '2026-02-02 01:31:54.000000', NULL, '127.0.0.1', 'abeye'),
(121, 'LOGIN_SUCCESS', '2026-02-02 02:12:46.000000', NULL, '127.0.0.1', 'admin'),
(122, 'LOGIN_SUCCESS', '2026-02-02 02:14:40.000000', NULL, '127.0.0.1', 'abeye'),
(123, 'LOGIN_SUCCESS', '2026-02-02 02:17:09.000000', NULL, '127.0.0.1', 'abeye'),
(124, 'LOGIN_SUCCESS', '2026-02-02 02:18:01.000000', NULL, '0:0:0:0:0:0:0:1', 'abeye'),
(125, 'LOGIN_SUCCESS', '2026-02-02 02:19:44.000000', NULL, '0:0:0:0:0:0:0:1', 'abeye'),
(126, 'LOGIN_SUCCESS', '2026-02-02 02:25:32.000000', NULL, '0:0:0:0:0:0:0:1', 'abeye'),
(127, 'LOGIN_SUCCESS', '2026-02-02 02:29:11.000000', NULL, '127.0.0.1', 'abeye'),
(128, 'LOGIN_SUCCESS', '2026-02-02 02:39:15.000000', NULL, '0:0:0:0:0:0:0:1', 'abeye'),
(129, 'LOGIN_SUCCESS', '2026-02-02 02:39:29.000000', NULL, '127.0.0.1', 'abeye'),
(130, 'LOGIN_SUCCESS', '2026-02-02 02:48:48.000000', NULL, '127.0.0.1', 'admin'),
(131, 'LOGIN_SUCCESS', '2026-02-02 02:50:11.000000', NULL, '127.0.0.1', 'abeye'),
(132, 'PASSWORD_CHANGED', '2026-02-02 02:50:40.000000', NULL, '127.0.0.1', 'abeye'),
(133, 'LOGIN_SUCCESS', '2026-02-02 02:51:12.000000', NULL, '127.0.0.1', 'abeye'),
(134, 'LOGIN_SUCCESS', '2026-02-02 03:03:26.000000', NULL, '127.0.0.1', 'admin'),
(135, 'LOGIN_SUCCESS', '2026-02-02 03:13:25.000000', NULL, '127.0.0.1', 'admin'),
(136, 'LOGIN_SUCCESS', '2026-02-03 02:17:45.000000', NULL, '127.0.0.1', 'admin'),
(137, 'LOGIN_SUCCESS', '2026-02-03 02:28:18.000000', NULL, '127.0.0.1', 'admin'),
(138, 'ADMIN_PASSWORD_RESET', '2026-02-03 02:47:07.000000', 'TARGET=malang', '127.0.0.1', 'admin'),
(139, 'LOGIN_SUCCESS', '2026-02-03 02:47:20.000000', NULL, '127.0.0.1', 'malang'),
(140, 'LOGIN_SUCCESS', '2026-02-04 00:06:46.000000', NULL, '127.0.0.1', 'admin'),
(141, 'LOGIN_SUCCESS', '2026-02-04 00:08:01.000000', NULL, '127.0.0.1', 'malang'),
(142, 'LOGIN_SUCCESS', '2026-02-04 00:08:33.000000', NULL, '127.0.0.1', 'admin'),
(143, 'USER_DEACTIVATED', '2026-02-04 00:08:46.000000', 'TARGET=malang', '127.0.0.1', 'admin'),
(144, 'LOGIN_SUCCESS', '2026-02-04 00:09:35.000000', NULL, '127.0.0.1', 'admin'),
(145, 'USER_ACTIVATED', '2026-02-04 00:09:46.000000', 'TARGET=malang', '127.0.0.1', 'admin'),
(146, 'LOGIN_SUCCESS', '2026-02-05 01:41:13.000000', NULL, '127.0.0.1', 'admin'),
(147, 'LOGIN_SUCCESS', '2026-02-05 01:56:14.000000', NULL, '127.0.0.1', 'admin'),
(148, 'LOGIN_SUCCESS', '2026-02-05 02:18:38.000000', NULL, '127.0.0.1', 'admin'),
(149, 'LOGIN_SUCCESS', '2026-02-05 02:36:36.000000', NULL, '127.0.0.1', 'admin'),
(150, 'LOGIN_SUCCESS', '2026-02-05 02:46:31.000000', NULL, '127.0.0.1', 'admin'),
(151, 'LOGIN_SUCCESS', '2026-02-08 09:24:35.000000', NULL, '127.0.0.1', 'admin'),
(152, 'LOGIN_SUCCESS', '2026-02-08 09:32:24.000000', NULL, '127.0.0.1', 'admin'),
(153, 'LOGIN_SUCCESS', '2026-02-09 12:42:18.000000', NULL, '127.0.0.1', 'admin'),
(154, 'LOGIN_SUCCESS', '2026-02-10 00:27:37.000000', NULL, '127.0.0.1', 'admin'),
(155, 'LOGIN_SUCCESS', '2026-02-10 00:35:06.000000', NULL, '127.0.0.1', 'admin'),
(156, 'LOGIN_SUCCESS', '2026-02-10 00:54:13.000000', NULL, '127.0.0.1', 'admin'),
(157, 'LOGIN_SUCCESS', '2026-02-10 13:27:19.000000', NULL, '127.0.0.1', 'admin'),
(158, 'LOGIN_SUCCESS', '2026-02-10 13:33:04.000000', NULL, '127.0.0.1', 'admin'),
(159, 'LOGIN_SUCCESS', '2026-02-10 13:52:45.000000', NULL, '127.0.0.1', 'admin'),
(160, 'LOGIN_SUCCESS', '2026-02-10 13:53:37.000000', NULL, '127.0.0.1', 'admin'),
(161, 'LOGIN_SUCCESS', '2026-02-10 16:26:07.000000', NULL, '127.0.0.1', 'admin'),
(162, 'LOGIN_SUCCESS', '2026-02-10 16:27:38.000000', NULL, '127.0.0.1', 'admin'),
(163, 'LOGIN_SUCCESS', '2026-02-10 16:34:30.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(164, 'LOGIN_SUCCESS', '2026-02-10 16:41:46.000000', NULL, '127.0.0.1', 'admin'),
(165, 'LOGIN_SUCCESS', '2026-02-10 17:01:11.000000', NULL, '127.0.0.1', 'admin'),
(166, 'LOGIN_SUCCESS', '2026-02-10 17:03:55.000000', NULL, '127.0.0.1', 'admin'),
(167, 'LOGIN_SUCCESS', '2026-02-10 17:11:03.000000', NULL, '127.0.0.1', 'admin'),
(168, 'LOGIN_SUCCESS', '2026-02-10 17:33:48.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(169, 'LOGIN_SUCCESS', '2026-02-10 17:42:32.000000', NULL, '127.0.0.1', 'admin'),
(170, 'LOGIN_SUCCESS', '2026-02-10 17:47:44.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(171, 'LOGIN_SUCCESS', '2026-02-10 18:42:25.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(172, 'LOGIN_SUCCESS', '2026-02-10 18:48:59.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(173, 'LOGIN_SUCCESS', '2026-02-10 19:51:32.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(174, 'LOGIN_SUCCESS', '2026-02-10 19:53:56.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(175, 'LOGIN_SUCCESS', '2026-02-10 20:07:18.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(176, 'LOGIN_SUCCESS', '2026-02-10 20:10:07.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(177, 'LOGIN_SUCCESS', '2026-02-10 20:14:42.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(178, 'LOGIN_SUCCESS', '2026-02-10 20:16:11.000000', NULL, '127.0.0.1', 'admin'),
(179, 'LOGIN_SUCCESS', '2026-02-10 20:31:47.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(180, 'LOGIN_SUCCESS', '2026-02-10 20:39:57.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(181, 'LOGIN_SUCCESS', '2026-02-10 20:46:51.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(182, 'LOGIN_SUCCESS', '2026-02-10 22:26:02.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(183, 'LOGIN_SUCCESS', '2026-02-10 22:57:16.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(184, 'LOGIN_SUCCESS', '2026-02-10 23:12:52.000000', NULL, '127.0.0.1', 'admin'),
(185, 'LOGIN_SUCCESS', '2026-02-10 23:24:30.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(186, 'LOGIN_SUCCESS', '2026-02-10 23:33:00.000000', NULL, '127.0.0.1', 'admin'),
(187, 'LOGIN_SUCCESS', '2026-02-11 14:26:14.000000', NULL, '127.0.0.1', 'admin'),
(188, 'LOGIN_SUCCESS', '2026-02-11 22:56:11.000000', NULL, '127.0.0.1', 'admin'),
(189, 'LOGIN_SUCCESS', '2026-02-11 23:16:40.000000', NULL, '127.0.0.1', 'admin'),
(190, 'LOGIN_SUCCESS', '2026-02-11 23:51:39.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(191, 'LOGIN_SUCCESS', '2026-02-11 23:52:17.000000', NULL, '127.0.0.1', 'admin'),
(192, 'LOGIN_SUCCESS', '2026-02-11 23:53:33.000000', NULL, '0:0:0:0:0:0:0:1', 'admin'),
(193, 'LOGIN_SUCCESS', '2026-02-12 00:14:10.000000', NULL, '127.0.0.1', 'admin'),
(194, 'LOGIN_SUCCESS', '2026-02-12 00:16:40.000000', NULL, '127.0.0.1', 'user1'),
(195, 'LOGIN_SUCCESS', '2026-02-12 00:28:07.000000', NULL, '127.0.0.1', 'admin'),
(196, 'LOGIN_SUCCESS', '2026-02-13 22:42:14.000000', NULL, '127.0.0.1', 'admin'),
(197, 'LOGIN_SUCCESS', '2026-02-23 02:51:09.000000', NULL, '127.0.0.1', 'admin'),
(198, 'LOGIN_SUCCESS', '2026-02-23 02:52:42.000000', NULL, '127.0.0.1', 'admin'),
(199, 'LOGIN_SUCCESS', '2026-02-23 16:20:59.000000', NULL, '127.0.0.1', 'admin'),
(200, 'LOGIN_SUCCESS', '2026-02-23 16:33:06.000000', NULL, '127.0.0.1', 'admin'),
(201, 'LOGIN_SUCCESS', '2026-02-23 16:43:32.000000', NULL, '127.0.0.1', 'admin'),
(202, 'LOGIN_SUCCESS', '2026-02-23 16:50:55.000000', NULL, '127.0.0.1', 'admin'),
(203, 'LOGIN_SUCCESS', '2026-02-23 21:46:49.000000', NULL, '127.0.0.1', 'admin'),
(204, 'LOGIN_SUCCESS', '2026-02-23 21:51:26.000000', NULL, '127.0.0.1', 'malang'),
(205, 'PASSWORD_CHANGED', '2026-02-23 21:53:33.000000', NULL, '127.0.0.1', 'malang'),
(206, 'LOGIN_SUCCESS', '2026-02-23 21:53:49.000000', NULL, '127.0.0.1', 'malang'),
(207, 'LOGIN_SUCCESS', '2026-02-23 21:55:13.000000', NULL, '127.0.0.1', 'admin'),
(208, 'LOGIN_SUCCESS', '2026-02-23 22:22:02.000000', NULL, '127.0.0.1', 'admin'),
(209, 'LOGIN_SUCCESS', '2026-03-08 16:55:06.000000', NULL, '127.0.0.1', 'admin'),
(210, 'LOGIN_SUCCESS', '2026-03-08 16:57:36.000000', NULL, '127.0.0.1', 'admin'),
(211, 'LOGIN_SUCCESS', '2026-03-08 17:43:11.000000', NULL, '127.0.0.1', 'admin'),
(212, 'LOGIN_SUCCESS', '2026-03-08 18:35:11.000000', NULL, '127.0.0.1', 'admin'),
(213, 'LOGIN_SUCCESS', '2026-03-08 20:43:16.000000', NULL, '127.0.0.1', 'admin'),
(214, 'LOGIN_SUCCESS', '2026-03-08 20:58:44.000000', NULL, '127.0.0.1', 'admin'),
(215, 'LOGIN_SUCCESS', '2026-03-08 21:29:38.000000', NULL, '127.0.0.1', 'user1'),
(216, 'LOGIN_SUCCESS', '2026-03-08 22:32:31.000000', NULL, '127.0.0.1', 'user1'),
(217, 'LOGIN_SUCCESS', '2026-03-08 22:39:51.000000', NULL, '127.0.0.1', 'user1'),
(218, 'LOGIN_SUCCESS', '2026-03-08 23:42:46.000000', NULL, '127.0.0.1', 'user1'),
(219, 'LOGIN_SUCCESS', '2026-03-08 23:52:12.000000', NULL, '127.0.0.1', 'user1'),
(220, 'LOGIN_SUCCESS', '2026-03-09 00:23:18.000000', NULL, '127.0.0.1', 'user1'),
(221, 'LOGIN_SUCCESS', '2026-03-09 00:36:12.000000', NULL, '127.0.0.1', 'user1'),
(222, 'LOGIN_SUCCESS', '2026-03-09 10:32:49.000000', NULL, '127.0.0.1', 'user1'),
(223, 'LOGIN_SUCCESS', '2026-03-09 11:56:12.000000', NULL, '127.0.0.1', 'user1'),
(224, 'LOGIN_SUCCESS', '2026-03-09 11:56:37.000000', NULL, '127.0.0.1', 'admin'),
(225, 'USER_UPDATED', '2026-03-09 11:57:18.000000', 'TARGET=mdiatta', '127.0.0.1', 'admin'),
(226, 'USER_ACTIVATED', '2026-03-09 11:57:44.000000', 'TARGET=mdiatta', '127.0.0.1', 'admin'),
(227, 'USER_DEACTIVATED', '2026-03-09 11:57:47.000000', 'TARGET=malang', '127.0.0.1', 'admin'),
(228, 'LOGIN_SUCCESS', '2026-03-09 11:59:47.000000', NULL, '127.0.0.1', 'ahgueye'),
(229, 'LOGIN_SUCCESS', '2026-03-09 23:18:11.000000', NULL, '127.0.0.1', 'mdiatta'),
(230, 'LOGIN_SUCCESS', '2026-03-09 23:19:16.000000', NULL, '127.0.0.1', 'mdiatta'),
(231, 'LOGIN_SUCCESS', '2026-03-09 23:22:20.000000', NULL, '127.0.0.1', 'admin'),
(232, 'LOGIN_SUCCESS', '2026-03-09 23:27:40.000000', NULL, '127.0.0.1', 'mdiatta'),
(233, 'LOGIN_SUCCESS', '2026-03-09 23:31:11.000000', NULL, '127.0.0.1', 'admin'),
(234, 'LOGIN_SUCCESS', '2026-03-09 23:42:05.000000', NULL, '127.0.0.1', 'admin'),
(235, 'LOGIN_SUCCESS', '2026-03-09 23:44:23.000000', NULL, '127.0.0.1', 'user1'),
(236, 'LOGIN_SUCCESS', '2026-03-10 00:02:45.000000', NULL, '127.0.0.1', 'mdiatta'),
(237, 'LOGIN_SUCCESS', '2026-03-10 00:18:11.000000', NULL, '127.0.0.1', 'mdiatta'),
(238, 'LOGIN_SUCCESS', '2026-03-10 00:53:56.000000', NULL, '127.0.0.1', 'admin'),
(239, 'LOGIN_SUCCESS', '2026-03-10 01:11:26.000000', NULL, '127.0.0.1', 'admin'),
(240, 'LOGIN_SUCCESS', '2026-03-10 18:59:44.000000', NULL, '127.0.0.1', 'admin'),
(241, 'LOGIN_SUCCESS', '2026-03-10 20:47:45.000000', NULL, '127.0.0.1', 'admin'),
(242, 'LOGIN_SUCCESS', '2026-03-10 20:54:00.000000', NULL, '127.0.0.1', 'admin'),
(243, 'LOGIN_SUCCESS', '2026-03-10 21:05:02.000000', NULL, '127.0.0.1', 'admin'),
(244, 'LOGIN_SUCCESS', '2026-03-10 22:10:10.000000', NULL, '127.0.0.1', 'admin'),
(245, 'LOGIN_SUCCESS', '2026-03-12 17:34:51.000000', NULL, '127.0.0.1', 'admin'),
(246, 'LOGIN_SUCCESS', '2026-03-12 17:41:03.000000', NULL, '127.0.0.1', 'mdiatta'),
(247, 'LOGIN_SUCCESS', '2026-03-12 17:44:20.000000', NULL, '127.0.0.1', 'admin');

-- --------------------------------------------------------

--
-- Structure de la table `categories`
--

CREATE TABLE `categories` (
  `id` bigint(20) NOT NULL,
  `desc_categorie` varchar(100) NOT NULL,
  `nom_categorie` varchar(20) NOT NULL,
  `objet_categorie` longtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `compagnies`
--

CREATE TABLE `compagnies` (
  `id` bigint(20) NOT NULL,
  `nom_compagnie` varchar(50) NOT NULL,
  `sigle_compagnie` varchar(20) NOT NULL,
  `desc_compagnie` varchar(150) DEFAULT NULL,
  `nationalite_compagnie` varchar(150) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `compagnies`
--

INSERT INTO `compagnies` (`id`, `nom_compagnie`, `sigle_compagnie`, `desc_compagnie`, `nationalite_compagnie`) VALUES
(1, 'AUTRE', 'AUTRE', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(2, 'AIR BURKINA', '2J', 'NON RENSEIGNE', 'BURKINABAISE'),
(3, 'AIR FRANCE', 'AF', 'NON RENSEIGNE', 'FRANCAISE'),
(4, 'AIR ALGERIE', 'AH', 'NON RENSEIGNE', 'ALGERIENNE'),
(5, 'ROYAL AIR MAROC', 'AT', 'NON RENSEIGNE', 'MAROCAINE'),
(6, 'ETHIOPIAN AIRLINES', 'ET', 'NON RENSEIGNE', 'ETHIOPIENNE'),
(7, 'AIR SENEGAL', 'HC', 'NON RENSEIGNE', 'SENEGALAISE'),
(8, 'AIR COTE D\'IVOIRE', 'HF', 'NON RENSEIGNE', 'IVOIRIENNE'),
(9, 'IBERIA', 'IB', 'NON RENSEIGNE', 'ESPAGNOLE'),
(10, 'ASKY mm', 'KP mm', 'NON RENSEIGNE mm', 'TOGOLAISE mm'),
(11, 'KENYA AIRWAYS', 'KQ', 'NON RENSEIGNE', 'KENYANE'),
(12, 'MAURITANIA AIRWAYS', 'NON RENSEIGNE', 'NON RENSEIGNE', 'MAURITANIENNE'),
(13, 'BINTERCANARIAS', 'NT', 'NON RENSEIGNE', 'ESPAGNOLE'),
(14, 'AIR PEACE', 'P4', 'NON RENSEIGNE', 'NIGERIANE'),
(15, 'TRANSAIR', 'NON RENSEIGNE', 'NON RENSEIGNE', 'SENEGALAISE'),
(16, 'BRUSSELS AIRLINES', 'SN', 'NON RENSEIGNE', 'BELGE'),
(17, 'TAP', 'TP', 'NON RENSEIGNE', 'PORTUGAISE'),
(18, 'TRANSAVIA FRANCE', 'TO', 'NON RENSEIGNE', 'FRANCAISE'),
(19, 'TUNIS AIR', 'TU', 'NON RENSEIGNE', 'TUNISIENNE'),
(20, 'VUELING', 'VY', 'NON RENSEIGNE', 'ESPAGNOLE'),
(21, 'ITA Airways', 'AZ', 'NON RENSEIGNE', 'ITALIENNE'),
(22, 'TURKISH AIRLINES', 'TK', 'NON RENSEIGNE', 'TURQUE'),
(23, 'DELTA AIRLINES', 'DL', 'NON RENSEIGNE', 'AMERICAINE'),
(24, 'TACV', 'VR', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(25, 'EMIRATES', 'EK', 'NON RENSEIGNE', 'EMIRATIE'),
(26, 'LUX AIR', 'LG', 'NON RENSEIGNE', 'LUXEMBOURGEOISE'),
(27, 'PRIVE', 'NON RENSEIGNE', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(28, 'TUI FLY ALLEMAGNE', 'X3', 'NON RENSEIGNE', 'ALLEMANDE'),
(29, 'TUI FLY BELGIQUE', 'TB', 'NON RENSEIGNE', 'BELGE'),
(30, 'AIGLE AZUR', 'ZI', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(31, 'AIR MEDITERRANEE', 'ML', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(32, 'NEOS', 'NO', 'NON RENSEIGNE', 'ITALIENNE'),
(33, 'TOM FLY', 'NON RENSEIGNE', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(34, 'TOWLINE', 'NON RENSEIGNE', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(35, 'TUI FLY ANGLETERRE', 'BY', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(36, 'TUI FLY HOLLANDE', 'OR', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(37, 'AUTRES', 'NON RENSEIGNE', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(38, 'SMARTWINGS', 'QS', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(39, 'TRAVEL.SERVICE', 'QS', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(40, 'AIR ESPACE', 'NON RENSEIGNE', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(41, 'SKY MALI', 'NON RENSEIGNE', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(42, 'Evelop Airlines', 'E9', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(43, 'ARIK AIR', 'W3', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(44, 'FLY MID AFRICA', 'NON RENSEIGNE', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(45, 'AIRLEC AIRSPACE', 'NON RENSEIGNE', 'NON RENSEIGNE', 'NON RENSEIGNE'),
(46, 'UNITED Airline', 'AU', 'United Airlines', 'Americaine');

-- --------------------------------------------------------

--
-- Structure de la table `conditions`
--

CREATE TABLE `conditions` (
  `id` bigint(20) NOT NULL,
  `description` longtext DEFAULT NULL,
  `objet` longtext DEFAULT NULL,
  `titre` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `directions`
--

CREATE TABLE `directions` (
  `id` bigint(20) NOT NULL,
  `nom_direction` varchar(100) DEFAULT NULL,
  `sigle_direction` varchar(20) NOT NULL,
  `desc_direction` varchar(100) NOT NULL,
  `contact_direction` varchar(30) DEFAULT NULL,
  `email_direction` varchar(30) DEFAULT NULL,
  `nom_chef_direction` varchar(50) DEFAULT NULL,
  `grade_chef_direction` varchar(50) DEFAULT NULL,
  `fonction_chef_direction` varchar(100) DEFAULT NULL,
  `statut_chef_direction` varchar(30) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `directions`
--

INSERT INTO `directions` (`id`, `nom_direction`, `sigle_direction`, `desc_direction`, `contact_direction`, `email_direction`, `nom_chef_direction`, `grade_chef_direction`, `fonction_chef_direction`, `statut_chef_direction`) VALUES
(1, 'Direction de la Formation mm', 'DF mm', 'Direction de la Formation mm', '77 529 00 mm', 'df@entreprise.com mm', 'Sanou DIOUF mm', 'Commissaire de Police Divisionnaire mm', 'Directeur de la Formation mm', 'Mme mm'),
(2, 'Direction de la Police de l\'Air et des Frontières', 'DPAF', 'Direction de la Police aux Frontières', '77 529 00 12', 'dpaf@police.sn', 'Abdou LEYE', 'Commissaire de Police Divisionnaire', 'Directeur de la Police de l\'Air et des Frontières', 'Mr'),
(3, 'Direction de la Police dee Etrangers et des Titres de Voyages', 'DPETV', 'Direction de la Police des Etrangers et des Titres de Voyages', '77 529 00 ', 'dpetv@police.sn', 'NR', 'Commissaire de Police Divisionnaire', 'Directrice de la Police des Etrangers et des Titres de Voyages', 'Mme'),
(4, 'Direction des Ressources Humaines', 'DRH', 'Direction des Ressources Humaines', '77 529 00 ', 'drh@police.sn', 'NR', 'Commissaire de Police Divisionnaire', 'Directeur des Ressources Humaines', 'Mr'),
(5, 'Direction du Budget et du Materiel', 'DBM', 'Direction du Budget et du Materiel', '77 529 00 ', 'dbm@police.sn', 'NR', 'Commissaire de Police Divisionnaire', 'Directeur du Budget et du Materiel', 'Mr');

-- --------------------------------------------------------

--
-- Structure de la table `documents`
--

CREATE TABLE `documents` (
  `id` bigint(20) NOT NULL,
  `desc_document` varchar(50) NOT NULL,
  `nom_document` varchar(50) NOT NULL,
  `objet_document` longtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `flux`
--

CREATE TABLE `flux` (
  `id` bigint(20) NOT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `date_flux` datetime(6) NOT NULL,
  `nbre_pax_autre` int(11) DEFAULT NULL,
  `nbre_pax_sn` int(11) DEFAULT NULL,
  `periode` varchar(20) DEFAULT NULL,
  `update_at` datetime(6) DEFAULT NULL,
  `zone` varchar(50) NOT NULL,
  `user_id` bigint(20) NOT NULL,
  `vol_id` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `flux`
--

INSERT INTO `flux` (`id`, `created_at`, `date_flux`, `nbre_pax_autre`, `nbre_pax_sn`, `periode`, `update_at`, `zone`, `user_id`, `vol_id`) VALUES
(1, '2026-01-26 01:59:16.000000', '2026-01-25 01:59:16.000000', 89, 76, 'APRES MIDI', NULL, 'ARRIVEE', 1, 1),
(2, '2026-01-26 01:59:16.000000', '2026-01-25 01:59:16.000000', 90, 97, 'MATIN', NULL, 'DEPART', 9, 16),
(3, '2026-01-27 03:28:39.000000', '2026-01-27 01:28:00.000000', 67, 45, 'MATIN', '2026-01-27 03:28:39.000000', 'DEPART', 1, 12),
(4, '2026-01-29 01:17:24.000000', '2026-01-29 01:16:00.000000', 90, 57, 'MATIN', '2026-01-29 01:17:24.000000', 'DEPART', 1, 13),
(5, '2026-01-29 01:58:02.000000', '2026-01-29 01:56:00.000000', 123, 87, 'MATIN', '2026-01-29 01:58:02.000000', 'DEPART', 10, 4),
(6, '2026-01-31 02:00:13.000000', '2026-01-31 01:59:00.000000', 89, 78, 'MATIN', '2026-01-31 02:00:13.000000', 'DEPART', 9, 21),
(7, '2026-01-31 02:01:14.000000', '2026-01-31 02:00:00.000000', 80, 77, 'MATIN', '2026-01-31 02:01:14.000000', 'ARRIVEE', 9, 35),
(8, '2026-02-12 00:15:26.000000', '2026-02-11 08:14:00.000000', 89, 67, 'MATIN', '2026-02-12 00:15:26.000000', 'DEPART', 1, 17),
(9, '2026-02-12 00:16:25.000000', '2026-02-11 10:15:00.000000', 88, 56, 'MATIN', '2026-02-12 00:16:25.000000', 'DEPART', 1, 52),
(10, '2026-02-12 00:17:41.000000', '2026-02-11 14:16:00.000000', 79, 34, 'APRES MIDI', '2026-02-12 00:17:41.000000', 'DEPART', 9, 34),
(11, '2026-02-12 00:19:04.000000', '2026-02-12 00:05:00.000000', 80, 55, 'MATIN', '2026-02-12 00:19:04.000000', 'ARRIVEE', 9, 35),
(12, '2026-02-12 00:19:41.000000', '2026-02-12 00:19:00.000000', 77, 67, 'MATIN', '2026-02-12 00:19:41.000000', 'DEPART', 9, 46),
(13, '2026-03-09 00:27:47.000000', '2026-03-09 00:27:00.000000', 99, 45, 'APRES MIDI', '2026-03-09 00:27:47.000000', 'ARRIVEE', 9, 35),
(14, '2026-03-09 10:34:01.000000', '2026-03-09 08:10:00.000000', 66, 56, 'MATIN', '2026-03-09 10:34:01.000000', 'DEPART', 9, 17),
(15, '2026-03-09 12:00:28.000000', '2026-03-09 11:59:00.000000', 55, 45, 'MATIN', '2026-03-09 12:00:28.000000', 'DEPART', 12, 44),
(16, '2026-03-09 12:01:29.000000', '2026-03-09 12:00:00.000000', 29, 34, 'MATIN', '2026-03-09 12:01:29.000000', 'DEPART', 12, 45),
(17, '2026-03-09 23:30:20.000000', '2026-03-09 17:00:00.000000', 89, 45, 'APRES MIDI', '2026-03-09 23:30:20.000000', 'DEPART', 5, 68),
(18, '2026-03-10 01:00:15.000000', '2026-03-10 00:04:00.000000', 55, 79, 'MATIN', '2026-03-10 01:00:15.000000', 'DEPART', 1, 4),
(19, '2026-03-12 17:42:23.000000', '2026-03-12 17:41:00.000000', 77, 56, 'APRES MIDI', '2026-03-12 17:42:23.000000', 'ARRIVEE', 5, 17),
(20, '2026-03-12 17:43:16.000000', '2026-03-12 15:01:00.000000', 51, 89, 'APRES MIDI', '2026-03-12 17:43:16.000000', 'ARRIVEE', 5, 3),
(21, '2026-03-12 17:44:03.000000', '2026-03-12 17:23:00.000000', 60, 47, 'APRES MIDI', '2026-03-12 17:44:03.000000', 'DEPART', 5, 5);

-- --------------------------------------------------------

--
-- Structure de la table `historique_impressions`
--

CREATE TABLE `historique_impressions` (
  `id` bigint(20) NOT NULL,
  `date_impression` datetime(6) DEFAULT NULL,
  `page` varchar(255) DEFAULT NULL,
  `role` varchar(50) DEFAULT NULL,
  `type_mpression` varchar(100) DEFAULT NULL,
  `username` varchar(50) DEFAULT NULL,
  `personnel_id` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `pays`
--

CREATE TABLE `pays` (
  `id` bigint(20) NOT NULL,
  `nom_pays` varchar(50) NOT NULL,
  `code_pays` varchar(15) DEFAULT NULL,
  `nationalite` varchar(50) DEFAULT NULL,
  `continent` varchar(30) DEFAULT NULL,
  `zone_immigration` varchar(30) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `pays`
--

INSERT INTO `pays` (`id`, `nom_pays`, `code_pays`, `nationalite`, `continent`, `zone_immigration`) VALUES
(1, 'AUTRE', 'AUTRE', 'AUTRE', 'NON RENSEIGNE', ''),
(2, 'Afrique du Sud', 'ZAF', 'Sud-Africaine', 'Afrique', ''),
(3, 'Albanie', 'ALB', 'Albanaise', 'Europe', ''),
(4, 'Algérie', 'DZA', 'Algérienne', 'Afrique', ''),
(5, 'Allemagne', 'DEU', 'Allemande', 'Europe', ''),
(6, 'Andorre', 'AND', 'Andorrane', 'Europe', ''),
(7, 'Angola', 'AGO', 'Angolaise', 'Afrique', ''),
(8, 'Argentine', 'ARG', 'Argentine', 'Amérique du Sud', ''),
(9, 'Arménie', 'ARM', 'Arménienne', 'Asie', ''),
(10, 'Australie', 'AUS', 'Australienne', 'Océanie', ''),
(11, 'Autriche', 'AUT', 'Autrichienne', 'Europe', ''),
(12, 'Bahamas', 'BHS', 'Bahaméenne', 'Amérique du Nord', ''),
(13, 'Bahreïn', 'BHR', 'Bahreïnie', 'Asie', ''),
(14, 'Bangladesh', 'BGD', 'Bangladaise', 'Asie', ''),
(15, 'Barbade', 'BRB', 'Barbadienne', 'Amérique du Nord', ''),
(16, 'Bélarus', 'BLR', 'Bélarusse', 'Europe', ''),
(17, 'Belgique', 'BEL', 'Belge', 'Europe', ''),
(18, 'Belize', 'BLZ', 'Belizienne', 'Amérique du Nord', ''),
(19, 'Bénin', 'BEN', 'Béninoise', 'Afrique', ''),
(20, 'Bhoutan', 'BTN', 'Bhoutanaise', 'Asie', ''),
(21, 'Bolivie', 'BOL', 'Bolivienne', 'Amérique du Sud', ''),
(22, 'Bosnie-Herzégovine', 'BIH', 'Bosnienne', 'Europe', ''),
(23, 'Botswana', 'BWA', 'Botswanaise', 'Afrique', ''),
(24, 'Brésil', 'BRA', 'Brésilienne', 'Amérique du Sud', ''),
(25, 'Brunei Darussalam', 'BRN', 'Brunéienne', 'Asie', ''),
(26, 'Bulgarie', 'BGR', 'Bulgare', 'Europe', ''),
(27, 'Burkina Faso', 'BFA', 'Burkinabè', 'Afrique', ''),
(28, 'Burundi', 'BDI', 'Burundaise', 'Afrique', ''),
(29, 'Cabo Verde', 'CPV', 'Capverdienne', 'Afrique', ''),
(30, 'Cambodge', 'KHM', 'Cambodgienne', 'Asie', ''),
(31, 'Cameroun', 'CMR', 'Camerounaise', 'Afrique', ''),
(32, 'Canada', 'CAN', 'Canadienne', 'Amérique du Nord', ''),
(33, 'Chili', 'CHL', 'Chilienne', 'Amérique du Sud', ''),
(34, 'Chine', 'CHN', 'Chinoise', 'Asie', ''),
(35, 'Chypre', 'CYP', 'Chypriote', 'Europe', ''),
(36, 'Colombie', 'COL', 'Colombienne', 'Amérique du Sud', ''),
(37, 'Comores', 'COM', 'Comorienne', 'Afrique', ''),
(38, 'Congo', 'COG', 'Congolaise', 'Afrique', ''),
(39, 'Congo (République Démocratique)', 'COD', 'Congolaise (RDC)', 'Afrique', ''),
(40, 'Costa Rica', 'CRI', 'Costaricienne', 'Amérique du Nord', ''),
(41, 'Côte d\'Ivoire', 'CIV', 'Ivoirienne', 'Afrique', ''),
(42, 'Croatie', 'HRV', 'Croate', 'Europe', ''),
(43, 'Cuba', 'CUB', 'Cubaine', 'Amérique du Nord', ''),
(44, 'Danemark', 'DNK', 'Danoise', 'Europe', ''),
(45, 'Djibouti', 'DJI', 'Djiboutienne', 'Afrique', ''),
(46, 'Dominique', 'DMA', 'Dominicaine', 'Amérique du Nord', ''),
(47, 'Égypte', 'EGY', 'Égyptienne', 'Afrique', ''),
(48, 'Émirats Arabes Unis', 'ARE', 'Émirienne', 'Asie', ''),
(49, 'Équateur', 'ECU', 'Équatorienne', 'Amérique du Sud', ''),
(50, 'Érythrée', 'ERI', 'Érythréenne', 'Afrique', ''),
(51, 'Espagne', 'ESP', 'Espagnole', 'Europe', ''),
(52, 'Estonie', 'EST', 'Estonienne', 'Europe', ''),
(53, 'Eswatini', 'SWZ', 'Eswatinienne', 'Afrique', ''),
(54, 'États-Unis', 'USA', 'Américaine', 'Amérique du Nord', ''),
(55, 'Éthiopie', 'ETH', 'Éthiopienne', 'Afrique', ''),
(56, 'Fidji', 'FJI', 'Fidjienne', 'Océanie', ''),
(57, 'Finlande', 'FIN', 'Finlandaise', 'Europe', ''),
(58, 'France', 'FRA', 'Française', 'Europe', ''),
(59, 'Gabon', 'GAB', 'Gabonaise', 'Afrique', ''),
(60, 'Gambie', 'GMB', 'Gambienne', 'Afrique', ''),
(61, 'Géorgie', 'GEO', 'Géorgienne', 'Asie', ''),
(62, 'Ghana', 'GHA', 'Ghanéenne', 'Afrique', ''),
(63, 'Grèce', 'GRC', 'Grecque', 'Europe', ''),
(64, 'Grenade', 'GRD', 'Grenadienne', 'Amérique du Nord', ''),
(65, 'Guatemala', 'GTM', 'Guatémaltèque', 'Amérique du Nord', ''),
(66, 'Guinée', 'GIN', 'Guinéenne', 'Afrique', ''),
(67, 'Guinée-Bissau', 'GNB', 'Guinéenne-Bissau', 'Afrique', ''),
(68, 'Guinée équatoriale', 'GNQ', 'Guinéenne équatoriale', 'Afrique', ''),
(69, 'Guyana', 'GUY', 'Guyanienne', 'Amérique du Sud', ''),
(70, 'Haïti', 'HTI', 'Haïtienne', 'Amérique du Nord', ''),
(71, 'Honduras', 'HND', 'Hondurienne', 'Amérique du Nord', ''),
(72, 'Hongrie', 'HUN', 'Hongroise', 'Europe', ''),
(73, 'Inde', 'IND', 'Indienne', 'Asie', ''),
(74, 'Indonésie', 'IDN', 'Indonésienne', 'Asie', ''),
(75, 'Irak', 'IRQ', 'Irakienne', 'Asie', ''),
(76, 'Irlande', 'IRL', 'Irlandaise', 'Europe', ''),
(77, 'Islande', 'ISL', 'Islandaise', 'Europe', ''),
(78, 'Israël', 'ISR', 'Israélienne', 'Asie', ''),
(79, 'Italie', 'ITA', 'Italienne', 'Europe', ''),
(80, 'Jamaïque', 'JAM', 'Jamaïcaine', 'Amérique du Nord', ''),
(81, 'Japon', 'JPN', 'Japonaise', 'Asie', ''),
(82, 'Jordanie', 'JOR', 'Jordanienne', 'Asie', ''),
(83, 'Kazakhstan', 'KAZ', 'Kazakhstanaise', 'Asie', ''),
(84, 'Kenya', 'KEN', 'Kényane', 'Afrique', ''),
(85, 'Kirghizistan', 'KGZ', 'Kirghize', 'Asie', ''),
(86, 'Kiribati', 'KIR', 'Kiribatienne', 'Océanie', ''),
(87, 'Koweït', 'KWT', 'Koweïtienne', 'Asie', ''),
(88, 'Laos', 'LAO', 'Laotienne', 'Asie', ''),
(89, 'Lesotho', 'LSO', 'Lesothane', 'Afrique', ''),
(90, 'Lettonie', 'LVA', 'Lettonienne', 'Europe', ''),
(91, 'Liban', 'LBN', 'Libanaise', 'Asie', ''),
(92, 'Libéria', 'LBR', 'Libérienne', 'Afrique', ''),
(93, 'Libye', 'LBY', 'Libyenne', 'Afrique', ''),
(94, 'Liechtenstein', 'LIE', 'Liechtensteinoise', 'Europe', ''),
(95, 'Lituanie', 'LTU', 'Lituanienne', 'Europe', ''),
(96, 'Luxembourg', 'LUX', 'Luxembourgeoise', 'Europe', ''),
(97, 'Macédoine du Nord', 'MKD', 'Macédonienne du Nord', 'Europe', ''),
(98, 'Madagascar', 'MDG', 'Malgache', 'Afrique', ''),
(99, 'Malaisie', 'MYS', 'Malaisienne', 'Asie', ''),
(100, 'Malawi', 'MWI', 'Malawienne', 'Afrique', ''),
(101, 'Maldives', 'MDV', 'Maldivienne', 'Asie', ''),
(102, 'Mali', 'MLI', 'Malienne', 'Afrique', ''),
(103, 'Malte', 'MLT', 'Maltaise', 'Europe', ''),
(104, 'Mariannes du Nord', 'MNP', 'Mariannienne du Nord', 'Océanie', ''),
(105, 'Maroc', 'MAR', 'Marocaine', 'Afrique', ''),
(106, 'Marshall (Îles)', 'MHL', 'Marshallaise', 'Océanie', ''),
(107, 'Maurice', 'MUS', 'Mauricienne', 'Afrique', ''),
(108, 'Mauritanie', 'MRT', 'Mauritanienne', 'Afrique', ''),
(109, 'Mexique', 'MEX', 'Mexicaine', 'Amérique du Nord', ''),
(110, 'Micronésie', 'FSM', 'Micronésienne', 'Océanie', ''),
(111, 'Moldavie', 'MDA', 'Moldave', 'Europe', ''),
(112, 'Monaco', 'MCO', 'Monégasque', 'Europe', ''),
(113, 'Mongolie', 'MNG', 'Mongole', 'Asie', ''),
(114, 'Monténégro', 'MNE', 'Monténégrine', 'Europe', ''),
(115, 'Mozambique', 'MOZ', 'Mozambicaine', 'Afrique', ''),
(116, 'Namibie', 'NAM', 'Namibienne', 'Afrique', ''),
(117, 'Nauru', 'NRU', 'Nauruane', 'Océanie', ''),
(118, 'Népal', 'NPL', 'Népalaise', 'Asie', ''),
(119, 'Nicaragua', 'NIC', 'Nicaraguayenne', 'Amérique du Nord', ''),
(120, 'Niger', 'NER', 'Nigérienne', 'Afrique', ''),
(121, 'Nigeria', 'NGA', 'Nigériane', 'Afrique', ''),
(122, 'Niue', 'NIU', 'Niuéenne', 'Océanie', ''),
(123, 'Norvège', 'NOR', 'Norvégienne', 'Europe', ''),
(124, 'Nouvelle-Zélande', 'NZL', 'Néo-Zélandaise', 'Océanie', ''),
(131, 'Oman', 'OMN', 'Omanaise', 'Asie', ''),
(132, 'Ouganda', 'UGA', 'Ougandaise', 'Afrique', ''),
(133, 'Ouzbékistan', 'UZB', 'Ouzbèke', 'Asie', ''),
(134, 'Pakistan', 'PAK', 'Pakistanaise', 'Asie', ''),
(135, 'Palaos', 'PLW', 'Palauane', 'Océanie', ''),
(136, 'Panama', 'PAN', 'Panaméenne', 'Amérique du Nord', ''),
(137, 'Papouasie-Nouvelle-Guinée', 'PNG', 'Papouasienne-Nouvelle-Guinée', 'Océanie', ''),
(138, 'Paraguay', 'PRY', 'Paraguayenne', 'Amérique du Sud', ''),
(139, 'Pays-Bas', 'NLD', 'Néerlandaise', 'Europe', ''),
(140, 'Pérou', 'PER', 'Péruvienne', 'Amérique du Sud', ''),
(141, 'Philippines', 'PHL', 'Philippine', 'Asie', ''),
(142, 'Pologne', 'POL', 'Polonaise', 'Europe', ''),
(143, 'Polynésie française', 'PYF', 'Polynésienne française', 'Océanie', ''),
(144, 'Portugal', 'PRT', 'Portugaise', 'Europe', ''),
(145, 'Qatar', 'QAT', 'Qatarienne', 'Asie', ''),
(146, 'Roumanie', 'ROU', 'Roumaine', 'Europe', ''),
(147, 'Royaume-Uni', 'GBR', 'Britannique', 'Europe', ''),
(148, 'Russie', 'RUS', 'Russe', 'Europe/Asie', ''),
(149, 'Rwanda', 'RWA', 'Rwandaise', 'Afrique', ''),
(150, 'Saint-Kitts-et-Nevis', 'KNA', 'Saint-Kitts-et-Nevisienne', 'Amérique du Nord', ''),
(151, 'Saint-Marin', 'SMR', 'Saint-Marinaise', 'Europe', ''),
(152, 'Saint-Vincent-et-les-Grenadines', 'VCT', 'Saint-Vincentienne', 'Amérique du Nord', ''),
(153, 'Sainte-Lucie', 'LCA', 'Sainte-Lucienne', 'Amérique du Nord', ''),
(154, 'Salomon (Îles)', 'SLB', 'Salomonaise', 'Océanie', ''),
(155, 'Salvador (El)', 'SLV', 'Salvadorienne', 'Amérique du Nord', ''),
(156, 'Samoa', 'WSM', 'Samoane', 'Océanie', ''),
(157, 'Sao Tomé-et-Principe', 'STP', 'Sao-Toméenne', 'Afrique', ''),
(158, 'Sénégal', 'SEN', 'Sénégalaise', 'Afrique', ''),
(159, 'Serbie', 'SRB', 'Serbe', 'Europe', ''),
(160, 'Seychelles', 'SYC', 'Seychelloise', 'Afrique', ''),
(161, 'Sierra Leone', 'SLE', 'Sierra-Léonaise', 'Afrique', ''),
(162, 'Singapour', 'SGP', 'Singapourienne', 'Asie', ''),
(163, 'Slovaquie', 'SVK', 'Slovaque', 'Europe', ''),
(164, 'Slovénie', 'SVN', 'Slovène', 'Europe', ''),
(165, 'Somalie', 'SOM', 'Somalienne', 'Afrique', ''),
(166, 'Soudan', 'SDN', 'Soudanaise', 'Afrique', ''),
(167, 'Soudan du Sud', 'SSD', 'Sud-Soudanaise', 'Afrique', ''),
(168, 'Sri Lanka', 'LKA', 'Sri-lankaise', 'Asie', ''),
(169, 'Suède', 'SWE', 'Suédoise', 'Europe', ''),
(170, 'Suisse', 'CHE', 'Suisse', 'Europe', ''),
(171, 'Syrie', 'SYR', 'Syrienne', 'Asie', ''),
(173, 'Tadjikistan', 'TJK', 'Tadjike', 'Asie', ''),
(174, 'Tanzanie', 'TZA', 'Tanzanienne', 'Afrique', ''),
(175, 'Tchad', 'TCD', 'Tchadienne', 'Afrique', ''),
(176, 'Thaïlande', 'THA', 'Thaïlandaise', 'Asie', ''),
(177, 'Timor oriental', 'TLS', 'Timoraise', 'Asie', ''),
(178, 'Togo', 'TGO', 'Togolaise', 'Afrique', ''),
(179, 'Tonga', 'TON', 'Tongienne', 'Océanie', ''),
(180, 'Trinité-et-Tobago', 'TTO', 'Trinidadienne', 'Amérique du Nord', ''),
(181, 'Tunisie', 'TUN', 'Tunisienne', 'Afrique', ''),
(182, 'Turkménistan', 'TKM', 'Turkmène', 'Asie', ''),
(183, 'Turquie', 'TUR', 'Turque', 'Asie', ''),
(184, 'Tuvalu', 'TUV', 'Tuvaluane', 'Océanie', ''),
(185, 'Ukraine', 'UKR', 'Ukrainienne', 'Europe', ''),
(186, 'Uruguay', 'URY', 'Uruguayenne', 'Amérique du Sud', ''),
(187, 'Vanuatu', 'VUT', 'Vanuatuane', 'Océanie', ''),
(188, 'Vatican', 'VAT', 'Vaticane', 'Europe', ''),
(189, 'Venezuela', 'VEN', 'Vénézuélienne', 'Amérique du Sud', ''),
(191, 'Vietnam', 'VNM', 'Vietnamienne', 'Asie', ''),
(192, 'Yémen', 'YEM', 'Yéménite', 'Asie', ''),
(193, 'Zambie', 'ZMB', 'Zambienne', 'Afrique', ''),
(194, 'Zimbabwe', 'ZWE', 'Zimbabwéenne', 'Afrique', ''),
(195, 'Afghanistan', 'AFG', 'Afghane', 'Asie', '');

-- --------------------------------------------------------

--
-- Structure de la table `personnels`
--

CREATE TABLE `personnels` (
  `id` bigint(20) NOT NULL,
  `matricule_personnel` varchar(20) NOT NULL,
  `prenom_personnel` varchar(50) NOT NULL,
  `nom_personnel` varchar(50) NOT NULL,
  `contact_personnel` varchar(50) DEFAULT NULL,
  `adresse_personnel` varchar(50) DEFAULT NULL,
  `email_personnel` varchar(50) DEFAULT NULL,
  `service_id` bigint(20) DEFAULT NULL,
  `service_parent` varchar(50) DEFAULT NULL,
  `sigle_service_parent` varchar(10) DEFAULT NULL,
  `direction_id` bigint(20) DEFAULT NULL,
  `photo_personnel` varchar(50) DEFAULT NULL,
  `date_arrivee` datetime(6) NOT NULL,
  `active` bit(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `personnels`
--

INSERT INTO `personnels` (`id`, `matricule_personnel`, `prenom_personnel`, `nom_personnel`, `contact_personnel`, `adresse_personnel`, `email_personnel`, `service_id`, `service_parent`, `sigle_service_parent`, `direction_id`, `photo_personnel`, `date_arrivee`, `active`) VALUES
(1, 'MAT-001', 'Abdoulaye', 'Diallo', '771234567', NULL, 'a.diallo@mail.com', 1, 'DSI', 'DSI', 2, NULL, '2024-01-01 00:00:00.000000', b'1'),
(3, 'MAT-002', 'Sader Cissé', 'MBAYE', '771234567', NULL, 'sader@mail.com', 1, 'DGMI', 'GMI', 2, NULL, '2018-06-01 00:00:00.000000', b'1'),
(4, 'MAT-003', 'Alioune Badara', 'NDIAYE', '771234567', NULL, 'abndiaye@mail.com', 1, 'DPAF', 'B2', 4, NULL, '2018-06-01 00:00:00.000000', b'1'),
(5, 'MAT-004', 'Mamadou mm', 'DIAGNE mm', '77 mm', 'SDF mm', 'mdiagne@gmail.com mm', 1, 'DPAF', 'DPAF mm', 2, '607b1db4-27d1-4d51-aea3-55135e7dc332.png', '1998-01-01 00:00:00.000000', b'1'),
(6, 'MAT-005', 'Mademba', 'NDOYE', '77', 'SDF', 'mndoye@gmail.com', 1, 'DPETV', 'DPTV', 3, '7b307310-59ad-4e4d-8758-281333601c01_02.jpg', '2018-06-01 00:00:00.000000', b'1'),
(7, 'MAT-006', 'Moustapha', 'SOW', '70', 'Thies', 'msow@gmail.com', 1, 'DRH', 'DRH', 4, '7e60cf66-6a10-4304-a86f-46980ca2b8a9_219983.png', '2018-06-01 00:00:00.000000', b'1');

-- --------------------------------------------------------

--
-- Structure de la table `refresh_tokens`
--

CREATE TABLE `refresh_tokens` (
  `id` bigint(20) NOT NULL,
  `expiry_date` datetime(6) DEFAULT NULL,
  `token` varchar(500) NOT NULL,
  `user_id` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `regimes`
--

CREATE TABLE `regimes` (
  `id` bigint(20) NOT NULL,
  `categorie` varchar(50) NOT NULL,
  `desc_regime` varchar(50) DEFAULT NULL,
  `document` longtext DEFAULT NULL,
  `nom_regime` longtext DEFAULT NULL,
  `objet_regime` longtext DEFAULT NULL,
  `pays` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `revoked_tokens`
--

CREATE TABLE `revoked_tokens` (
  `id` bigint(20) NOT NULL,
  `expires_at` datetime(6) NOT NULL,
  `revoked_at` datetime(6) NOT NULL,
  `token` varchar(500) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `roles`
--

CREATE TABLE `roles` (
  `id` bigint(20) NOT NULL,
  `desc_role` varchar(50) DEFAULT NULL,
  `nom_role` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `roles`
--

INSERT INTO `roles` (`id`, `desc_role`, `nom_role`) VALUES
(1, 'Administrateur', 'ADMIN'),
(2, 'Utilisateur', 'USER'),
(3, 'Secrétariat particulier du CSA', 'SP_CSA'),
(4, 'Secrétaire de brigade', 'SecretaireDeBrigade'),
(5, 'Fichier', 'FICHIER'),
(8, 'Chef de brigade', 'ChefDeBrigade'),
(9, 'Chef de service', 'ChefDeService'),
(10, 'Role 8', 'ROLE_8'),
(11, 'Role 09', 'ROLE_9'),
(12, 'Role 10 mMM', 'ROLE_10'),
(13, 'Role 13', 'ROLE_13');

-- --------------------------------------------------------

--
-- Structure de la table `services`
--

CREATE TABLE `services` (
  `id` bigint(20) NOT NULL,
  `contact_service` varchar(30) DEFAULT NULL,
  `desc_service` varchar(100) NOT NULL,
  `fonction_chef_service` varchar(100) DEFAULT NULL,
  `grade_chef_service` varchar(50) DEFAULT NULL,
  `nom_chef_service` varchar(50) DEFAULT NULL,
  `nom_service` varchar(50) DEFAULT NULL,
  `sigle_service` varchar(20) NOT NULL,
  `statut_chef_service` varchar(30) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `services`
--

INSERT INTO `services` (`id`, `contact_service`, `desc_service`, `fonction_chef_service`, `grade_chef_service`, `nom_chef_service`, `nom_service`, `sigle_service`, `statut_chef_service`) VALUES
(1, '77 529 00 37', 'Commissariat Spécial de l\'Aéroport International Blaise Diagne', 'Commissaire Special de l\'AIBD', 'Commissaire de Police Divisionnaire', 'Waly CAMARA', 'Commissariat Spécial de l\'AIBD', 'CSA', 'Mr'),
(2, '77 529 14 45', 'Brigade Speciale du Commissariat Special de l\'AIBD', 'Chef de le Brigade Speciale du CSA', 'Lieutenant de Police', 'Medoune DIAW', 'Brigade Speciale du CSA', 'BS', 'Mr'),
(3, '77 529 02 77', 'Premiere brigade d\'arraisonnement du CSA', 'Commandant de la premiere brigade d\'arraisonnement du CSA', 'Lieutenant de Police', 'Ibrahima DABO', 'Brigade 1', 'B1', 'Mr'),
(4, '77 529 02 78', 'Deuxieme brigade d\'arraisonnement du CSA', 'Commandant de la deuxieme brigade d\'arraisonnement du CSA', 'Lieutenant de Police', 'Rene NDIONE', 'Brigade 2', 'B2', 'Mr'),
(5, '77 529 02 79', 'Troisieme brigade d\'arraisonnement du CSA', 'Commandant de la troisieme brigade d\'arraisonnement du CSA', 'Lieutenant de Police', 'Seydou Nourou', 'Brigade 3', 'B3', 'Mr'),
(6, 'NEANT mm', 'Centre de Monitoring et de Profiling du CSA mm', 'Chef du Centre de Monitoring et de Profiling du CSA mm', 'Capitaine de Police mm', 'Amidou Barka BA mm', 'Centre de Monitoring et de Profiling mm', 'CMP mm', 'Mr'),
(7, '77', 'Service 07', 'Chef de service 7', 'Grade 07', 'Chef 7', 'Service 7', 'S7', 'NR');

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) NOT NULL,
  `prenom` varchar(50) NOT NULL,
  `nom` varchar(50) NOT NULL,
  `contact` varchar(30) DEFAULT NULL,
  `role` varchar(20) NOT NULL,
  `service_id` bigint(20) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `last_login_at` datetime DEFAULT NULL,
  `password_last_changed` datetime DEFAULT NULL,
  `force_password_change` bit(1) NOT NULL,
  `active` bit(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `prenom`, `nom`, `contact`, `role`, `service_id`, `username`, `password`, `last_login_at`, `password_last_changed`, `force_password_change`, `active`) VALUES
(1, 'Abdoulaye', 'Diallo', '77 973 73 33', 'ADMIN', 1, 'admin', '$2a$10$P7z4PPftM2THkc4jxSMqsuF9u.3OnLIvlLN.JDV7YCoC1FMEyZV6u', '2026-01-08 00:28:01', '2025-12-30 21:39:09', b'0', b'1'),
(4, 'Moustapha', 'DIALLO', '77', 'USER', 1, 'mdiallo', '$2a$10$O0RrwaT1HwgJnuLn55eo9uPQVo3eFsZsuMUIlLBQj3joEO53rSi0C', '2026-01-08 00:28:30', '2026-01-01 22:19:08', b'1', b'1'),
(5, 'Moustapha', 'DIATTA', '77', 'FICHIER', 3, 'mdiatta', '$2a$10$O0RrwaT1HwgJnuLn55eo9uPQVo3eFsZsuMUIlLBQj3joEO53rSi0C', '2026-02-02 03:14:29', '2026-02-02 03:14:29', b'0', b'1'),
(6, 'Yankhouba', 'SANE', '77', 'FICHIER', 3, 'ysane', '$2a$10$g7CPLYmfyZso4gyGm5qSKuN6r/UgWFRAv1s99CGITudWbb./.cBnK', '2026-01-24 09:36:26', '2026-01-24 09:36:26', b'1', b'1'),
(7, 'Alkhassimou', 'BEYE', '78', 'USER', 4, 'abeye', '$2a$10$05ro6IFL5sWYt3rYFs1erud.HyaEzU.avhHYVi5x.6Nq7FaVHj97S', '2026-02-02 02:50:40', '2026-02-02 02:50:40', b'0', b'1'),
(9, 'Kaba', 'KOTO', '76 012 13 13', 'USER', 6, 'user1', '$2a$10$A0hWUQ.E7pQRRzvsyJS1w.jWSU1O6Tvf6BfHjV9LPQhJ1kP7Wyq2i', '2026-01-25 03:07:37', '2026-01-25 03:07:37', b'0', b'1'),
(10, 'Cheikh Tidiane', 'THIOUF', '78', 'SP_CSA', 1, 'ctthiouf', '$2a$10$RL5YfJpOfenuPwzWmXbyBOXjSiYyo6/TBEdFuyrwGcPdkXyA2A2wi', '2026-01-25 03:18:18', '2026-01-25 03:18:18', b'0', b'1'),
(11, 'Malang', 'MANE', '78', 'FICHIER', 7, 'malang', '$2a$10$jP6G7urN0K63Byym6vZ2tObl9g8F1bKGeR8Ja8dOhVJpQ5ewRAvuK', '2026-02-01 23:01:33', '2026-02-23 21:53:33', b'0', b'0'),
(12, 'Ahmadou', 'GUEYE', '77', 'FICHIER', 5, 'ahgueye', '$2a$10$kFUbrOPh4IhDllJWLowpBeFaEeT2udQzGu7ONRIEZ/K5uC9ms5x3C', NULL, '2026-03-09 11:59:32', b'0', b'1');

-- --------------------------------------------------------

--
-- Structure de la table `vols`
--

CREATE TABLE `vols` (
  `id` bigint(20) NOT NULL,
  `code_vol` varchar(30) DEFAULT NULL,
  `desc_vol` text DEFAULT NULL,
  `provenance_destination` varchar(120) DEFAULT NULL,
  `zone` varchar(20) DEFAULT NULL,
  `compagnie_id` bigint(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `vols`
--

INSERT INTO `vols` (`id`, `code_vol`, `desc_vol`, `provenance_destination`, `zone`, `compagnie_id`) VALUES
(1, 'AF 718', 'Air France - Paris - Dakar', 'Paris / Dakar', 'ARRIVEE', 1),
(2, 'AF 719', 'Air France - Dakar - Paris', 'Dakar / Paris', 'DEPART', 1),
(3, 'HC 403', 'Air Senegal Dakar - France', 'Dakar - France', 'DEPART', 7),
(4, 'HC 404', 'Air Senegal Paris - Dakar', 'Paris - Dakar', 'ARRIVEE', 7),
(5, 'AT 500', 'Vol Rayal Air Maroc', 'Dakar - Casablanca', 'DEPART', 5),
(6, '2J 566', 'Vol d\'Air Burkina', 'NR', 'ARRIVEE', 2),
(7, '2J 525', 'Vol d\'Air Burkina', 'NR', 'ARRIVEE', 2),
(8, '2J 526', 'Vol d\'Air Burkina', 'NR', 'DEPART', 2),
(9, '2J 528', 'Vol d\'Air Burkina', 'NR', 'DEPART', 2),
(10, 'AF 713', 'Vol d\'Air France', 'Dakar - Paris', 'DEPART', 3),
(11, 'AH 5010', 'Vol d\'Air Algerie', 'Alger - Dakar', 'ARRIVEE', 4),
(12, 'AH 5011', 'Vol d\'Air Algerie', 'Dakar - Alger', 'DEPART', 4),
(13, 'AT 501', 'Vol Rayal Air Maroc', 'Casablanca - Dakar', 'ARRIVEE', 5),
(14, 'AT 502', 'Vol Rayal Air Maroc', 'Dakar - Casablanca', 'DEPART', 5),
(15, 'AT 503', 'Vol Rayal Air Maroc', 'Casablanca - Dakar', 'ARRIVEE', 5),
(16, 'ET 909', 'Vol d\'Ethiopian Airlines', 'Bamako - Dakar', 'ARRIVEE', 6),
(17, 'ET 908', 'Vol d\'Ethiopian Airlines', 'Dakar - Adis Abeba', 'DEPART', 6),
(18, 'HC 105', 'Vol d\'Air Senegal', 'Conakry - Dakar', 'ARRIVEE', 7),
(19, 'HC 405', 'Vol d\'Air Senegal', 'Dakar - Bruxelles', 'DEPART', 7),
(20, 'HC 204', 'Vol d\'Air Senegal', 'Banjul - Dakar', 'ARRIVEE', 7),
(21, 'HC 306', 'Vol d\'Air Senegal', 'Abidjan - Dakar', 'ARRIVEE', 7),
(23, 'HC 207', 'Vol d\'Air Senegal', 'Conakry - Dakar', 'ARRIVEE', 7),
(24, 'HC 206', 'Vol d\'Air Senegal', 'Dakar - Conakry', 'DEPART', 7),
(25, 'HC 410', 'Vol d\'Air Senegal', 'Praia - Dakar', 'ARRIVEE', 7),
(26, 'HC 210', 'Vol d\'Air Senegal', 'Conakry - Dakar', 'ARRIVEE', 7),
(27, 'HC 406', 'Vol d\'Air Senegal', 'Dakar - Bruxelles', 'DEPART', 7),
(28, 'HC 209', 'Vol d\'Air Senegal', 'Dakar - Conakry', 'DEPART', 7),
(29, 'HC 2005', 'Vol d\'Air Senegal', 'Madrid - Dakar', 'ARRIVEE', 7),
(30, 'HC 308', 'Vol d\'Air Senegal', 'Bamako - Dakar', 'ARRIVEE', 7),
(31, 'HC 332', 'Vol d\'Air Senegal', 'Casablanca - Dakar', 'ARRIVEE', 7),
(32, 'KP 053', 'Vol d\'ASKY', 'Dakar - Lome', 'DEPART', 10),
(33, 'NO 4420', 'Vol NEOS', 'Milan - Dakar', 'ARRIVEE', 32),
(34, 'TO 8020', 'Vol Transavia', 'Nantes - Dakar', 'ARRIVEE', 18),
(35, 'TP 1483', 'Vol TAP Portugal', 'Lisbone - Dakar', 'ARRIVEE', 17),
(36, 'P4 7771', 'Vol d\'AIR PEACE', 'Banjul - Dakar', 'ARRIVEE', 14),
(37, 'IB 0921', 'Vol d\'Iberia', 'Madrid - Dakar', 'ARRIVEE', 9),
(38, 'L6 105', 'Vol Mauritania Airlines', 'Conakry - Dakar', 'ARRIVEE', 12),
(39, 'AZ 854', 'Vol d\'ITA Airways', 'Rome - Dakar', 'ARRIVEE', 21),
(40, 'VLG 7886', 'Vol Vueling', 'Barcelone - Dakar', 'ARRIVEE', 20),
(41, 'SN 201', 'Vol Brussels Airlines', 'Brussels - Dakar', 'ARRIVEE', 16),
(42, 'HF 700', 'Vol d\'Air Core d\'Ivoire', 'Abidjan - Dakar', 'ARRIVEE', 8),
(43, 'KP 052', 'Vol d\'ASKY', 'Lome - Dakar', 'ARRIVEE', 10),
(44, 'KP 050', 'Vol d\'ASKY', 'Lome - Dakar', 'ARRIVEE', 10),
(45, 'L6 104', 'Vol de Mauritania Airlines', 'Nouakchott - Dakar', 'ARRIVEE', 12),
(46, 'TO 8022', 'Vol de Transavia', 'Lyon - Dakar', 'ARRIVEE', 18),
(47, 'R2 3032', 'Vol Transair', 'Conakry - Dakar', 'ARRIVEE', 15),
(48, 'IB 0919', 'Vol d\'Iberia', 'Madrid - Dakar', 'ARRIVEE', 9),
(49, 'TO 8026', 'Vol de Transavia', 'Marseille - Dakar', 'ARRIVEE', 18),
(50, 'TO 8028', 'Vol de Transavia', 'Lille - Dakar', 'ARRIVEE', 18),
(51, 'TB 2045', 'Vol de TUI Fly', 'Brussels - Dakar', 'ARRIVEE', 28),
(52, 'DL 216', 'Vol de DELTA', 'New York - Dakar', 'ARRIVEE', 23),
(53, 'DL 217', 'Vol de DELTA', 'Dakar - New York', 'DEPART', 23),
(54, 'HC 216', 'Vol d\'Air Senegal', 'Conakry', 'ARRIVEE', 7),
(55, 'HC 214', 'Vol d\'Air Senegal', 'Ouagadougou - Dakar', 'ARRIVEE', 7),
(56, 'HC 310', 'Vol d\'Air Senegal', 'Bamako - Dakar', 'ARRIVEE', 7),
(57, 'TK 503', 'Vol de Turkish Airlines', 'Istanbul - Dakar', 'ARRIVEE', 22),
(58, 'EK 797', 'Vol d\'Emirates', 'Conakry - Dakar', 'ARRIVEE', 25),
(59, 'TO 8024', 'Vol de Transavia', 'Toulouse - Dakar', 'ARRIVEE', 18),
(60, 'HC 309', 'Vol d\'Air Senegal', 'Dakar - Bamako', 'DEPART', 7),
(61, 'UA 460', 'Vol de United Airlines', 'Washington - Dakar', 'DEPART', 46),
(62, 'EK 795', 'Vol d\'Emirates', 'Conakry - Dakar', 'ARRIVEE', 25),
(63, 'KP 055', 'Vol d\'ASKY', '', 'ARRIVEE', 10),
(64, 'TK 501', 'Vol de Turkish Airlines', 'Istambul - Dakar', 'ARRIVEE', 22),
(65, 'R2 2222', 'Vol Transair', 'Praia - Dakar', 'ARRIVEE', 15),
(66, 'TO 8031', 'Vol TO', 'Dakar - Bordeau', 'DEPART', 18),
(67, 'TO 8027', 'TO Marselle', 'Dakar - Marseille', 'DEPART', 18),
(68, 'TO 8023', 'TO Lyon', 'Dakar - Lyon', 'DEPART', 18),
(69, 'TO 8021', 'TO Nantes', 'Dakar - Nantes', 'DEPART', 18);

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `audit_flux`
--
ALTER TABLE `audit_flux`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `audit_logs`
--
ALTER TABLE `audit_logs`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `compagnies`
--
ALTER TABLE `compagnies`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UK_486sakp1gkt9m8yk2f1rpipdm` (`nom_compagnie`);

--
-- Index pour la table `conditions`
--
ALTER TABLE `conditions`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `directions`
--
ALTER TABLE `directions`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `documents`
--
ALTER TABLE `documents`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `flux`
--
ALTER TABLE `flux`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FKk96darf098fo76c813h965y2k` (`user_id`),
  ADD KEY `FKcxlvaamd5s5icc30gx81hg0gp` (`vol_id`);

--
-- Index pour la table `historique_impressions`
--
ALTER TABLE `historique_impressions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FKmxatnggfi686rdyvhp6tlr6bg` (`personnel_id`);

--
-- Index pour la table `pays`
--
ALTER TABLE `pays`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UKq3k07wot6edeugqwyrr722pj6` (`nom_pays`);

--
-- Index pour la table `personnels`
--
ALTER TABLE `personnels`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UK_d6avod2xg7rsy0b1qdpxh003k` (`matricule_personnel`),
  ADD KEY `FK22b1arskt8jydoy3640qmfbdn` (`service_id`),
  ADD KEY `FK7eeqpxaaand7bfam8cg5w40x4` (`direction_id`);

--
-- Index pour la table `refresh_tokens`
--
ALTER TABLE `refresh_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UK_ghpmfn23vmxfu3spu3lfg4r2d` (`token`),
  ADD KEY `FK1lih5y2npsf8u5o3vhdb9y0os` (`user_id`);

--
-- Index pour la table `regimes`
--
ALTER TABLE `regimes`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `revoked_tokens`
--
ALTER TABLE `revoked_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UK_o7nu95tpd50oqhacdvs5qk1bf` (`token`);

--
-- Index pour la table `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `services`
--
ALTER TABLE `services`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UK_r43af9ap4edm43mmtq01oddj6` (`username`),
  ADD KEY `FKg28emhyfqgy7bu8nv5ol805wt` (`service_id`);

--
-- Index pour la table `vols`
--
ALTER TABLE `vols`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK6d7v2gi1fstgv6ap560tmudll` (`compagnie_id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `audit_flux`
--
ALTER TABLE `audit_flux`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT pour la table `audit_logs`
--
ALTER TABLE `audit_logs`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=248;

--
-- AUTO_INCREMENT pour la table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `compagnies`
--
ALTER TABLE `compagnies`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=47;

--
-- AUTO_INCREMENT pour la table `conditions`
--
ALTER TABLE `conditions`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `directions`
--
ALTER TABLE `directions`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `documents`
--
ALTER TABLE `documents`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `flux`
--
ALTER TABLE `flux`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT pour la table `historique_impressions`
--
ALTER TABLE `historique_impressions`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `pays`
--
ALTER TABLE `pays`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=196;

--
-- AUTO_INCREMENT pour la table `personnels`
--
ALTER TABLE `personnels`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT pour la table `refresh_tokens`
--
ALTER TABLE `refresh_tokens`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `regimes`
--
ALTER TABLE `regimes`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `revoked_tokens`
--
ALTER TABLE `revoked_tokens`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `roles`
--
ALTER TABLE `roles`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT pour la table `services`
--
ALTER TABLE `services`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT pour la table `vols`
--
ALTER TABLE `vols`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=70;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `flux`
--
ALTER TABLE `flux`
  ADD CONSTRAINT `FKcxlvaamd5s5icc30gx81hg0gp` FOREIGN KEY (`vol_id`) REFERENCES `vols` (`id`),
  ADD CONSTRAINT `FKk96darf098fo76c813h965y2k` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Contraintes pour la table `historique_impressions`
--
ALTER TABLE `historique_impressions`
  ADD CONSTRAINT `FKmxatnggfi686rdyvhp6tlr6bg` FOREIGN KEY (`personnel_id`) REFERENCES `personnels` (`id`);

--
-- Contraintes pour la table `personnels`
--
ALTER TABLE `personnels`
  ADD CONSTRAINT `FK22b1arskt8jydoy3640qmfbdn` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`),
  ADD CONSTRAINT `FK7eeqpxaaand7bfam8cg5w40x4` FOREIGN KEY (`direction_id`) REFERENCES `directions` (`id`);

--
-- Contraintes pour la table `refresh_tokens`
--
ALTER TABLE `refresh_tokens`
  ADD CONSTRAINT `FK1lih5y2npsf8u5o3vhdb9y0os` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Contraintes pour la table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `FKg28emhyfqgy7bu8nv5ol805wt` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`);

--
-- Contraintes pour la table `vols`
--
ALTER TABLE `vols`
  ADD CONSTRAINT `FK6d7v2gi1fstgv6ap560tmudll` FOREIGN KEY (`compagnie_id`) REFERENCES `compagnies` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
