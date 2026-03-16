package kabakoto.PkgAuth.service;

import ch.qos.logback.classic.Logger;
import kabakoto.PkgAuth.config.JwtUtil;
import kabakoto.PkgAuth.entity.User;
import kabakoto.PkgAuth.payload.*;
import kabakoto.PkgAuth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Slf4j
@Service
//@RequiredArgsConstructor
public class AuthService {

//    private final UserRepository repo;
//    private final RefreshTokenService refreshService;
//    private final BCryptPasswordEncoder encoder;
//    private final JwtUtil jwt;
//    private final UserDetailsService userDetailsService;
//
//    public AuthService(UserRepository repo, RefreshTokenService refreshService, BCryptPasswordEncoder encoder, JwtUtil jwt, UserDetailsService userDetailsService) {
//        this.repo = repo;
//        this.refreshService = refreshService;
//        this.encoder = encoder;
//        this.jwt = jwt;
//        this.userDetailsService = userDetailsService;
//    }
//
//    public AuthResponse login(LoginRequest req) {
//
//        var user = repo.findByUsername(req.getUsername())
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        if (!encoder.matches(req.getPassword(), user.getPassword())) {
//            throw new RuntimeException("Invalid password");
//        }
//
//        UserDetails userDetails =
//                userDetailsService.loadUserByUsername(user.getUsername());
//
//        String accessToken = jwt.generateToken(userDetails);
//
//        var refresh = refreshService.create(user.getId());
//
//        return new AuthResponse(
//                accessToken,
//                refresh.getToken(),
//                user.getUsername(),
//                user.getRole()
//        );
//    }
//
//    public AuthResponse register(RegisterRequest req){
//        if(repo.existsByUsername(req.getUsername()))
//            throw new RuntimeException("Username exists");
//
//        User u = new User();
//        u.setPrenom(req.getPrenom());
//        u.setNom(req.getNom());
//        u.setUsername(req.getUsername());
//        u.setEmail(req.getEmail());
//        u.setPassword(encoder.encode(req.getPassword()));
//        u.setRole("USER");
//
//        repo.save(u);
//
//        return new AuthResponse(null, null, u.getUsername(), u.getRole());
//    }
}
