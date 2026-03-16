package kabakoto.PkgAuth.payload;

import lombok.Data;

@Data
public class AuthResponse {
    private String token;
    private boolean forcePasswordChange;
    private String role;

    //

    public AuthResponse(String token, boolean forcePasswordChange, String role) {
        this.token = token;
        this.forcePasswordChange = forcePasswordChange;
        this.role = role;
    }

    //

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public boolean isForcePasswordChange() {
        return forcePasswordChange;
    }

    public void setForcePasswordChange(boolean forcePasswordChange) {
        this.forcePasswordChange = forcePasswordChange;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}
