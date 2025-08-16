import { Code } from "lucide-react";
import {ISkills} from "@/Constant/data.ts";
import ProgressBar from "@/components/parts/ProgressBar.tsx";

import Badge from '@/components/parts/Badge'
const Skill = ({skills} : { skills: ISkills }) => (
    <div className="bg-white rounded-lg shadow border">
        <div className="p-6">
            <div className="flex items-center gap-2 mb-6">
                <Code className="w-5 h-5 text-blue-500"/>
                <h2>기술 스택</h2>
            </div>
            <div className="space-y-6">
                <div>
                    <h3 className="mb-4 flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        Frontend
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {skills.frontend.map((skill) => (
                            <div key={skill.name} className="space-y-2">
                                <div className="flex justify-between">
                                    <span>{skill.name}</span>
                                    <span className="text-sm text-gray-500">{skill.level}%</span>
                                </div>
                                <ProgressBar value={skill.level}/>
                            </div>
                        ))}
                    </div>
                </div>

                <hr className="border-gray-200"/>

                <div>
                    <h3 className="mb-4 flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        MarkUp & Styling
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {skills.styling.map((skill) => (
                            <div key={skill.name} className="space-y-2">
                                <div className="flex justify-between">
                                    <span>{skill.name}</span>
                                    <span className="text-sm text-gray-500">{skill.level}%</span>
                                </div>
                                <ProgressBar value={skill.level}/>
                            </div>
                        ))}
                    </div>
                </div>

                <hr className="border-gray-200"/>

                <div>
                    <h3 className="mb-4 flex items-center gap-2">
                        <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                        Tools & DevOps
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {skills.tools.map((skill) => (
                            <div key={skill.name} className="space-y-2">
                                <div className="flex justify-between">
                                    <span>{skill.name}</span>
                                    <span className="text-sm text-gray-500">{skill.level}%</span>
                                </div>
                                <ProgressBar value={skill.level}/>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-6">
                    <h3 className="mb-3">기타 기술</h3>
                    <div className="flex flex-wrap gap-2">
                        {[
                             "Jenkins", "Yona", "Vercel", "GasMask", "SonarQube",
                            "Figma", "PhotoShop", "AdobeXd", "Zeppelin", "Sketch",
                            "VSCode", "WebStorm", "Nova", "Atom", "EditPlus", "IntelliJ IDEA"
                        ].map((tech) => (
                            <Badge key={tech} variant="secondary">
                                {tech}
                            </Badge>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>

)


export default Skill;