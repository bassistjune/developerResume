import {GraduationCap} from "lucide-react";

const Education = () => (
    <div className="bg-white rounded-lg shadow border">
        <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-5 h-5 text-blue-500"/>
                <h2>학력 및 교육</h2>
            </div>
            <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                    <h3>호서대학교 실용음악과 중퇴<span className="text-sm">(3학년 수료 후 중퇴)</span></h3>
                    <p className="text-gray-600">2008.03 ~ 2016. 06</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                    <h3>서아고등학교 졸업</h3>
                    <p className="text-gray-600">2005.03 ~ 2008.02</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                    <h3>더조은컴퓨터학원(신촌점) UI/UX 기초 과정 수료</h3>
                    <p className="text-gray-600">2020.11 ~ 2021.03</p>
                </div>
            </div>
        </div>
    </div>

)

export default Education