package kabakoto.PkgAuth.config;

import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableGlobalMethodSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;

import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;

import java.util.List;

@EnableGlobalMethodSecurity(prePostEnabled = true)
@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtFilter) {
        this.jwtFilter = jwtFilter;
    }

    @Bean
    public BCryptPasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("http://localhost:5173")); // adapte si nécessaire
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);
        config.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/api/**", config);
        return source;
    }

    @Bean
    SecurityFilterChain filterChain(org.springframework.security.config.annotation.web.builders.HttpSecurity http) throws Exception {

        return http
                .cors(Customizer.withDefaults())
                .csrf(AbstractHttpConfigurer::disable)
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
//                                .requestMatchers("/api/dashboard/**").permitAll()
                                .requestMatchers("/api/auth/**").permitAll()
                                .requestMatchers("/api/auth/register/**").permitAll()
                                .requestMatchers("/api/auth/login/**").permitAll()
                                .requestMatchers("/api/dashboard/**").permitAll()
//                                .requestMatchers("/api/dashboard/**").hasAnyAuthority("ADMIN", "USER", "SP_CSA", "FICHIER", "SUPERVISEUR")
//                                .requestMatchers("/api/dashboard/**").hasAnyAuthority("ROLE_ADMIN", "ROLE_USER", "ROLE_SP_CSA", "ROLE_FICHIER")

                                //
                                .requestMatchers("/api/flux/**").hasAnyAuthority("ADMIN", "USER", "SP_CSA", "FICHIER", "SUPERVISEUR")
                                .requestMatchers("/api/flux/admin/**").hasAuthority("ADMIN")
                                .requestMatchers("/api/flux/superviseur/**").hasAuthority("SUPERVISEUR")
                                .requestMatchers("/api/audit/**").hasAnyAuthority("ADMIN")
//                                .requestMatchers(HttpMethod.PUT, "/api/auth/users/change-password").authenticated()
                                .requestMatchers(HttpMethod.PUT, "/api/auth/users/password").authenticated()
//                               // ADMIN CHANGE PASSWORD
                                .requestMatchers(HttpMethod.PUT, "/api/auth/admin/users/**").hasAnyAuthority("ADMIN")
                                .requestMatchers("/api/users/**").hasAnyAuthority("ADMIN")
                                .requestMatchers("/api/flux/admin/search/**").hasAnyAuthority("ADMIN")
                                .requestMatchers("/api/flux/admin/stats/**").hasAnyAuthority("ADMIN")
                                .requestMatchers("/api/flux/admin/bulk-delete/**").hasAnyAuthority("ADMIN")
                                .requestMatchers("/api/audit/**").hasAnyAuthority("ADMIN")
                                .requestMatchers("/api/audit/by-flux/**").hasAnyAuthority("ADMIN")
                                .requestMatchers(HttpMethod.PUT, "/api/auth/admin/users/**").hasAnyAuthority("ADMIN")
                                .requestMatchers("/api/roles/**").permitAll()
                                .requestMatchers("/api/services/**").permitAll()
                                .requestMatchers("/api/compagnies/**").permitAll()
                                .requestMatchers("/api/vols/**").permitAll()
                                .requestMatchers("/api/pays/**").permitAll()
//                                .requestMatchers("/api/flux/**").permitAll()
                                .requestMatchers("/api/flux/my/stats/**").permitAll()
                                .requestMatchers("/api/flux/my/search/**").permitAll()
                        .requestMatchers("/api/directions/**").permitAll()
                        .requestMatchers("/api/personnels/**").permitAll()
                                .requestMatchers("/api/historique-impressions/**").permitAll()
                        // 🔒 TOUT le reste de /api nécessite auth
                        .requestMatchers("/api/**").authenticated()
                )

                // Ajouter le filtre JWT AVANT UsernamePasswordAuthenticationFilter
                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)

                .build();
    }
    //
//    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry
                .addResourceHandler("/uploads/**")
                .addResourceLocations("file:uploads/");
    }
}
