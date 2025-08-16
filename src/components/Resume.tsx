
import Education from "@/components/section/Education.tsx";
import AdditionalInfo from "@/components/section/AdditionalInfo.tsx";
import WorkStyle from "@/components/section/WorkStyle.tsx";
import Introduction from "@/components/section/Introduction.tsx";
import Project from "@/components/section/Project.tsx";
import {projects, skills} from "@/Constant/data.ts";
import Skill from "@/components/section/Skill.tsx";
import Header from "@/components/section/Header.tsx";
import {TOP_HEADER} from "@/Constant/topHeader.ts";

export default function Resume() {

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Header Section */}
      <Header data={TOP_HEADER} />

      {/* Introduction */}
      <Introduction />

      {/* Skills Section */}
      <Skill skills={skills} />


      {/* Projects */}
      <Project projects={projects} />

      {/* Work Style */}
      <WorkStyle />
      {/* Education */}
      <Education />
      {/* Additional Info */}
      <AdditionalInfo />
    </div>
  );
}