package kabakoto.PkgAuth.service;

import kabakoto.PkgAuth.config.PasswordPolicyConfig;
import kabakoto.PkgAuth.entity.User;
import kabakoto.PkgAuth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.Value;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    private final UserRepository userRepository;
    private final PasswordPolicyConfig passwordPolicyConfig;

    public UserDetailsServiceImpl(UserRepository userRepository, PasswordPolicyConfig passwordPolicyConfig) {
        this.userRepository = userRepository;
        this.passwordPolicyConfig = passwordPolicyConfig;
    }

    @Override
    public UserDetails loadUserByUsername(String username)
            throws UsernameNotFoundException {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new UsernameNotFoundException("Utilisateur introuvable"));

        if (!user.isActive()) {
            throw new DisabledException(
                    "Compte désactivé, veuillez contacter l'administrateur"
            );
        }

        // ⏱️ Expiration mot de passe
        if (user.getPasswordLastChanged() != null) {

            long days = ChronoUnit.DAYS.between(
                    user.getPasswordLastChanged(),
                    LocalDateTime.now()
            );

            if (days > passwordPolicyConfig.getMaxPasswordAgeDays()) {
                user.setForcePasswordChange(true);
                userRepository.save(user);
            }
        }

        return org.springframework.security.core.userdetails.User
                .withUsername(user.getUsername())
                .password(user.getPassword())
//                .roles(user.getRole())
                .authorities(new SimpleGrantedAuthority(user.getRole()))
                .build();
    }
}


