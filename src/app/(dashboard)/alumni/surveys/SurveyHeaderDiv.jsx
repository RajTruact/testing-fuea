import { User, UserCircle2Icon, UsersIcon } from 'lucide-react'
import React from 'react'

const SurveyHeaderDiv = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-300 dark:border-gray-600 p-6 mb-6 text-gray-900 dark:text-gray-100">
        <div className="flex items-center justify-start">
            <User className="w-6 h-6 text-brand-600 fill-brand-600 dark:text-brand-500 dark:fill-brand-500 mr-2"/>
            <h1 className="sm:text-xl text-lg font-bold">Alumni Reunions & Surveys</h1>
        </div>
        <p className="text-sm mt-2 text-left sm:text-left text-gray-600 dark:text-gray-300">Reconnect with your batchmates, share memories,
            and participate in surveys to help shape the future of IIT Kanpur.
            Browse upcoming reunions, register your interest, and stay updated on event details.</p>
    </div>
  )
}

export default SurveyHeaderDiv