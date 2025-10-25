# Setup Database Oracle untuk My Hybrid Application

## Masalah yang Ditemukan

Error `ORA-01950: no privileges on tablespace 'USERS'` terjadi karena user database tidak memiliki privilege yang cukup untuk menggunakan tablespace USERS.

## Solusi yang Tersedia

### Solusi 1: Setup Database Oracle dengan Privilege yang Benar

Jalankan script SQL berikut sebagai DBA atau SYS user:

```sql
-- 1. Hapus user lama jika ada
DROP USER myhybrid CASCADE;

-- 2. Buat user baru
CREATE USER myhybrid IDENTIFIED BY password;

-- 3. Berikan privilege dasar
GRANT CONNECT, RESOURCE TO myhybrid;

-- 4. Berikan privilege untuk CREATE TABLE, SEQUENCE
GRANT CREATE TABLE, CREATE SEQUENCE TO myhybrid;

-- 5. Berikan unlimited quota pada tablespace USERS
GRANT UNLIMITED TABLESPACE TO myhybrid;

-- 6. Berikan privilege untuk CREATE SESSION
GRANT CREATE SESSION TO myhybrid;

-- 7. Berikan privilege untuk CREATE VIEW (opsional)
GRANT CREATE VIEW TO myhybrid;

-- 8. Commit changes
COMMIT;
```

### Solusi 2: Gunakan H2 Database untuk Development/Testing

Aplikasi sudah dikonfigurasi untuk menggunakan H2 database untuk testing. Untuk development, Anda bisa:

1. **Update application.properties untuk development:**
```properties
# Database Configuration - H2 (for development)
spring.datasource.url=jdbc:h2:mem:devdb;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
spring.datasource.username=sa
spring.datasource.password=
spring.datasource.driver-class-name=org.h2.Driver

# JPA Configuration
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=true

# H2 Console (for debugging)
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console

# Disable Liquibase untuk H2
spring.liquibase.enabled=false
```

2. **Tambahkan H2 dependency di pom.xml:**
```xml
<dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>runtime</scope>
</dependency>
```

### Solusi 3: Gunakan Oracle dengan Tablespace Khusus

Jika Anda ingin tetap menggunakan Oracle, buat tablespace khusus:

```sql
-- 1. Buat tablespace khusus
CREATE TABLESPACE myhybrid_ts
DATAFILE 'myhybrid_ts.dbf' SIZE 100M
AUTOEXTEND ON NEXT 10M MAXSIZE 1G;

-- 2. Buat user dengan tablespace khusus
CREATE USER myhybrid IDENTIFIED BY password
DEFAULT TABLESPACE myhybrid_ts
QUOTA UNLIMITED ON myhybrid_ts;

-- 3. Berikan privilege
GRANT CONNECT, RESOURCE TO myhybrid;
GRANT CREATE TABLE, CREATE SEQUENCE TO myhybrid;
GRANT CREATE SESSION TO myhybrid;

-- 4. Update application.properties
spring.datasource.url=jdbc:oracle:thin:@localhost:1521/XEPDB1
spring.datasource.username=myhybrid
spring.datasource.password=password
```

## Status Build Saat Ini

✅ **BUILD BERHASIL** - Aplikasi sudah bisa di-build dengan konfigurasi test yang menggunakan H2 database.

## Cara Menjalankan Aplikasi

### 1. Untuk Development dengan H2 Database:
```bash
# Update application.properties dengan konfigurasi H2
mvn spring-boot:run
```

### 2. Untuk Production dengan Oracle Database:
```bash
# Pastikan Oracle database sudah setup dengan benar
# Jalankan script database-setup.sql sebagai DBA
mvn spring-boot:run
```

### 3. Akses H2 Console (jika menggunakan H2):
- URL: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:testdb`
- Username: `sa`
- Password: (kosong)

## Testing

Aplikasi sudah dikonfigurasi untuk testing dengan H2 database:
```bash
mvn test
```

## Troubleshooting

### Error ORA-01950
- **Penyebab**: User tidak memiliki privilege pada tablespace USERS
- **Solusi**: Jalankan script database-setup.sql sebagai DBA

### Error Connection Refused
- **Penyebab**: Oracle database tidak berjalan atau port salah
- **Solusi**: Cek status Oracle service dan port 1521

### Error Invalid Username/Password
- **Penyebab**: Kredensial database salah
- **Solusi**: Update username/password di application.properties

## Rekomendasi

Untuk development, gunakan H2 database karena:
- Setup mudah, tidak perlu Oracle
- Testing lebih cepat
- Tidak memerlukan privilege khusus
- Bisa menggunakan H2 console untuk debugging

Untuk production, gunakan Oracle dengan setup yang benar sesuai solusi di atas.
