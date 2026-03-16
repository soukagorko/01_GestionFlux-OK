package kabakoto.PkgAuth.security;

import java.util.regex.Pattern;

public class PasswordPolicyValidator {

    private static final Pattern PATTERN =
            Pattern.compile("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^a-zA-Z0-9]).{8,}$");

    public static void validate(String password) {
        if (!PATTERN.matcher(password).matches()) {
            throw new IllegalArgumentException(
                    "Mot de passe invalide : minimum 8 caractères, avec majuscule, minuscule, chiffre et caractère spécial"
            );
        }
    }
}
