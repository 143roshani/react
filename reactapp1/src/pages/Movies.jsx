import React from 'react'
import Card from '../components/Card';
import movies from '../Data/movies';

const MoviesPage = () => {
    return (
        <>
            <h1 style={{ textAlign: "center" }}>Movies</h1 >
            <div className="app-container">
                {movies.map((item, i) => (
                    <Card
                        key={i}
                        title={item.title}
                        release={item.release}
                        director={item.director}
                        image={item.image}
                    />
                ))}

            </div>
        </>
    );
};

export default MoviesPage