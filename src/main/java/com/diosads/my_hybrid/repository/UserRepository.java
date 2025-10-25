package com.diosads.my_hybrid.repository;

import com.diosads.my_hybrid.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Mencari user berdasarkan username
     */
    Optional<User> findByUsername(String username);

    /**
     * Mencari user berdasarkan email
     */
    Optional<User> findByEmail(String email);

    /**
     * Mencari user berdasarkan username atau email
     */
    @Query("SELECT u FROM User u WHERE u.username = :usernameOrEmail OR u.email = :usernameOrEmail")
    Optional<User> findByUsernameOrEmail(@Param("usernameOrEmail") String usernameOrEmail);

    /**
     * Mengecek apakah username sudah ada
     */
    boolean existsByUsername(String username);

    /**
     * Mengecek apakah email sudah ada
     */
    boolean existsByEmail(String email);

    /**
     * Mencari user aktif berdasarkan username
     */
    @Query("SELECT u FROM User u WHERE u.username = :username AND u.isActive = true")
    Optional<User> findActiveUserByUsername(@Param("username") String username);

    /**
     * Mencari user aktif berdasarkan email
     */
    @Query("SELECT u FROM User u WHERE u.email = :email AND u.isActive = true")
    Optional<User> findActiveUserByEmail(@Param("email") String email);
}
