import React from 'react'
import { useState, useEffect } from 'react'
import api from '../api/api'
import './Countries.css'
import api2 from '../api/api2'
export default function Countries(props) {
  const [countries, setCountries] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [countryName, setCountryName] = useState('')
  const [countryCode, setCountryCode] = useState('')


  useEffect(() => {
    const fetchData = async () => {
      const result = await api({ name: countryName ? countryName : 'india' })
      setCountries(result)
    }
    fetchData()
  }, [countryName])

  useEffect(() => {
    const fetchDataByCode = async () => {
      if (countryCode) {
        const result = await api2({ code: countryCode ? countryCode : 'IN' })
        setCountries([result])
      }
    }
    fetchDataByCode()
  }, [countryCode])

  return (
    <div>
      <div>
        <input type="text" placeholder="Enter country name" onChange={(e) => setInputValue(e.target.value)} />
        <button onClick={() => setCountryName(inputValue)}>Search</button>
      </div>
      {countries.map((country, index) => (
        <div key={index}>
          <h2>{country.name.common}</h2>
          <img src={country.flags.png} width="100" />
          <p>Capital: {country.capital ? country.capital[0] : 'N/A'}</p>
          <p>Population: {country.population.toLocaleString()}</p>
          <p>Region: {country.region}</p>
          <p>Languages:</p>
          <ul>
            {country.languages && Object.values(country.languages).map((language, langIndex) => (
              <li key={langIndex}>{language}</li>
            ))}


          </ul>
          <ul>
            {country.borders?.length > 0 ? (
              country.borders.map(borderc => (
                <li key={borderc}> <button onClick={() => setCountryCode(borderc)}>{borderc}</button></li>
              ))
            ) : (
              <li>No bordering countries</li>
            )}
          </ul>


        </div>
      ))}
    </div>
  )
}

