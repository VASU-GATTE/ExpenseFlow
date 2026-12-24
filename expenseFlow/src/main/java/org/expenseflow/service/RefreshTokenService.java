package org.expenseflow.service;

import org.expenseflow.exception.InvalidCredentialsException;

import org.expenseflow.entity.RefreshToken;
import org.expenseflow.entity.User;
import org.expenseflow.repository.RefreshTokenRepository;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;

@Service
public class RefreshTokenService {

    private final RefreshTokenRepository refreshTokenRepository;

    @Value("${app.jwt.refresh-expiration-ms}")
    private long refreshExpirationMs;

    private final SecureRandom secureRandom = new SecureRandom();

    public RefreshTokenService(
            RefreshTokenRepository refreshTokenRepository) {

        this.refreshTokenRepository = refreshTokenRepository;
    }

    // Generate a secure random refresh token
    public String generateRefreshToken() {

        byte[] randomBytes = new byte[64];

        secureRandom.nextBytes(randomBytes);

        return Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(randomBytes);
    }

    // Hash refresh token using SHA-256
    private String hashToken(String token) {

        try {

            MessageDigest digest =
                    MessageDigest.getInstance("SHA-256");

            byte[] hash = digest.digest(
                    token.getBytes(StandardCharsets.UTF_8)
            );

            return Base64.getEncoder()
                    .encodeToString(hash);

        } catch (NoSuchAlgorithmException ex) {

            throw new IllegalStateException(
                    "SHA-256 algorithm not available", ex
            );
        }
    }

    // Create and store refresh token
    @Transactional
    public String createRefreshToken(User user) {

        String rawToken = generateRefreshToken();

        RefreshToken refreshToken = new RefreshToken();

        refreshToken.setTokenHash(hashToken(rawToken));
        refreshToken.setUser(user);

        refreshToken.setExpiryDate(
                LocalDateTime.now()
                        .plusNanos(refreshExpirationMs * 1_000_000)
        );

        refreshToken.setRevoked(false);

        refreshTokenRepository.save(refreshToken);

        return rawToken;
    }

    // Validate refresh token
    @Transactional(readOnly = true)
    public RefreshToken validateRefreshToken(String rawToken) {

        String hashedToken = hashToken(rawToken);

        RefreshToken refreshToken =
                refreshTokenRepository.findByTokenHash(hashedToken)
                        .orElseThrow(() ->
                                new InvalidCredentialsException(
                                        "Invalid refresh token"
                                ));

        if (refreshToken.isRevoked()) {

            throw new InvalidCredentialsException(
                    "Refresh token has been revoked"
            );
        }

        if (!refreshToken.getExpiryDate()
                .isAfter(LocalDateTime.now())) {

            throw new InvalidCredentialsException(
                    "Refresh token has expired"
            );
        }

        return refreshToken;
    }

    // Revoke refresh token
    @Transactional
    public void revokeRefreshToken(String rawToken) {

        RefreshToken refreshToken =
                validateRefreshToken(rawToken);

        refreshToken.setRevoked(true);

        refreshTokenRepository.save(refreshToken);
    }


    @Transactional
    public String rotateRefreshToken(String rawToken) {

        String hashedToken = hashToken(rawToken);

        RefreshToken oldToken =
                refreshTokenRepository
                        .findByTokenHashForUpdate(hashedToken)
                        .orElseThrow(() ->
                                new InvalidCredentialsException(
                                        "Invalid refresh token"
                                ));

        // Check whether already revoked
        if (oldToken.isRevoked()) {
            throw new InvalidCredentialsException(
                    "Refresh token has been revoked"
            );
        }

        // Check expiry
        if (!oldToken.getExpiryDate()
                .isAfter(LocalDateTime.now())) {

            throw new InvalidCredentialsException(
                    "Refresh token has expired"
            );
        }

        User user = oldToken.getUser();

        // Revoke old refresh token
        oldToken.setRevoked(true);

        refreshTokenRepository.save(oldToken);

        // Generate replacement refresh token
        return createRefreshToken(user);
    }
}