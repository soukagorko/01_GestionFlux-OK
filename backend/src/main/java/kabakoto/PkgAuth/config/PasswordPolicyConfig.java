package kabakoto.PkgAuth.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

@Configuration
public class PasswordPolicyConfig {

    @Value("${app.password.max-age-days:90}")
    private int maxPasswordAgeDays;

    public int getMaxPasswordAgeDays() {
        return maxPasswordAgeDays;
    }
}
