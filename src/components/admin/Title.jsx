import React from 'react'

const Title = ({txt1,txt2}) => {
  return (
    <div className='font-medium text-2xl'>
        {txt1} <span className='underline text-primary'>
        {txt2}
        </span>
    </div>
  )
}

export default Title