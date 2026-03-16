Excellent choix ✅ !
Tu peux facilement faire une **configuration CORS différente entre dev et prod** en t’appuyant sur les **profils Spring Boot** (`dev`, `prod`, etc.).

---

## 🎯 Objectif

* En **dev** : autoriser toutes les origines (`*`) pour tester facilement
* En **prod** : autoriser uniquement les domaines frontend autorisés (ex. `https://app.monsite.com`)

---

## 🏗️ Étape 1 : Créer un fichier de config par profil

Tu dois avoir :

* `application-dev.properties`
* `application-prod.properties`

**Exemple `application-dev.properties`**

```properties
spring.profiles.active=dev
app.cors.allowed-origins=*
```

**Exemple `application-prod.properties`**

```properties
spring.profiles.active=prod
app.cors.allowed-origins=https://app.monsite.com,https://admin.monsite.com
```

---

## 🧠 Étape 2 : Lire la config depuis les propriétés

Dans `SecurityConfig` ou une classe dédiée (recommandé), fais ceci :

```java
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.cors.CorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

@Configuration
public class CorsConfig {

    @Value("${app.cors.allowed-origins}")
    private String allowedOrigins; // ex: "*" ou "https://app.monsite.com,https://admin.monsite.com"

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();

        // Séparer les origines avec virgule (config dynamique)
        List<String> origins = Arrays.asList(allowedOrigins.split(","));
        config.setAllowedOrigins(origins.contains("*") ? List.of("*") : origins);

        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("Authorization", "Content-Type", "Accept"));
        config.setAllowCredentials(true);

        config.setExposedHeaders(List.of("Authorization"));

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}
```

---

## 🧩 Étape 3 : Ajouter `.cors(...)` dans `SecurityFilterChain`

Dans `SecurityConfig`, assure-toi que ceci est bien présent :

```java
.cors(cors -> cors.configurationSource(corsConfigurationSource()))
```

---

## ✅ Résultat attendu

| Profil | Origines autorisées                     |
| ------ | --------------------------------------- |
| `dev`  | `*` (toutes, utile pour Flutter Web)    |
| `prod` | Uniquement les domaines front officiels |

---

## 🚀 BONUS : Changer de profil facilement

### ➤ En local (dev) :

dans `application.properties`

```properties
spring.profiles.active=dev
```

### ➤ En prod (dans les arguments de lancement JAR) :

```bash
java -jar monapp.jar --spring.profiles.active=prod
```
Souhaites-tu aussi un script pour *automatiser le choix de profil* selon l’environnement de déploiement (ex: Docker, serveur) ?
