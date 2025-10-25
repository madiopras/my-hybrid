# API Login Debug - My Hybrid Application

## 📋 API Endpoints yang Tersedia

### 1. **POST /api/auth/login** - Login User
**URL:** `http://localhost:8080/api/auth/login`
**Method:** `POST`
**Content-Type:** `application/json`

**Request Body:**
```json
{
  "usernameOrEmail": "admin",
  "password": "password"
}
```

**Response Success (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "type": "Bearer",
  "id": 1,
  "username": "admin",
  "email": "admin@myhybrid.com",
  "firstName": "Admin",
  "lastName": "User"
}
```

**Response Error (400):**
```json
{
  "error": "Username atau password salah"
}
```

### 2. **POST /api/auth/register** - Register User
**URL:** `http://localhost:8080/api/auth/register`
**Method:** `POST`
**Content-Type:** `application/json`

### 3. **GET /api/auth/check-username** - Check Username Availability
**URL:** `http://localhost:8080/api/auth/check-username?username=admin`
**Method:** `GET`

### 4. **GET /api/auth/check-email** - Check Email Availability
**URL:** `http://localhost:8080/api/auth/check-email?email=admin@myhybrid.com`
**Method:** `GET`

### 5. **GET /api/auth/validate-token** - Validate JWT Token
**URL:** `http://localhost:8080/api/auth/validate-token`
**Method:** `GET`
**Headers:** `Authorization: Bearer <token>`

## 🔍 Debug Login Issues

### **Data User Default:**
- **Username:** `admin`
- **Email:** `admin@myhybrid.com`
- **Password:** `password`
- **Encrypted Password:** `$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi`

### **Kemungkinan Penyebab Login Gagal:**

#### 1. **Database Connection Issue**
```bash
# Cek apakah aplikasi bisa connect ke database
# Error yang mungkin muncul:
# - ORA-01950: no privileges on tablespace 'USERS'
# - Connection refused
# - Invalid username/password
```

#### 2. **Liquibase Migration Issue**
```bash
# Cek apakah table USERS sudah dibuat dengan benar
# Cek apakah data admin sudah ter-insert
```

#### 3. **Password Encoding Issue**
```bash
# Password di database sudah di-encrypt dengan BCrypt
# Pastikan password yang dikirim adalah plain text "password"
```

#### 4. **Security Configuration Issue**
```bash
# Cek apakah AuthenticationManager sudah dikonfigurasi dengan benar
# Cek apakah CustomUserDetailsService sudah bekerja
```

## 🛠️ Langkah Debug

### **Step 1: Cek Database Connection**
```bash
# Jalankan aplikasi dan lihat log
mvn spring-boot:run

# Cek apakah ada error database connection
# Cek apakah Liquibase migration berhasil
```

### **Step 2: Test API dengan cURL**
```bash
# Test login API
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "usernameOrEmail": "admin",
    "password": "password"
  }'

# Expected response:
# {
#   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
#   "type": "Bearer",
#   "id": 1,
#   "username": "admin",
#   "email": "admin@myhybrid.com",
#   "firstName": "Admin",
#   "lastName": "User"
# }
```

### **Step 3: Cek Database Data**
```sql
-- Connect ke Oracle database sebagai myhybrid user
-- Cek apakah table USERS ada
SELECT * FROM USERS;

-- Cek apakah data admin ada
SELECT USERNAME, EMAIL, FIRST_NAME, LAST_NAME FROM USERS WHERE USERNAME = 'admin';

-- Cek password hash
SELECT USERNAME, PASSWORD FROM USERS WHERE USERNAME = 'admin';
```

### **Step 4: Test dengan H2 Database (Alternative)**
```bash
# Update application.properties untuk menggunakan H2
# Kemudian jalankan aplikasi
mvn spring-boot:run

# Akses H2 console di: http://localhost:8080/h2-console
# JDBC URL: jdbc:h2:mem:devdb
# Username: sa
# Password: (kosong)
```

## 🔧 Solusi untuk Masalah Login

### **Solusi 1: Reset Database Oracle**
```sql
-- Jalankan sebagai DBA
DROP USER myhybrid CASCADE;
CREATE USER myhybrid IDENTIFIED BY password;
GRANT CONNECT, RESOURCE TO myhybrid;
GRANT CREATE TABLE, CREATE SEQUENCE TO myhybrid;
GRANT UNLIMITED TABLESPACE TO myhybrid;
GRANT CREATE SESSION TO myhybrid;
COMMIT;
```

### **Solusi 2: Gunakan H2 Database untuk Development**
```properties
# Update src/main/resources/application.properties
spring.datasource.url=jdbc:h2:mem:devdb;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
spring.datasource.username=sa
spring.datasource.password=
spring.datasource.driver-class-name=org.h2.Driver
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=create-drop
spring.liquibase.enabled=false
spring.h2.console.enabled=true
```

### **Solusi 3: Debug Authentication**
```java
// Tambahkan logging di AuthService.authenticateUser()
public UserPrincipal authenticateUser(LoginRequest loginRequest) {
    System.out.println("Login attempt: " + loginRequest.getUsernameOrEmail());
    
    Authentication authentication = authenticationManager.authenticate(
        new UsernamePasswordAuthenticationToken(
            loginRequest.getUsernameOrEmail(),
            loginRequest.getPassword()
        )
    );
    
    System.out.println("Authentication successful: " + authentication.getName());
    SecurityContextHolder.getContext().setAuthentication(authentication);
    return (UserPrincipal) authentication.getPrincipal();
}
```

## 📱 Test dengan Frontend Angular

### **Login Form Data:**
```typescript
// Frontend akan mengirim data seperti ini:
{
  "usernameOrEmail": "admin",
  "password": "password"
}
```

### **Expected Response:**
```typescript
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "type": "Bearer",
  "id": 1,
  "username": "admin",
  "email": "admin@myhybrid.com",
  "firstName": "Admin",
  "lastName": "User"
}
```

## 🚨 Common Issues & Solutions

### **Issue 1: "Username atau password salah"**
**Penyebab:** 
- User tidak ada di database
- Password tidak match
- Database connection issue

**Solusi:**
- Cek data di database
- Pastikan password plain text "password"
- Cek database connection

### **Issue 2: "Connection refused"**
**Penyebab:**
- Oracle database tidak berjalan
- Port salah
- Network issue

**Solusi:**
- Start Oracle database service
- Cek port 1521
- Gunakan H2 database untuk development

### **Issue 3: "ORA-01950: no privileges"**
**Penyebab:**
- User tidak memiliki privilege tablespace

**Solusi:**
- Jalankan script database-setup.sql sebagai DBA
- Gunakan H2 database untuk development

## 📞 Support

Jika masih ada masalah, cek:
1. Log aplikasi untuk error details
2. Database connection status
3. User data di database
4. Network connectivity
