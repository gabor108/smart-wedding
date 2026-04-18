CREATE TABLE IF NOT EXISTS `guests` (
  `id` varchar(100) NOT NULL,
  `name` varchar(255) NOT NULL,
  `hasOpened` tinyint(1) DEFAULT 0,
  `openTime` datetime DEFAULT NULL,
  `rsvpStatus` tinyint(1) DEFAULT NULL,
  `guestCount` int(11) DEFAULT 0,
  `kids0to3` int(11) DEFAULT 0,
  `allergies` text DEFAULT NULL,
  `additionalNotes` text DEFAULT NULL,
  `updatedAt` datetime DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
