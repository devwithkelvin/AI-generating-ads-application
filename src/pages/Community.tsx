import { useEffect, useState } from "react";
import type { Project } from "../types";
import { dummyGenerations } from "../assets/assets";
import { Loader2 } from "lucide-react";
import ProjectCard from "../components/projectCard";

function Community() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  //function to get projs
  const fetchProjects = async () => {
    setTimeout(() => {
      setProjects(dummyGenerations);
      setLoading(false);
    }, 3000);
  };
  //useeffect
  useEffect(() => {
    fetchProjects();
  }, []);
  //ternary operator changes
  return loading ? (
    <div className="flex justify-center items-center min-h-screen">
      <Loader2 className="size-7 animate-spin text-indigo-400" />
    </div>
  ) : (
    // when all data has been fetched from the dummy area
    <div className="min-h-screen text-white p-6 md:p-12 my-28">
      <div className="max-w-6xl mx-auto">
        <header>
          <h1 className="text-3xl md:text-4xl font-semibold mb-4">Community</h1>
          <p className="text-gray-400">
            see what others are creating with UGC.ai
          </p>
        </header>
        {/* projects list */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              gen={project}
              setGenerations={setProjects}
              forCommunity={true}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Community;
