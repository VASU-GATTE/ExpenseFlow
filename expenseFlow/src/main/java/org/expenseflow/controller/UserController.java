package org.expenseflow.controller;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.expenseflow.dto.*;
import org.expenseflow.entity.RefreshToken;
import org.expenseflow.entity.User;
import org.expenseflow.service.JWTService;
import org.expenseflow.service.RefreshTokenService;
import org.expenseflow.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class UserController {
    @Autowired
    private final UserService userService;
    @Autowired
    private final RefreshTokenService refreshTokenService;
    @Autowired
    private final JWTService jwtService;

    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> Register(@Valid @RequestBody RegistrationRequest request) {
        userService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of(
                        "Message",
                        "User Registered Successfully"
                ));

    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> Login(@Valid @RequestBody LoginRequest request) {

        LoginResponse response=userService.login(request);

        return ResponseEntity.ok(response);
    }

    @SecurityRequirement(name="bearerAuth")
    @GetMapping("/me")
    public ResponseEntity<UserProfileResponse> getCurrentUser(@AuthenticationPrincipal Long userId){

        User user=userService.findById(userId);

        UserProfileResponse response=new UserProfileResponse(
                user.getId(),user.getName(),user.getEmail(),user.getRole()
        );
        return ResponseEntity.ok(response);
    }


    @PostMapping("/refresh")
    public ResponseEntity<LoginResponse> refreshToken(
            @Valid @RequestBody RefreshTokenRequest request) {

        // Validate existing refresh token
        RefreshToken refreshToken =
                refreshTokenService.validateRefreshToken(
                        request.getRefreshToken()
                );

        // Get associated user
        User user = refreshToken.getUser();

        // Rotate refresh token
        String newRefreshToken =
                refreshTokenService.rotateRefreshToken(
                        request.getRefreshToken()
                );

        // Generate new access token
        String newAccessToken =
                jwtService.generateToken(user);

        LoginResponse response = new LoginResponse(
                "Token refreshed successfully",
                user.getName(),
                user.getEmail(),
                newAccessToken,
                newRefreshToken
        );

        return ResponseEntity.ok(response);
    }


    @SecurityRequirement(name = "bearerAuth")
    @PostMapping("/logout")
    public ResponseEntity<String> logout(
            @Valid @RequestBody RefreshTokenRequest request) {

        refreshTokenService.revokeRefreshToken(
                request.getRefreshToken()
        );

        return ResponseEntity.ok(
                "Logout successful"
        );
    }
}
