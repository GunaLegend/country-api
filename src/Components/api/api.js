import React from 'react'

export default async function api(props) {
    const { name } = props
  const url = 'https://restcountries.com/v3.1/name/'

  const data = await fetch(`${url}${name}`)
  return data.json()
} 
  
    