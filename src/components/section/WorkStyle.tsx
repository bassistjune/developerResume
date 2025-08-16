import {Award} from "lucide-react";

const WorkStyle = () => (

    <div className="bg-white rounded-lg shadow border">
        <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-blue-500"/>
                <h2>업무 및 근무 스타일</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="mb-2 text-blue-800">명확한 지시와 업무진행 선호</h4>
                    <p className="text-sm text-gray-700">체계적인 업무 프로세스를 통해 효율적으로 작업합니다.</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="mb-2 text-green-800">프로젝트에서 발생하는 이슈에 신속히 대응</h4>
                    <p className="text-sm text-gray-700">문제 해결에 적극적으로 임하며 마감 기한을 준수합니다.</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="mb-2 text-purple-800">다양한 도구와 기술 활용</h4>
                    <p className="text-sm text-gray-700">새로운 기술에 대한 학습 의지가 높습니다.</p>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg">
                    <h4 className="mb-2 text-yellow-800">팀워크와 소통 중시</h4>
                    <p className="text-sm text-gray-700">효과적인 협업을 위한 커뮤니케이션을 중요하게 생각합니다.</p>
                </div>
            </div>
        </div>
    </div>
)


export default WorkStyle;