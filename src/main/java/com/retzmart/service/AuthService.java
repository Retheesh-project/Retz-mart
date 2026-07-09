package com.retzmart.service;

import com.retzmart.dto.AuthResponse;
import com.retzmart.dto.LoginRequest;
import com.retzmart.dto.SignupRequest;
import com.retzmart.entity.Role;
import com.retzmart.entity.User;
import com.retzmart.exception.BadRequestException;
import com.retzmart.repository.UserRepository;
import com.retzmart.security.JwtService;
import com.retzmart.security.UserPrincipal;
import lombok.Builder;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.UUID;
@Builder
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthResponse signup(SignupRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("An account with this email already exists");
        }

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.USER)
                .guest(false)
                .build();

        userRepository.save(user);
        String token = jwtService.generateToken(new UserPrincipal(user));

        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .guest(false)
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("Invalid email or password"));

        String token = jwtService.generateToken(new UserPrincipal(user));

        return AuthResponse.builder()
                .token(token)
                .userId(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .guest(user.isGuest())
                .build();
    }

    /** Creates a throwaway guest account so checkout can proceed without registration. */
    public AuthResponse continueAsGuest() {
        String uniqueSuffix = UUID.randomUUID().toString().substring(0, 8);
        User guest = User.builder()
                .name("Guest User")
                .email("guest_" + uniqueSuffix + "@retzmart.com")
                .password(null)
                .role(Role.GUEST)
                .guest(true)
                .build();

        userRepository.save(guest);
        String token = jwtService.generateToken(new UserPrincipal(guest));

        return AuthResponse.builder()
                .token(token)
                .userId(guest.getId())
                .name(guest.getName())
                .email(guest.getEmail())
                .guest(true)
                .build();
    }
}
