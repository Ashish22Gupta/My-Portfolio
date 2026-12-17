import React from 'react'

const Copyright = ({currentTheme}) => {
  return (
    <div className={`w-full flex flex-row justify-center text-lg ${currentTheme.main} max-md:text-base text-center`}>
      Copyright © 2026 Ashish Gupta - All Rights are Reserved
    </div>
  )
}

export default Copyright
