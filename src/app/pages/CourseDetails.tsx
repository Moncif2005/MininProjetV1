import { useParams, useNavigate } from "react-router";
import {
  ArrowLeft,
  Star,
  Clock,
  Users,
  Award,
  BookOpen,
  Globe,
  Calendar,
  Heart,
  Share2,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { courses } from "../data/courses";

export function CourseDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="min-h-screen bg-[#F5E6D3] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#8B7355] mb-4">
            Formation non trouvée
          </h2>
          <Button
            onClick={() => navigate("/home")}
            className="bg-[#8B7355] hover:bg-[#6B5744] text-white rounded-full"
          >
            Retour à l'accueil
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5E6D3]">
      {/* Header with image */}
      <div className="relative">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

        {/* Back button */}
        <button
          onClick={() => navigate("/home")}
          className="absolute top-4 left-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center"
        >
          <ArrowLeft size={20} className="text-[#8B7355]" />
        </button>

        {/* Action buttons */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
            <Heart size={20} className="text-[#8B7355]" />
          </button>
          <button className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
            <Share2 size={20} className="text-[#8B7355]" />
          </button>
        </div>

        {/* Course badge */}
        {course.certified && (
          <div className="absolute bottom-4 left-4">
            <Badge className="bg-[#8B7355] text-white text-sm">
              Formation Certifiante
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="px-4 py-6">
        {/* Category and level */}
        <div className="flex items-center gap-2 mb-3">
          <Badge className="bg-[#F5E6D3] text-[#8B7355] border border-[#8B7355]">
            {course.category}
          </Badge>
          <Badge variant="outline" className="border-[#8B7355] text-[#8B7355]">
            {course.level}
          </Badge>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-[#3D3D3D] mb-3">
          {course.title}
        </h1>

        {/* Instructor */}
        <p className="text-[#6B5744] mb-4">Par {course.instructor}</p>

        {/* Stats */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-center">
            <Star size={18} className="text-yellow-500 fill-yellow-500 mr-1" />
            <span className="font-semibold text-[#3D3D3D]">
              {course.rating}
            </span>
            <span className="text-sm text-[#6B5744] ml-1">
              ({course.reviews} avis)
            </span>
          </div>
          <div className="flex items-center text-[#6B5744]">
            <Users size={16} className="mr-1" />
            <span className="text-sm">
              {course.students.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Quick info */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-[#F5E6D3] rounded-full flex items-center justify-center">
              <Clock size={20} className="text-[#8B7355]" />
            </div>
            <div>
              <p className="text-xs text-[#6B5744]">Durée</p>
              <p className="font-semibold text-[#3D3D3D]">{course.duration}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-[#F5E6D3] rounded-full flex items-center justify-center">
              <Globe size={20} className="text-[#8B7355]" />
            </div>
            <div>
              <p className="text-xs text-[#6B5744]">Langue</p>
              <p className="font-semibold text-[#3D3D3D]">{course.language}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-[#F5E6D3] rounded-full flex items-center justify-center">
              <BookOpen size={20} className="text-[#8B7355]" />
            </div>
            <div>
              <p className="text-xs text-[#6B5744]">Niveau</p>
              <p className="font-semibold text-[#3D3D3D]">{course.level}</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-[#F5E6D3] rounded-full flex items-center justify-center">
              <Calendar size={20} className="text-[#8B7355]" />
            </div>
            <div>
              <p className="text-xs text-[#6B5744]">Mise à jour</p>
              <p className="font-semibold text-[#3D3D3D] text-sm">
                {course.lastUpdated}
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-[#8B7355] mb-3">
            Description
          </h2>
          <p className="text-[#6B5744] leading-relaxed">{course.description}</p>
        </div>

        {/* What you'll learn */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-[#8B7355] mb-3">
            Ce que vous apprendrez
          </h2>
          <div className="bg-white rounded-xl p-4 space-y-3">
            {course.whatYouWillLearn.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#8B7355] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    width="12"
                    height="10"
                    viewBox="0 0 12 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 5L4.5 8.5L11 1"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p className="text-[#3D3D3D] text-sm flex-1">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Requirements */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-[#8B7355] mb-3">Prérequis</h2>
          <div className="bg-white rounded-xl p-4 space-y-2">
            {course.requirements.map((req, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#8B7355] rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-[#3D3D3D] text-sm flex-1">{req}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Curriculum */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-[#8B7355] mb-3">Contenu</h2>
          <Accordion type="single" collapsible className="space-y-2">
            {course.curriculum.map((section, index) => (
              <AccordionItem
                key={index}
                value={`section-${index}`}
                className="bg-white rounded-xl border-none overflow-hidden"
              >
                <AccordionTrigger className="px-4 py-3 hover:no-underline text-[#3D3D3D] font-semibold">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#F5E6D3] rounded-full flex items-center justify-center text-[#8B7355] font-bold text-sm">
                      {index + 1}
                    </div>
                    <span className="text-left">{section.section}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-3">
                  <div className="pl-11 space-y-2">
                    {section.lessons.map((lesson, lessonIndex) => (
                      <div
                        key={lessonIndex}
                        className="flex items-center gap-2 py-2"
                      >
                        <div className="w-1.5 h-1.5 bg-[#D4C4B0] rounded-full"></div>
                        <p className="text-sm text-[#6B5744]">{lesson}</p>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Tags */}
        <div className="mb-20">
          <h2 className="text-xl font-bold text-[#8B7355] mb-3">
            Compétences
          </h2>
          <div className="flex flex-wrap gap-2">
            {course.tags.map((tag, index) => (
              <Badge
                key={index}
                variant="outline"
                className="border-[#D4C4B0] text-[#6B5744] bg-white"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#D4C4B0] px-4 py-4 shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs text-[#6B5744]">Prix</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-[#8B7355]">
                {course.price.toFixed(2)}€
              </span>
              {course.originalPrice && (
                <span className="text-sm text-[#6B5744] line-through">
                  {course.originalPrice.toFixed(2)}€
                </span>
              )}
            </div>
          </div>
          <Button className="bg-[#8B7355] hover:bg-[#6B5744] text-white rounded-full px-8 h-12 text-lg shadow-lg">
            S'inscrire maintenant
          </Button>
        </div>
      </div>
    </div>
  );
}
