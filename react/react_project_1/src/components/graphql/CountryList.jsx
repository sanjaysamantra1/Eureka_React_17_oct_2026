import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';

const GET_COUNTRIES_QUERY = gql`
	  query {
		countries {
		  code
		  name
		  capital
		  currency
		}
	  }
	`;

// fetch data from graphQL API & display in a table
export default function CountryList() {
    const { loading, error, data } = useQuery(GET_COUNTRIES_QUERY);
    console.log(data);

    return <>
        <h3>Country List</h3>

        <table className="table table-bordered">
            <tbody>
                {data.countries.map((country) => {
                    return <tr key={country.code}>
                        <td>{country.code}</td>
                        <td>{country.name}</td>
                        <td>{country.capital}</td>
                        <td>{country.currency}</td>
                    </tr>
                })}
            </tbody>
        </table>
    </>
}
