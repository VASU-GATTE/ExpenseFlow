package org.expenseflow.service;

import lombok.RequiredArgsConstructor;
import org.expenseflow.dto.LoginRequest;
import org.expenseflow.dto.LoginResponse;
import org.expenseflow.dto.RegistrationRequest;
import org.expenseflow.entity.User;
import org.expenseflow.exception.EmailAlreadyExistsException;
import org.expenseflow.exception.InvalidCredentialsException;
import org.expenseflow.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepo;
    private final PasswordEncoder passwordEncoder;
    private final JWTService jwtservice;
    private final RefreshTokenService refreshTokenService;

    public Optional<User> findByEmail(String email){
        return userRepo.findByEmail(email);
    }

    public Boolean existsByEmail(String email){
        return userRepo.existsByEmail(email);
    }

    public void register(RegistrationRequest req){
        if(userRepo.existsByEmail(req.getEmail())){
            throw new EmailAlreadyExistsException("Email Already Exists");
        }

        User user= new User();

        user.setName(req.getName());
        user.setEmail(req.getEmail());
        user.setPassword(
                passwordEncoder.encode(req.getPassword())        //Password Hashing
        );
        user.setRole("USER");

        userRepo.save(user);
    }

    public LoginResponse login(LoginRequest request) {

        User user = userRepo.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new InvalidCredentialsException(
                                "Invalid email or password"
                        ));

        // Step 1: Check whether account is locked
        LocalDateTime now = LocalDateTime.now();

        if (user.isAccountLocked()) {

            // Check whether 15 minutes have passed
            if (user.getLockTime() != null &&
                    user.getLockTime().plusMinutes(15).isAfter(now)) {

                throw new InvalidCredentialsException(
                        "Invalid email or password"
                );
            }

            // Unlock account after 15 minutes
            user.setAccountLocked(false);
            user.setFailedAttempts(0);
            user.setLockTime(null);

            userRepo.save(user);
        }

        // Step 2: Verify password
        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            // Increase failed attempts
            user.setFailedAttempts(user.getFailedAttempts() + 1);

            // Step 3: Lock account after 5 failures
            if (user.getFailedAttempts() >= 5) {

                user.setAccountLocked(true);
                user.setLockTime(now);
            }

            userRepo.save(user);

            throw new InvalidCredentialsException(
                    "Invalid email or password"
            );
        }

        // Step 4: Reset attempts after successful login
        user.setFailedAttempts(0);
        user.setAccountLocked(false);
        user.setLockTime(null);

        userRepo.save(user);

        // Step 5: Generate JWT
        // Generate access token
        String accessToken = jwtservice.generateToken(user);

// Generate and save refresh token
        String refreshToken =
                refreshTokenService.createRefreshToken(user);

// Return both tokens
        return new LoginResponse(
                "Login successful",
                user.getName(),
                user.getEmail(),
                accessToken,
                refreshToken
        );
    }

    public User findById(Long id){
        return userRepo.findById(id)
                .orElseThrow(
                        ()->new InvalidCredentialsException("" +
                                "Id Not Found"));
    }
}
