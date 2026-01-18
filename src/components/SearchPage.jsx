import React, { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import search_context from '../context/searchRef';
import Item from './Item';
import Not_found from './Not_found';

function SearchPage() {
    const [searchItem, setSearchItem] = useState([]);
    const { searchRef } = useContext(search_context);
    const param = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const searchItemFetch = async (query) => {
            try {
                let res = await fetch(`http://localhost:3000/search?query=${query}`);
                if (res.status === 200) {
                    const data = await res.json();
                    if (data && data.length > 0) {
                        setSearchItem(data);
                    } else {
                        alert("No items found for the query");
                    }
                } else {
                    alert("Error fetching search results. Please try again.");
                }
            } catch (error) {
                console.error("Error fetching items:", error);
                alert("Something went wrong while fetching search results.");
            }
        };

        const query = param.query;
        searchRef.current.value = query;
        searchItemFetch(query);
    }, [param.query, searchRef]);

    return (
        <div>
            {searchItem.length > 0 ? (
                searchItem.map((item, index) => (
                    <Item key={index} item={item} />
                ))
            ) : (
                <Not_found message={"No items found."} />
            )}
        </div>
    );
}

export default SearchPage;

