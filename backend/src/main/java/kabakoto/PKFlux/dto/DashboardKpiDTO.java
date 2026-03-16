package kabakoto.PKFlux.dto;


public class DashboardKpiDTO {
    public StatDTO jour;
    public StatDTO semaine;
    public StatDTO mois;
    public StatDTO annee;

    //

    public DashboardKpiDTO(StatDTO jour, StatDTO semaine, StatDTO mois, StatDTO annee) {
        this.jour = jour;
        this.semaine = semaine;
        this.mois = mois;
        this.annee = annee;
    }

    public StatDTO getJour() {
        return jour;
    }

    public void setJour(StatDTO jour) {
        this.jour = jour;
    }

    public StatDTO getSemaine() {
        return semaine;
    }

    public void setSemaine(StatDTO semaine) {
        this.semaine = semaine;
    }

    public StatDTO getMois() {
        return mois;
    }

    public void setMois(StatDTO mois) {
        this.mois = mois;
    }

    public StatDTO getAnnee() {
        return annee;
    }

    public void setAnnee(StatDTO annee) {
        this.annee = annee;
    }
}

