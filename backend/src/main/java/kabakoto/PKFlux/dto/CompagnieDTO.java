package kabakoto.PKFlux.dto;

public class CompagnieDTO {
    private Long id;
    private String nomCompagnie;
    private String sigleCompagnie;
    private String nationaliteCompagnie;
    private String descCompagnie;

    // getters & setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNomCompagnie() { return nomCompagnie; }
    public void setNomCompagnie(String nomCompagnie) { this.nomCompagnie = nomCompagnie; }

    public String getSigleCompagnie() { return sigleCompagnie; }
    public void setSigleCompagnie(String sigleCompagnie) { this.sigleCompagnie = sigleCompagnie; }

    public String getNationaliteCompagnie() { return nationaliteCompagnie; }
    public void setNationaliteCompagnie(String nationaliteCompagnie) { this.nationaliteCompagnie = nationaliteCompagnie; }

    public String getDescCompagnie() { return descCompagnie; }
    public void setDescCompagnie(String descCompagnie) { this.descCompagnie = descCompagnie; }
}

