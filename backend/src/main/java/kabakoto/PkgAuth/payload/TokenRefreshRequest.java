package kabakoto.PkgAuth.payload;
import lombok.Data;

@Data
public class TokenRefreshRequest {
    private String refreshToken;
    //

    public TokenRefreshRequest(String refreshToken) {
        this.refreshToken = refreshToken;
    }

    public String getRefreshToken() {
        return refreshToken;
    }

    public void setRefreshToken(String refreshToken) {
        this.refreshToken = refreshToken;
    }

}
