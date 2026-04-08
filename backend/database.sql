-- Jalankan file ini sekali untuk membuat database dan tabel
-- Bisa diimport lewat phpMyAdmin: Database > Import > pilih file ini

CREATE DATABASE IF NOT EXISTS photography_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE photography_db;

-- Tabel pesan dari contact form
CREATE TABLE IF NOT EXISTS messages (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100)  NOT NULL,
  email      VARCHAR(150)  NOT NULL,
  phone      VARCHAR(30)   DEFAULT NULL,
  subject    VARCHAR(200)  NOT NULL,
  message    TEXT          NOT NULL,
  is_read    TINYINT(1)    NOT NULL DEFAULT 0,
  created_at DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel admins (dengan email sebagai login)
CREATE TABLE IF NOT EXISTS admins (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  username   VARCHAR(100) NOT NULL UNIQUE,
  email      VARCHAR(150) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Tabel gallery
CREATE TABLE IF NOT EXISTS gallery (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  title            VARCHAR(150) NOT NULL,
  category         VARCHAR(80)  NOT NULL,
  description      VARCHAR(255) NOT NULL,
  full_description TEXT         NOT NULL,
  camera           VARCHAR(100) DEFAULT NULL,
  lens             VARCHAR(100) DEFAULT NULL,
  settings         VARCHAR(100) DEFAULT NULL,
  location         VARCHAR(100) DEFAULT NULL,
  created_at       DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Isi data awal gallery
INSERT INTO gallery (title, category, description, full_description, camera, lens, settings, location) VALUES
('Urban Portrait',     'Portrait',   'Candid urban portraiture with natural lighting',   'Shot with natural window light in the heart of the city.',           'Canon EOS R5',    '85mm f/1.4',   'f/1.8 • 1/250s • ISO 320', 'Downtown Studio'),
('Intimate Moments',   'Lifestyle',  'Capturing genuine human connections',               'A candid moment between two people sharing a genuine connection.',   'Sony A7IV',       '50mm f/1.8',   'f/2.0 • 1/500s • ISO 100', 'Park Setting'),
('Fashion Editorial',  'Commercial', 'High-end fashion and commercial work',              'Professional fashion editorial shoot with professional styling.',     'Nikon Z9',        '70mm f/2.8',   'f/2.8 • 1/1000s • ISO 200','Professional Studio'),
('Studio Elegance',    'Portrait',   'Professional studio portrait sessions',             'A sophisticated studio portrait with controlled lighting setup.',     'Canon EOS R3',    '135mm f/1.8',  'f/2.0 • 1/160s • ISO 100', 'Professional Studio'),
('Street Photography', 'Lifestyle',  'Documentary style street photography',              'Raw and authentic street photography capturing everyday life.',       'Fujifilm X-Pro3', '35mm f/1.4',   'f/2.0 • 1/250s • ISO 400', 'City Streets'),
('Corporate Profiles', 'Commercial', 'Professional corporate photography',                'Corporate headshots and team photography for professional companies.','Sony A1',         '50mm f/1.2',   'f/1.8 • 1/200s • ISO 160', 'Corporate Office');
