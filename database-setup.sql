-- Script untuk setup database Oracle
-- Jalankan sebagai DBA atau SYS user

-- 1. Buat user baru
DROP USER myhybrid CASCADE;
CREATE USER myhybrid IDENTIFIED BY password;

-- 2. Berikan privilege dasar
GRANT CONNECT, RESOURCE TO myhybrid;

-- 3. Berikan privilege untuk CREATE TABLE, SEQUENCE
GRANT CREATE TABLE, CREATE SEQUENCE TO myhybrid;

-- 4. Berikan unlimited quota pada tablespace USERS
GRANT UNLIMITED TABLESPACE TO myhybrid;

-- 5. Berikan privilege untuk CREATE SESSION
GRANT CREATE SESSION TO myhybrid;

-- 6. Berikan privilege untuk CREATE VIEW (opsional)
GRANT CREATE VIEW TO myhybrid;

-- 7. Commit changes
COMMIT;

-- Verifikasi user dan privileges
SELECT username, account_status FROM dba_users WHERE username = 'MYHYBRID';
SELECT grantee, privilege FROM dba_sys_privs WHERE grantee = 'MYHYBRID';
SELECT grantee, privilege FROM dba_role_privs WHERE grantee = 'MYHYBRID';
