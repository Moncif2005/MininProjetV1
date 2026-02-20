import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";

export function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5E6D3] relative overflow-hidden flex flex-col">
      {/* Decorative wave shape at top */}
      <div className="absolute top-0 left-0 right-0 h-64">
        <svg
          viewBox="0 0 1440 320"
          className="absolute top-0 w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            fill="#E8D4B8"
            fillOpacity="1"
            d="M0,96L48,112C96,128,192,160,288,165.3C384,171,480,149,576,133.3C672,117,768,107,864,112C960,117,1056,139,1152,144C1248,149,1344,139,1392,133.3L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          ></path>
        </svg>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 relative z-10">
        {/* Logo */}
        <div className="mb-12">
          <div className="w-32 h-32 bg-[#8B7355] rounded-full flex items-center justify-center shadow-lg">
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#F5E6D3"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-[#8B7355] text-center mb-4">
          EduFind
        </h1>
        
        <p className="text-lg text-[#6B5744] text-center mb-16 max-w-sm">
          Trouvez la formation parfaite pour atteindre vos objectifs
        </p>

        {/* CTA Buttons */}
        <div className="w-full max-w-sm space-y-4">
          <Button
            onClick={() => navigate("/signup")}
            className="w-full bg-[#8B7355] hover:bg-[#6B5744] text-white h-14 text-lg rounded-full shadow-lg"
          >
            Commencer
          </Button>
          
          <Button
            onClick={() => navigate("/login")}
            variant="outline"
            className="w-full border-2 border-[#8B7355] text-[#8B7355] hover:bg-[#8B7355] hover:text-white h-14 text-lg rounded-full"
          >
            Se connecter
          </Button>
        </div>
      </div>

      {/* Decorative wave shape at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-64">
        <svg
          viewBox="0 0 1440 320"
          className="absolute bottom-0 w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            fill="#E8D4B8"
            fillOpacity="1"
            d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,213.3C672,224,768,224,864,213.3C960,203,1056,181,1152,165.3C1248,149,1344,139,1392,133.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>
    </div>
  );
}
