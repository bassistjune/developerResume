import {Calendar, Github, Mail, Phone} from "lucide-react";
import {TopHeaderProps} from "@/Constant/topHeader.ts";

const Header = ({data}: {data: TopHeaderProps}) => {
    const parseDescription = (text: string, idx: number) => {
        const parts = text.split(/\$\{(.*?)\}/g)
        // parts = [일반, 강조, 일반]
        if (text && idx === 0) {
            return parts[0]
        } else if (text && idx === 1) {
            return parts[1]
        } else if (text && idx === 2) {
            return parts[2]
        }
    }


    return (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow-lg">
            <div className="p-8">
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <div
                        className="w-32 aspect-square bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full flex items-center justify-center overflow-hidden">
                        {/*<User className="w-16 h-16 text-white" />*/}
                        <img src="/images/profile_img_origin.jpg" alt={'프로필_이미지'}
                             className="w-full h-auto object-cover translate-y-[10px]"/>
                    </div>
                    <div className="flex-1 text-center md:text-left">
                        <h1 className="mb-4 text-blue-900">{data.name}</h1>
                        <p className="text-lg text-gray-700 mb-4">
                            {parseDescription(data?.description, 0)}<span className="font-semibold text-blue-700">{parseDescription(data?.description, 1)}</span> {parseDescription(data?.description, 2)}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="flex items-center gap-2 text-gray-600">
                                <Calendar className="w-4 h-4 text-blue-500"/>
                                <span>{data.birth}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <Mail className="w-4 h-4 text-blue-500"/>
                                <a href="mailto:bassisjune@gmail.com" className="hover:text-blue-600 transition-colors">
                                    {data.mail}
                                </a>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <Phone className="w-4 h-4 text-blue-500"/>
                                <a href="tel:010-3278-2063">{data.phone}</a>
                                {/*<span>010-3278-2063</span>*/}
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <Github className="w-4 h-4 text-blue-500"/>
                                <a
                                    href="https://github.com/bassistjune"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-blue-600 transition-colors"
                                >
                                    {data.git.replace('https://', '')}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header;