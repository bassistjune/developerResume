import {Briefcase, ExternalLink} from "lucide-react";
import {IProject} from "@/Constant/data.ts";
import Badge from "@/components/parts/Badge.tsx";


const Project = ({projects}: {projects : IProject[]}) => (
    <div className="bg-white rounded-lg shadow border">
        <div className="p-6">
            <div className="flex items-center gap-2 mb-6">
                <Briefcase className="w-5 h-5 text-blue-500"/>
                <h2>프로젝트 경험</h2>

                <span className="ml-auto text-sm">총 2년 4개월</span>
            </div>
            <div className="space-y-6">
                {projects.map((project, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg border-l-4 border-l-blue-500">
                        <div className="p-6">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                                <h3>{project.title}</h3>
                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1 text-blue-600 hover:text-blue-800 transition-colors"
                                    >
                                        <ExternalLink className="w-4 h-4"/>
                                        바로가기
                                    </a>
                                )}
                            </div>
                            <p className="text-gray-600 mb-2">{project.period}</p>
                            <p className="text-sm text-gray-500 mb-4">{project.role}</p>

                            <div className="space-y-4">
                                <div>
                                    <h4 className="mb-2">사용 기술</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((tech) => (
                                            <Badge key={tech} variant="outline">
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="mb-2">주요 성과</h4>
                                    <ul className="space-y-2">
                                        {project.achievements.map((achievement, idx) => (
                                            <li key={idx} className="flex items-start gap-2">
                                                <div
                                                    className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                                <span className="text-sm">{achievement}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
)

export default Project;