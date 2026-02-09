import React from 'react'

export default function api2(props) {
    const { code } = props;

    const fetchData = async () => {
        const url = `https://restcountries.com/v3.1/alpha/${code}`
        const data = await fetch(url);
       


    return data.json();
    }
}