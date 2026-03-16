import { useState, useEffect } from "react";
import { toast } from "sonner";
import { User, Save, Mail, Phone, Building } from "lucide-react";

const API_URL = "http://localhost:8085/api";

const MonProfile = () => {
  const [profile, setProfile] = useState({
    prenom: "",
    nom: "",
    contact: "",
    service: "",
    role: "",
    username: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
    setProfile({
      prenom: currentUser.prenom || "",
      nom: currentUser.nom || "",
      contact: currentUser.contact || "",
      service: currentUser.service || "",
      role: currentUser.role || "",
      username: currentUser.username || "",
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
      const response = await fetch(`${API_URL}/users/${currentUser.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(profile),
      });

      if (response.ok) {
        const updatedUser = await response.json();
        localStorage.setItem("currentUser", JSON.stringify(updatedUser));
        toast.success("Profil mis à jour avec succès");
      } else {
        toast.error("Erreur lors de la mise à jour");
      }
    } catch (error) {
      toast.error("Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-card rounded-2xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-primary/80 p-8 text-center">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-12 h-12 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-primary-foreground">
            {profile.prenom} {profile.nom}
          </h1>
          <p className="text-primary-foreground/80 mt-1">{profile.role}</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Prénom</label>
              <input
                type="text"
                value={profile.prenom}
                onChange={(e) =>
                  setProfile({ ...profile, prenom: e.target.value })
                }
                className="form-input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Nom</label>
              <input
                type="text"
                value={profile.nom}
                onChange={(e) =>
                  setProfile({ ...profile, nom: e.target.value })
                }
                className="form-input"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Contact
              </div>
            </label>
            <input
              type="text"
              value={profile.contact}
              onChange={(e) =>
                setProfile({ ...profile, contact: e.target.value })
              }
              className="form-input"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4" />
                Service
              </div>
            </label>
            <input
              type="text"
              value={profile.service}
              onChange={(e) =>
                setProfile({ ...profile, service: e.target.value })
              }
              className="form-input"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Nom d'utilisateur
              </div>
            </label>
            <input
              type="text"
              value={profile.username}
              className="form-input bg-muted"
              readOnly
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Rôle</label>
            <input
              type="text"
              value={profile.role}
              className="form-input bg-muted"
              readOnly
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Save className="w-4 h-4" />
                Enregistrer les modifications
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default MonProfile;
