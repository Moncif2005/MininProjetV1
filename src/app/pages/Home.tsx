import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, Filter, User, Heart, BookOpen, Star } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/ui/sheet";
import { Badge } from "../components/ui/badge";
import { courses, categories, levels, priceRanges } from "../data/courses";
import type { Course } from "../data/courses";

export function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [selectedLevel, setSelectedLevel] = useState("Tous");
  const [selectedPriceRange, setSelectedPriceRange] = useState(0);
  const [showCertifiedOnly, setShowCertifiedOnly] = useState(false);

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "Tous" || course.category === selectedCategory;

    const matchesLevel =
      selectedLevel === "Tous" || course.level === selectedLevel;

    const priceRange = priceRanges[selectedPriceRange];
    const matchesPrice =
      course.price >= priceRange.min && course.price <= priceRange.max;

    const matchesCertified = !showCertifiedOnly || course.certified;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesLevel &&
      matchesPrice &&
      matchesCertified
    );
  });

  return (
    <div className="min-h-screen bg-[#F5E6D3]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#8B7355] rounded-full flex items-center justify-center">
              <BookOpen size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold text-[#8B7355]">EduFind</span>
          </div>
          <button
            onClick={() => navigate("/profile")}
            className="w-10 h-10 bg-[#E8D4B8] rounded-full flex items-center justify-center"
          >
            <User size={20} className="text-[#8B7355]" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-6 pb-20">
        {/* Welcome section */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#8B7355] mb-1">
            Bonjour ! 👋
          </h1>
          <p className="text-[#6B5744]">
            Trouvez la formation parfaite pour vous
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 flex gap-2">
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B7355]"
              size={20}
            />
            <Input
              type="search"
              placeholder="Rechercher une formation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 bg-white border-[#D4C4B0] focus:border-[#8B7355] rounded-xl"
            />
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="h-12 w-12 border-[#D4C4B0] rounded-xl"
              >
                <Filter size={20} className="text-[#8B7355]" />
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="bg-[#F5E6D3] h-[85vh]">
              <SheetHeader>
                <SheetTitle className="text-[#8B7355] text-xl">
                  Filtres
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-6 overflow-y-auto h-[calc(85vh-120px)] pb-6">
                {/* Category filter */}
                <div>
                  <h3 className="text-[#6B5744] font-semibold mb-3">
                    Catégorie
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 rounded-full text-sm transition-colors ${
                          selectedCategory === category
                            ? "bg-[#8B7355] text-white"
                            : "bg-white text-[#6B5744] border border-[#D4C4B0]"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Level filter */}
                <div>
                  <h3 className="text-[#6B5744] font-semibold mb-3">Niveau</h3>
                  <div className="flex flex-wrap gap-2">
                    {levels.map((level) => (
                      <button
                        key={level}
                        onClick={() => setSelectedLevel(level)}
                        className={`px-4 py-2 rounded-full text-sm transition-colors ${
                          selectedLevel === level
                            ? "bg-[#8B7355] text-white"
                            : "bg-white text-[#6B5744] border border-[#D4C4B0]"
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price filter */}
                <div>
                  <h3 className="text-[#6B5744] font-semibold mb-3">Prix</h3>
                  <div className="space-y-2">
                    {priceRanges.map((range, index) => (
                      <button
                        key={range.label}
                        onClick={() => setSelectedPriceRange(index)}
                        className={`w-full px-4 py-3 rounded-xl text-left transition-colors ${
                          selectedPriceRange === index
                            ? "bg-[#8B7355] text-white"
                            : "bg-white text-[#6B5744] border border-[#D4C4B0]"
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Certified only */}
                <div>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showCertifiedOnly}
                      onChange={(e) => setShowCertifiedOnly(e.target.checked)}
                      className="h-5 w-5 rounded border-[#D4C4B0] text-[#8B7355] focus:ring-[#8B7355]"
                    />
                    <span className="text-[#6B5744] font-medium">
                      Formations certifiantes uniquement
                    </span>
                  </label>
                </div>

                {/* Reset button */}
                <Button
                  onClick={() => {
                    setSelectedCategory("Tous");
                    setSelectedLevel("Tous");
                    setSelectedPriceRange(0);
                    setShowCertifiedOnly(false);
                  }}
                  variant="outline"
                  className="w-full border-[#8B7355] text-[#8B7355] rounded-xl h-12"
                >
                  Réinitialiser les filtres
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Active filters */}
        {(selectedCategory !== "Tous" ||
          selectedLevel !== "Tous" ||
          selectedPriceRange !== 0 ||
          showCertifiedOnly) && (
          <div className="mb-4 flex flex-wrap gap-2">
            {selectedCategory !== "Tous" && (
              <Badge
                variant="secondary"
                className="bg-[#8B7355] text-white hover:bg-[#6B5744]"
              >
                {selectedCategory}
              </Badge>
            )}
            {selectedLevel !== "Tous" && (
              <Badge
                variant="secondary"
                className="bg-[#8B7355] text-white hover:bg-[#6B5744]"
              >
                {selectedLevel}
              </Badge>
            )}
            {selectedPriceRange !== 0 && (
              <Badge
                variant="secondary"
                className="bg-[#8B7355] text-white hover:bg-[#6B5744]"
              >
                {priceRanges[selectedPriceRange].label}
              </Badge>
            )}
            {showCertifiedOnly && (
              <Badge
                variant="secondary"
                className="bg-[#8B7355] text-white hover:bg-[#6B5744]"
              >
                Certifiant
              </Badge>
            )}
          </div>
        )}

        {/* Results count */}
        <p className="text-sm text-[#6B5744] mb-4">
          {filteredCourses.length} formation{filteredCourses.length > 1 ? "s" : ""}{" "}
          trouvée{filteredCourses.length > 1 ? "s" : ""}
        </p>

        {/* Course cards */}
        <div className="space-y-4">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} navigate={navigate} />
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-[#E8D4B8] rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={40} className="text-[#8B7355]" />
            </div>
            <h3 className="text-xl font-semibold text-[#8B7355] mb-2">
              Aucune formation trouvée
            </h3>
            <p className="text-[#6B5744] mb-6">
              Essayez de modifier vos critères de recherche
            </p>
            <Button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("Tous");
                setSelectedLevel("Tous");
                setSelectedPriceRange(0);
                setShowCertifiedOnly(false);
              }}
              className="bg-[#8B7355] hover:bg-[#6B5744] text-white rounded-full"
            >
              Réinitialiser les filtres
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}

function CourseCard({
  course,
  navigate,
}: {
  course: Course;
  navigate: (path: string) => void;
}) {
  return (
    <div
      onClick={() => navigate(`/course/${course.id}`)}
      className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
    >
      <div className="relative">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-48 object-cover"
        />
        <button className="absolute top-3 right-3 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
          <Heart size={20} className="text-[#8B7355]" />
        </button>
        {course.certified && (
          <div className="absolute bottom-3 left-3">
            <Badge className="bg-[#8B7355] text-white">
              Certifiante
            </Badge>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-[#8B7355] bg-[#F5E6D3] px-3 py-1 rounded-full">
            {course.category}
          </span>
          <span className="text-xs text-[#6B5744]">{course.duration}</span>
        </div>
        <h3 className="font-bold text-[#3D3D3D] mb-2 line-clamp-2">
          {course.title}
        </h3>
        <p className="text-sm text-[#6B5744] mb-3">{course.instructor}</p>
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            <Star size={16} className="text-yellow-500 fill-yellow-500 mr-1" />
            <span className="font-semibold text-sm text-[#3D3D3D]">
              {course.rating}
            </span>
          </div>
          <span className="text-xs text-[#6B5744] ml-2">
            ({course.reviews} avis)
          </span>
          <span className="text-xs text-[#6B5744] ml-auto">
            {course.students.toLocaleString()} étudiants
          </span>
        </div>
        <div className="flex items-center justify-between">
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
          <Badge
            variant="outline"
            className="border-[#8B7355] text-[#8B7355]"
          >
            {course.level}
          </Badge>
        </div>
      </div>
    </div>
  );
}
