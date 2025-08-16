import {MapPin} from "lucide-react";

const AdditionalInfo = () => (
<div className="bg-white rounded-lg shadow border">
    <div className="p-6">
        <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-blue-500"/>
            <h2>기타 정보</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <h4 className="mb-2">주소</h4>
                <p className="text-gray-600">서울시 관악구 국회단지 19길 3</p>
            </div>
            <div>
                <h4 className="mb-2">병역사항</h4>
                <p className="text-gray-600">육군 병장 만기제대</p>
            </div>
            <div>
                <h4 className="mb-2">희망연봉</h4>
                <p className="text-gray-600">3,600만원 이상</p>
            </div>
        </div>
    </div>
</div>
)

export default AdditionalInfo