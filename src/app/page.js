import React from 'react'

import Hero from '@/components/ui/Hero';
import connectDB from '../lib/config/db';
const page = () => {
  connectDB()
  return (
    <div>
      <Hero/>
    </div>
  )
}

export default page