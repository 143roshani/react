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

  /* {
    id:1,
    title:"Avengers:the Endgame",
    director:"anthony",
    release:"2024-1-4",
    image:"https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_FMjpg_UX1000_.jpg",
  }
  ,
  {
    id:2,
    title:"HERO",
    director:"manish shah",
    release:"2024-1-4",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyFi-XKOsb1bMrVMyrUKAYjdKNqy4HvsqVgGbRRgQHaOR68VIFup7md_eKxGvKXoOqPPs5",
  }
  ,
  {
    id:3,
    title:"Peninsula",
    director:"kim young",
    release:"2024-1-4",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYIGYO3iL8V87jASkUOz2gsti1rDWewot-Og&s",
  }
  ,
  {
    id:4,
    title:"The witch",
    director:"kim young",
    release:"2024-1-4",
    image:"https://upload.wikimedia.org/wikipedia/en/thumb/c/ca/The_Witch-Part_1._The_Subversion.jpg/250px-The_Witch-Part_1._The_Subversion.jpg",
  }
  ,
{id:5,
    title:"your name",
    director:"kim young",
    release:"2024-1-4",
    image:"https://m.media-amazon.com/images/M/MV5BOTkzMGIyYzAtMDQyYi00OTkxLWI2ZGMtODNmYjMyMWM3ZGY1XkEyXkFqcGc@._V1_.jpg",
},
    {
    id:6,
    title:"a mero hajur",
    director:"deepa",
    release:"2024-1-4",
    image:"https://upload.wikimedia.org/wikipedia/en/thumb/1/13/A_Mero_Hajur_4_film_poster.jpg/250px-A_Mero_Hajur_4_film_poster.jpg",
  
    }
    ,
    {
      id:7,
    title:"train to busan",
    director:"kim young",
    release:"2024-1-4",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCacqVpimBm6OoONk-KHUaD3mmvH8-0S52GQ&s",
    }
    ,
    {
      id:8,
    title:"lucifer",
    director:"to holland",
    release:"2024-1-4",
    image:"https://resizing.flixster.com/PYMILH2RwjmJ3uCZyBAEDihOIG4=/ems.cHJkLWVtcy1hc3NldHMvdHZzZXJpZXMvUlRUVjI3OTYxMS53ZWJw",
    }
    ,
{
  id:9,
    title:"spiderma",
    director:"bruz khalifa",
    release:"2024-1-4",
    image:"https://variety.com/wp-content/uploads/2015/02/spidey.jpg",
}

,
{
  id:10,
  title:"interstellar",
  director:"Christopher Nolan. ",
  release: "1990-9-13",
  image:"https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p10543523_p_v8_as.jpg",
}
,
{
  id:11,
  title:"motu paltu",
  director:"kim young ",
  release: "1999-09-08",
  image:"https://img1.hotstarext.com/image/upload/f_auto/sources/r1/cms/prod/7300/1733998017300-i",
}
,
{
  id:12,
  title:"happiness",
  director:"roshni ",
  release: "1923-09-08",
  image:"https://th-i.thgim.com/public/entertainment/movies/erlo3p/article65366728.ece/alternates/FREE_1200/happiness.jpeg",
}
,
{
  id:13,
  title:"a mero hajur",
  director:"deepa ",
  release: "2003-06-17",
  image:"https://m.media-amazon.com/images/M/MV5BYzkzODZhNjgtZTQxNS00YWNlLTllMWYtN2Y3ZDM5ZjJmZDlhXkEyXkFqcGc@._V1_.jpg",
}
,
{
  id:13,
  title:"a mero hajur",
  director:"deepa ",
  release: "2003-06-17",
  image:"https://m.media-amazon.com/images/M/MV5BYzkzODZhNjgtZTQxNS00YWNlLTllMWYtN2Y3ZDM5ZjJmZDlhXkEyXkFqcGc@._V1_.jpg",
}
,
{
  id:13,
  title:"a mero hajur",
  director:"deepa ",
  release: "2003-06-17",
  image:"https://m.media-amazon.com/images/M/MV5BYzkzODZhNjgtZTQxNS00YWNlLTllMWYtN2Y3ZDM5ZjJmZDlhXkEyXkFqcGc@._V1_.jpg",
}
,
{
  id:13,
  title:"a mero hajur",
  director:"deepa ",
  release: "2003-06-17",
  image:"https://m.media-amazon.com/images/M/MV5BYzkzODZhNjgtZTQxNS00YWNlLTllMWYtN2Y3ZDM5ZjJmZDlhXkEyXkFqcGc@._V1_.jpg",
}
,
{
  id:13,
  title:"a mero hajur",
  director:"deepa ",
  release: "2003-06-17",
  image:"https://m.media-amazon.com/images/M/MV5BYzkzODZhNjgtZTQxNS00YWNlLTllMWYtN2Y3ZDM5ZjJmZDlhXkEyXkFqcGc@._V1_.jpg",
}
,
{
  id:13,
  title:"a mero hajur",
  director:"deepa ",
  release: "2003-06-17",
  image:"https://m.media-amazon.com/images/M/MV5BYzkzODZhNjgtZTQxNS00YWNlLTllMWYtN2Y3ZDM5ZjJmZDlhXkEyXkFqcGc@._V1_.jpg",
}
,
{
  id:13,
  title:"a mero hajur",
  director:"deepa ",
  release: "2003-06-17",
  image:"https://m.media-amazon.com/images/M/MV5BYzkzODZhNjgtZTQxNS00YWNlLTllMWYtN2Y3ZDM5ZjJmZDlhXkEyXkFqcGc@._V1_.jpg",
}
,
{
  id:13,
  title:"a mero hajur",
  director:"deepa ",
  release: "2003-06-17",
  image:"https://m.media-amazon.com/images/M/MV5BYzkzODZhNjgtZTQxNS00YWNlLTllMWYtN2Y3ZDM5ZjJmZDlhXkEyXkFqcGc@._V1_.jpg",
} */

// }


