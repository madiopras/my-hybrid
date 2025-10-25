# My Hybrid Application

Aplikasi hybrid yang menggabungkan Spring Boot sebagai backend dengan Angular sebagai frontend, menggunakan Oracle Database, JWT Authentication, dan Liquibase untuk database migration.

## Teknologi yang Digunakan

### Backend
- **Spring Boot 3.5.6** - Framework Java
- **Spring Security** - Authentication & Authorization
- **Spring Data JPA** - Database ORM
- **JWT (JSON Web Token)** - Stateless authentication
- **Oracle Database** - Enterprise database
- **Liquibase** - Database migration tool
- **Maven** - Build tool

### Frontend
- **Angular 16.2.0** - Frontend framework
- **PrimeNG 16.7.2** - UI component library
- **PrimeFlex 3.3.1** - CSS utility library
- **PrimeIcons 6.0.1** - Icon library
- **TypeScript 5.1.0** - Programming language

## Struktur Project

```
my-hybrid/
├── src/
│   ├── main/
│   │   ├── java/com/diosads/my_hybrid/
│   │   │   ├── controller/          # REST Controllers
│   │   │   ├── dto/                 # Data Transfer Objects
│   │   │   ├── entity/              # JPA Entities
│   │   │   ├── repository/          # Data Repositories
│   │   │   ├── security/            # Security Configuration
│   │   │   ├── service/             # Business Logic
│   │   │   └── MyHybridApplication.java
│   │   ├── resources/
│   │   │   ├── db/changelog/        # Liquibase changelogs
│   │   │   ├── static/              # Built Angular files (auto-generated)
│   │   │   └── application.properties
│   │   └── frontend/                # Angular source code
│   │       └── src/
│   │           ├── app/
│   │           │   ├── components/  # Angular components
│   │           │   │   ├── dashboard/    # Dashboard component
│   │           │   │   ├── login/        # Login component
│   │           │   │   └── register/     # Register component
│   │           │   ├── models/      # TypeScript interfaces
│   │           │   ├── services/    # Angular services
│   │           │   └── app.routes.ts
│   │           ├── assets/          # Static assets
│   │           ├── index.html
│   │           ├── main.ts
│   │           └── styles.css
│   └── test/                        # Test files
├── pom.xml                          # Maven configuration
└── README.md
```

## Setup dan Instalasi

### Prerequisites
- Java 21
- Maven 3.6+
- Node.js 18+
- Oracle Database (atau Oracle XE)

### 1. Setup Database Oracle

```sql
-- Buat user database
CREATE USER myhybrid IDENTIFIED BY password;
GRANT CONNECT, RESOURCE TO myhybrid;
GRANT CREATE TABLE, CREATE SEQUENCE TO myhybrid;
GRANT UNLIMITED TABLESPACE TO myhybrid;
```

### 2. Konfigurasi Database

Aplikasi mendukung multiple environment profiles:

#### Production (Oracle Database)
Edit file `src/main/resources/application.properties`:

```properties
# Database Configuration - Oracle
spring.datasource.url=jdbc:oracle:thin:@localhost:1521/XEPDB1
spring.datasource.username=myhybrid
spring.datasource.password=password
```

#### Development (H2 Database)
Untuk development, gunakan profile `dev`:
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

#### Testing (H2 Database)
Untuk testing, gunakan profile `test`:
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=test
```

### 3. Install Dependencies

```bash
# Install Node.js dependencies untuk Angular
cd src/main/frontend
npm install

# Kembali ke root project
cd ../../..
```

### 4. Build dan Run

```bash
# Build dan run aplikasi
mvn clean install
mvn spring-boot:run
```

Aplikasi akan berjalan di `http://localhost:8080`

## Fitur Aplikasi

### 1. User Authentication
- **Login**: Username/email dan password
- **Register**: Form registrasi dengan validasi
- **JWT Token**: Stateless authentication
- **Security**: Protected routes dan endpoints

### 2. Database Management
- **Liquibase**: Automatic database migration
- **Oracle Integration**: Native Oracle database support
- **Entity Management**: JPA entities dengan validation

### 3. Frontend Features
- **Responsive Design**: PrimeNG components dengan PrimeFlex utilities
- **Modern UI**: PrimeNG component library dengan custom styling
- **Form Validation**: Real-time validation dengan PrimeNG validators
- **Route Protection**: Angular route guards
- **Component-based Architecture**: Dashboard, Login, dan Register components

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/check-username?username={username}` - Check username availability
- `GET /api/auth/check-email?email={email}` - Check email availability
- `GET /api/auth/validate-token` - Validate JWT token (protected endpoint)

### Example Request/Response

#### Login Request
```json
POST /api/auth/login
{
  "usernameOrEmail": "admin",
  "password": "password"
}
```

#### Login Response
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "id": 1,
  "username": "admin",
  "email": "admin@myhybrid.com",
  "firstName": "Admin",
  "lastName": "User"
}
```

#### Register Response
```json
{
  "message": "User berhasil didaftarkan!",
  "user": {
    "id": 2,
    "username": "newuser",
    "email": "newuser@example.com",
    "firstName": "New",
    "lastName": "User"
  }
}
```

#### Check Username/Email Response
```json
{
  "available": true,
  "message": "Username tersedia"
}
```

## Demo Account

Untuk testing, gunakan akun demo:
- **Username**: admin
- **Password**: password

## Build Process

### Development
```bash
# Run Angular development server
cd src/main/frontend
npm start

# Run Spring Boot dengan H2 database (terminal terpisah)
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

### Production
```bash
# Build Angular dan copy ke Spring Boot static resources
mvn clean install

# Build menghasilkan JAR file dengan Angular terintegrasi
mvn package

# Run dengan Oracle database
java -jar target/my-hybrid-0.0.1-SNAPSHOT.jar
```

### Build Process
Aplikasi menggunakan Maven Frontend Plugin untuk:
- Install Node.js v18.18.0 dan npm v9.8.1
- Install Angular dependencies dengan `--legacy-peer-deps`
- Build Angular project ke `dist/my-hybrid`
- Copy built files ke `src/main/resources/static`

## Troubleshooting

### 1. Database Connection Error
- **Production (Oracle)**: Pastikan Oracle Database berjalan dan koneksi string benar
- **Development/Test (H2)**: H2 database akan dibuat otomatis di memory
- Cek koneksi string di `application.properties` atau profile yang sesuai
- Pastikan user database memiliki permission yang cukup

### 2. Angular Build Error
- Pastikan Node.js versi 18+ terinstall
- Hapus `node_modules` dan jalankan `npm install` ulang
- Cek file `package.json` dependencies
- Gunakan `--legacy-peer-deps` jika ada dependency conflicts

### 3. JWT Token Error
- Pastikan secret key di `application.properties` sudah diset
- Cek token expiration time
- Pastikan request header `Authorization: Bearer <token>`

### 4. Environment Profile Issues
- **Development**: Gunakan `-Dspring-boot.run.profiles=dev` untuk H2 database
- **Testing**: Gunakan `-Dspring-boot.run.profiles=test` untuk H2 testing database
- **Production**: Default profile menggunakan Oracle database

## Contributing

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.
