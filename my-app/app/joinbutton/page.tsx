'use client'

import React, { useState } from 'react'
import Link from 'next/link'

const JoinButtonPage = () => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)

  const handleSelect = (option: string) => {
    setSelectedOption(option)
    console.log(`User selected join method: ${option}`)
  }

  return (
    <div className="p-4 space-y-4"> 
      <h1 className="text-2xl font-bold">Join Page</h1>
      
      {selectedOption && (
        <p className="text-sm text-gray-600">
          Last clicked option: <strong>{selectedOption}</strong>
        </p>
      )}

      <ul className="space-y-2 list-disc pl-5">
        <li>
          <Link 
            href="/JoinButton/1" 
            onClick={() => handleSelect('Email')}
            className="text-blue-600 hover:underline"
          >
            Email
          </Link>
        </li>
        <li>
          <Link 
            href="/JoinButton/2" 
            onClick={() => handleSelect('Password')}
            className="text-blue-600 hover:underline"
          >
            Password
          </Link>
        </li>
      </ul>
    </div>
  )
}

export default JoinButtonPage