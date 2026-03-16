package kabakoto.PkgAuth.repository;

import kabakoto.PkgAuth.entity.RefreshToken;
import kabakoto.PkgAuth.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RefreshTokenRepository extends JpaRepository<RefreshToken,Long> {
    Optional<RefreshToken> findByToken(String token);
    void deleteByUser(User user);
//    boolean existsByToken(String token);
boolean existsByToken(String token);
    void deleteByToken(String token);
}
