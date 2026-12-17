import React from 'react'
import { Award, Calendar, Building, Database, Terminal, Server, Code, Globe } from 'lucide-react'
import { getFile } from './Certificates'

const Certification = ({currentTheme}) => {
    const certifications = [
        { date: "Mar 2025", name: "Node.js & MongoDB", issuer: "I-Tech Computer Classes", icon: <Code className="w-5 h-5" />, iconColor: "text-red-600", bgColor: "bg-red-100", file: "nodejs-mongodb.jpg" },
        { date: "Feb 2025", name: "Front-End Developer", issuer: "I-Tech Computer Classes", icon: <Globe className="w-5 h-5" />, iconColor: "text-teal-600", bgColor: "bg-teal-100", file: "front-end-developer.jpg" },
        { date: "Jan 2025", name: ".NET Framework", issuer: "I-Tech Computer Classes", icon: <Server className="w-5 h-5" />, iconColor: "text-blue-600", bgColor: "bg-blue-100", file: "dot-net.jpg" },
        { date: "Jan 2025", name: "SQL", issuer: "I-Tech Computer Classes", icon: <Database className="w-5 h-5" />, iconColor: "text-purple-600", bgColor: "bg-purple-100", file: "sql.jpg" },
        { date: "Jan 2025", name: "PL/SQL", issuer: "I-Tech Computer Classes", icon: <Database className="w-5 h-5" />, iconColor: "text-indigo-600", bgColor: "bg-indigo-100", file: "plsql.jpg" },
        { date: "Aug 2024", name: "Advance Java", issuer: "I-Tech Computer Classes", icon: <Terminal className="w-5 h-5" />, iconColor: "text-orange-600", bgColor: "bg-orange-100", file: "advance-java.jpg" },
        { date: "Jun 2024", name: "Diploma in Web Programming", issuer: "I-Tech Computer Classes", icon: <Globe className="w-5 h-5" />, iconColor: "text-blue-600", bgColor: "bg-blue-100", file: "web-programming.jpg" },
        { date: "Jan 2024", name: "C/C++ Programming", issuer: "I-Tech Computer Classes", icon: <Terminal className="w-5 h-5" />, iconColor: "text-green-600", bgColor: "bg-green-100", file: "c-cpp.jpg" },
        { date: "Mar 2024", name: "Frontend Development using React", issuer: "Coursera", icon: <Globe className="w-5 h-5" />, iconColor: "text-pink-600", bgColor: "bg-pink-100", file: "coursera-react.pdf" },
        { date: "Apr 2024", name: "Enhancing Soft Skills and Personality", issuer: "NPTEL", icon: <Award className="w-5 h-5" />, iconColor: "text-yellow-600", bgColor: "bg-yellow-100", file: "nptel-enhancing-soft-skills.pdf" },
        { date: "Mar 2024", name: "Soft Skill Development", issuer: "NPTEL", icon: <Award className="w-5 h-5" />, iconColor: "text-teal-600", bgColor: "bg-teal-100", file: "nptel-soft-skill-development.pdf" },
    ];

    const getDarkModeBg = (bgColor) => {
        const colorMap = {
            'bg-blue-100': 'dark:bg-blue-900/70',
            'bg-green-100': 'dark:bg-green-900/70',
            'bg-purple-100': 'dark:bg-purple-900/70',
            'bg-orange-100': 'dark:bg-orange-900/70',
            'bg-red-100': 'dark:bg-red-900/70',
            'bg-indigo-100': 'dark:bg-indigo-900/70',
            'bg-pink-100': 'dark:bg-pink-900/70',
            'bg-yellow-100': 'dark:bg-yellow-900/70',
            'bg-teal-100': 'dark:bg-teal-900/70',
        };
        return colorMap[bgColor] || 'dark:bg-gray-800';
    };

    const getHoverBackground = () => {
        if (currentTheme.bg === 'bg-gray-900') {
            return '[@media(hover:hover)]:hover:bg-gray-800/70'; 
        } else if (currentTheme.bg === 'bg-blue-50') {
            return '[@media(hover:hover)]:hover:bg-blue-100/50';
        } else if (currentTheme.bg === 'bg-purple-50') {
            return '[@media(hover:hover)]:hover:bg-purple-100/50';
        } else {
            return '[@media(hover:hover)]:hover:bg-gray-50';
        }
    };

    return (
        <div className={`${currentTheme.card} ${currentTheme.shadow} rounded-2xl p-6 mb-6`}>
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg">
                    <Award className="w-6 h-6 text-white" />
                </div>
                <h2 className={`text-2xl font-bold ${currentTheme.textColor}`}>Certifications</h2>
            </div>
            
            <div className="space-y-4">
                {certifications.map((cert, index) => {
                    const url = cert.file && getFile(cert.file);
                    const Box = url ? 'a' : 'div';
                    return (
                    <Box 
                        {...(url ? { href: url, target: '_blank', rel: 'noopener noreferrer' } : {})}

                        key={index} 
                        className={`${url ? 'tap cursor-pointer' : ''} block p-4 rounded-xl border ${currentTheme.border} [@media(hover:hover)]:hover:scale-[1.02] transition-all duration-300 [@media(hover:hover)]:hover:shadow-lg ${getHoverBackground()}`}
                    >
                        <div className="flex items-start gap-4">
                            <div className={`p-3 rounded-xl ${cert.bgColor} ${getDarkModeBg(cert.bgColor)}`}>
                                <div className={cert.iconColor}>
                                    {cert.icon}
                                </div>
                            </div>
                            
                            <div className="flex-1 min-w-0">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                                    <h3 className={`font-bold text-lg break-words ${currentTheme.textColor}`}>{cert.name}</h3>
                                    {cert.date && <span className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                                        <Calendar className="w-3 h-3" />
                                        {cert.date}
                                    </span>}
                                </div>
                                
                                <div className="flex items-center gap-2">
                                    <Building className="w-4 h-4 text-gray-400" />
                                    <span className={`${currentTheme.main} truncate`}>{cert.issuer}</span>
                                </div>
                                {url && <span className="block mt-2 text-sm font-medium text-blue-600">View certificate →</span>}
                            </div>
                        </div>
                    </Box>
                    );
                })}
            </div>
        </div>
    )
}

export default Certification
