-- Script untuk reset Liquibase changelog
-- Jalankan sebagai user myhybrid

-- Hapus semua data dari table Liquibase
DELETE FROM DATABASECHANGELOG;
DELETE FROM DATABASECHANGELOGLOCK;

-- Hapus table dan index yang sudah ada
DROP INDEX IDX_USERS_ACTIVE;
DROP INDEX IDX_USERS_EMAIL;
DROP INDEX IDX_USERS_USERNAME;
DROP TABLE USERS;

-- Commit changes
COMMIT;
