package kabakoto.PkgAuth.dto;

import lombok.Data;

@Data
public class UserStatusRequest {
    private boolean active;

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
}
