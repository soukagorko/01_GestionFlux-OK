package kabakoto.PkgAuth.service;

import jakarta.transaction.Transactional;
import kabakoto.PkgAuth.entity.RefreshToken;
import kabakoto.PkgAuth.entity.User;
import kabakoto.PkgAuth.repository.RefreshTokenRepository;
import kabakoto.PkgAuth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;

@Service
//@RequiredArgsConstructor
public class RefreshTokenService {

    @Value("${app.jwt.refreshExpirationMs}")
    private long refreshExpirationMs;

    private final RefreshTokenRepository repo;
    private final UserRepository userRepo;

    public RefreshTokenService(RefreshTokenRepository repo, UserRepository userRepo) {
        this.repo = repo;
        this.userRepo = userRepo;
    }

    public RefreshToken create(Long userId){
        RefreshToken refresh = new RefreshToken();
        refresh.setToken(UUID.randomUUID().toString());
        refresh.setUser(userRepo.findById(userId).get());
        refresh.setExpiryDate(Instant.now().plusMillis(refreshExpirationMs));
        return repo.save(refresh);
    }

    public boolean isExpired(RefreshToken token){
        return token.getExpiryDate().isBefore(Instant.now());
    }

    //
    public Optional<RefreshToken> findByToken(String token) {
        return repo.findByToken(token);
    }

    public boolean existsByToken(String token) {
        return repo.existsByToken(token);
    }

    @Transactional
    public void deleteByToken(String token) {
        repo.deleteByToken(token);
    }

    @Transactional
    public void deleteAllByUser(User user) {
        repo.deleteByUser(user);
    }

}
