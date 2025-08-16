import {User} from "lucide-react";

const Introduction = () => (

    <div className="bg-white rounded-lg shadow border">
        <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-blue-500"/>
                <h2>소개</h2>
            </div>
            <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="leading-relaxed">
                        • <strong>새로운 기술과 문제 해결에 관심이 많아</strong> Vue.js, Nuxt.js, TypeScript 등 다양한 스택을 활용해 복잡한 문제를 해결한
                        경험이 있습니다.
                    </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="leading-relaxed">
                        • <strong>프론트엔드뿐 아니라 백엔드(Spring Boot, MariaDB, Redis)에 대한 학습과 경험을 통해</strong> 전체적인 개발 흐름을 이해하여,
                        팀과 효과적으로 협업할 수 있습니다.
                    </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="leading-relaxed">
                        • <strong>문제 해결 능력과 책임감을 바탕으로</strong> 프로젝트 마감 기한을 준수하며 높은 품질의 결과물을 제공합니다.
                    </p>
                </div>
            </div>
        </div>
    </div>
)

export default Introduction