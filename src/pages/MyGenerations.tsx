import { useState } from "react";
import { useEffect } from "react";
import type { Project } from "../types";
import { Loader2 } from "lucide-react";
import ProjectCard from "../components/projectCard";
import { dummyGenerations } from "../assets/assets";
import { PrimaryButton } from "../components/Buttons";
function MyGenerations() {
  const [generations, setGenerations] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  //function to get projs
  const fetchGenerations = async () => {
    setTimeout(() => {
      setGenerations(dummyGenerations);
      setLoading(false);
    }, 3000);
  };
  //useeffect
  useEffect(() => {
    fetchGenerations();
  }, []);

  return loading ? (
    <div className="flex justify-center items-center min-h-screen">
      <Loader2 className="size-7 animate-spin text-indigo-400" />
    </div>
  ) : (
    <div className="min-h-screen text-white p-6 md:p-12 my-28">
      <div className="max-w-6xl mx-auto">
        <header>
          <h1 className="text-3xl md:text-4xl font-semibold mb-4">
            my generations
          </h1>
          <p className="text-gray-400">
            view and manage your AI generated content
          </p>
        </header>
        {/* generations list */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          {generations.map((gen) => (
            <ProjectCard
              key={gen.id}
              gen={gen}
              setGenerations={setGenerations}
              // forCommunity={true}
            />
          ))}
        </div>
        {/* supposing that my genreations is empty */}
        {generations.length === 0 && (
          <div className="text-center py-20 bg-white/5 ronded-xl border border-white/10">
            <h3 className="text-xl font-meduim mb-2">No Generations Yet</h3>
            <p className="text-gray-400 mb-6">
              start creating stunning product photos today
            </p>
            <PrimaryButton onClick={() => (window.location.href = "/generate")}>
              Create New Generation
            </PrimaryButton>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyGenerations;
