package kabakoto.PkgAuth.service;

import java.time.Instant;
public interface TokenBlacklistService {
    void revokeToken(String token);
    boolean isTokenRevoked(String token);
}

