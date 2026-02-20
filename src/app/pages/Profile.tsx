import { useNavigate } from "react-router";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  Settings,
  Heart,
  BookOpen,
  Award,
  Bell,
  Lock,
  CreditCard,
  HelpCircle,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { Button } from "../components/ui/button";

export function Profile() {
  const navigate = useNavigate();

  const menuItems = [
    {
      icon: User,
      label: "Informations personnelles",
      description: "Gérer votre profil",
    },
    {
      icon: BookOpen,
      label: "Mes formations",
      description: "Formations en cours et terminées",
    },
    {
      icon: Heart,
      label: "Favoris",
      description: "Formations sauvegardées",
    },
    {
      icon: Award,
      label: "Certificats",
      description: "Vos certifications obtenues",
    },
    {
      icon: Bell,
      label: "Notifications",
      description: "Gérer les notifications",
    },
    {
      icon: CreditCard,
      label: "Paiements",
      description: "Historique et méthodes de paiement",
    },
    {
      icon: Lock,
      label: "Sécurité et confidentialité",
      description: "Mot de passe et données",
    },
    {
      icon: Settings,
      label: "Paramètres",
      description: "Préférences de l'application",
    },
    {
      icon: HelpCircle,
      label: "Aide et support",
      description: "FAQ et assistance",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5E6D3]">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="px-4 py-4 flex items-center">
          <button
            onClick={() => navigate("/home")}
            className="mr-4 text-[#8B7355]"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-[#8B7355]">Profil</h1>
        </div>
      </header>

      {/* Content */}
      <div className="px-4 py-6">
        {/* User info card */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-[#8B7355] to-[#6B5744] rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-white">JD</span>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-[#3D3D3D]">Jean Dupont</h2>
              <p className="text-[#6B5744]">Étudiant passionné</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-[#6B5744]">
              <Mail size={18} />
              <span className="text-sm">jean.dupont@email.com</span>
            </div>
            <div className="flex items-center gap-3 text-[#6B5744]">
              <Phone size={18} />
              <span className="text-sm">+33 6 12 34 56 78</span>
            </div>
            <div className="flex items-center gap-3 text-[#6B5744]">
              <MapPin size={18} />
              <span className="text-sm">Paris, France</span>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full mt-4 border-[#8B7355] text-[#8B7355] hover:bg-[#8B7355] hover:text-white rounded-xl h-11"
          >
            Modifier le profil
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <div className="w-12 h-12 bg-[#F5E6D3] rounded-full flex items-center justify-center mx-auto mb-2">
              <BookOpen size={24} className="text-[#8B7355]" />
            </div>
            <p className="text-2xl font-bold text-[#3D3D3D]">12</p>
            <p className="text-xs text-[#6B5744]">Formations</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <div className="w-12 h-12 bg-[#F5E6D3] rounded-full flex items-center justify-center mx-auto mb-2">
              <Award size={24} className="text-[#8B7355]" />
            </div>
            <p className="text-2xl font-bold text-[#3D3D3D]">5</p>
            <p className="text-xs text-[#6B5744]">Certificats</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <div className="w-12 h-12 bg-[#F5E6D3] rounded-full flex items-center justify-center mx-auto mb-2">
              <Heart size={24} className="text-[#8B7355]" />
            </div>
            <p className="text-2xl font-bold text-[#3D3D3D]">23</p>
            <p className="text-xs text-[#6B5744]">Favoris</p>
          </div>
        </div>

        {/* Menu items */}
        <div className="space-y-2 mb-6">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className="w-full bg-white rounded-xl p-4 flex items-center gap-4 hover:bg-[#F5E6D3] transition-colors"
            >
              <div className="w-10 h-10 bg-[#F5E6D3] rounded-full flex items-center justify-center">
                <item.icon size={20} className="text-[#8B7355]" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-semibold text-[#3D3D3D]">{item.label}</p>
                <p className="text-xs text-[#6B5744]">{item.description}</p>
              </div>
              <ChevronRight size={20} className="text-[#8B7355]" />
            </button>
          ))}
        </div>

        {/* Logout button */}
        <Button
          onClick={() => navigate("/")}
          variant="outline"
          className="w-full border-red-500 text-red-500 hover:bg-red-500 hover:text-white rounded-xl h-12 mb-6"
        >
          <LogOut size={20} className="mr-2" />
          Se déconnecter
        </Button>

        {/* Version info */}
        <p className="text-center text-sm text-[#6B5744]">
          Version 1.0.0
        </p>
      </div>
    </div>
  );
}
