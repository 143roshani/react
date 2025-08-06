import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Card from './components/Card';
import CompA from './components/compA';
import Navbar from './components/Navbar';
import Conditional from './components/Conditional';
import Props from './components/Props';
import movies from './Data/movies';
import Home from './pages/Home';
import Movies from './pages/Movies';
import About from './pages/About';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import SignupForm from './components/SignupForm';
function App() {


  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Blog" element={<Blog />} />
          <Route path="/About" element={<About />} />
          <Route path="/Movies" element={<Movies />} />
          <Route path="/Register"element={<SignupForm/>}/>
        </Routes>
      </BrowserRouter>
        </>
  );
}

export default App;

{/* <div>
      <Card
 title ="Avengers " director="Roshani" release="2003" image="https://m.media-amazon.com/images/I/91-UCbbhoiL.jpg">
      </Card>
        <Card  title ="Jawan" director="Roshani" release="2003" image="https://images.news18.com/ibnlive/uploads/2022/06/srk-1.jpg"></Card>
      
        <Card  title ="Sikandar" director="Aasna and Dheeraj" release="2025" image="https://upload.wikimedia.org/wikipedia/en/4/4a/Sikandar_2025_film_poster.jpg">
        </Card>
        
        <Card  title ="Train to busan" director="Jimin" release="2020" image="https://variety.com/wp-content/uploads/2016/05/train-to-busan-2.jpg"/>


        <Card title ="alice in boderland" director="Deepa" release="2025" image="https://resizing.flixster.com/Umubfp25u4Neqq2gSgyHUgEjfBY=/fit-in/705x460/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p18829068_b_h9_aa.jpg"/>

        <Card title ="the ex morning" director="Deepa" release="2025" image="https://i1.sndcdn.com/artworks-NWOxLbXkgwMSyqng-VRbZmQ-t500x500.png"/>

        <Card title ="Together" director="Deepa" release="2025" image="https://i1.sndcdn.com/artworks-000808913533-gcow4h-t1080x1080.jpg"/>

        <Card title ="your name" director="Deepa" release="2025" image="https://upload.wikimedia.org/wikipedia/en/thumb/0/0b/Your_Name_poster.png/250px-Your_Name_poster.png"/>

        <Card title ="jujutsu kaisen " director="Deepa" release="2025" image="https://upload.wikimedia.org/wikipedia/en/4/46/Jujutsu_kaisen.jpg"/>

<Card title ="Black clover" director="Deepa" release="2025" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkVxhmqhrhLqIKdSzdjf0KWwh0sULG75lj0Q&s"/>

 <Card title ="mr perfect " director="Deepa and Sandesh" release="2025" image="https://preview.redd.it/eiiyt22y6l691.jpg?width=1080&crop=smart&auto=webp&s=de16421843ffb65733b69020baa35982e6df18fa"/>

  <Card title ="sanam teri kasam" director="Roshani and Mohan" release="2025" image="https://filminformation.com/wp-content/uploads/2025/02/sanam-teri-kasam-66ee9038390ae12cbe3991a4_1726911124514_aa-1.jpg"/>
     </div>  */}
     



      




























      
      {/* <div className='app-container'> */}
        {/* <Card Details="Red Cotton Sari" price="2500" Discount="2000" image="https://www.taneira.com/dw/image/v2/BKMH_PRD/on/demandware.static/-/Sites-Taneira-product-catalog/default/dwf0ba9e1b/images/Taneira/Catalog/SABFNZPVG0101_1.jpg?sw=480&sh=728" />
      <Card Details="Blue Cotton Sari" price="2300" Discount="2100" image="https://imgs.search.brave.com/6NFzx8VTRjFCrUGdDcUHZw0v5GK__sH4ow6KIHhWhiM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pNS53/YWxtYXJ0aW1hZ2Vz/LmNvbS9zZW8vVHJh/ZGl0aW9uYWwtRXRo/bmljLVN0cmlwZWQt/SGFuZGxvb20tQ290/dG9uLUJsZW5kLVBs/YWluLVNhcmVlLWZv/ci1Xb21lbi1CbHVl/LVNhcmktUmVndWxh/ci1GaXQtV2l0aC1U/YXNzZWxzLVVuc3Rp/dGNoZWQtQmxvdXNl/LVBpZWNlXzU2ZTIx/ZWU0LTE5ZDEtNDdk/MS05ZWEyLTc4MmNi/ZjEzZWFlYS42MjQx/M2U3OWJhZDA0OGI0/OWUzYWU1MjA4Njdl/NWEwZi5qcGVnP29k/bkhlaWdodD01ODAm/b2RuV2lkdGg9NTgw/Jm9kbkJnPUZGRkZG/Rg" />
      <Card Details="white kurta" price="3500" Discount="3300" image="https://imgs.search.brave.com/5Q3vcEbJ0tw_XJUXdNe79TrzZPmAM3u2IZ4ku9iqAwg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLmV0/c3lzdGF0aWMuY29t/LzM4MjY1MjI4L2Mv/MjAwMC8yMDAwLzAv/MC9pbC80MjdkNDUv/NDc5NzIyMTY3MC9p/bF82MDB4NjAwLjQ3/OTcyMjE2NzBfNTRz/di5qcGc" />
      <Card Details="Bag" price="4500" Discount="3200" image="https://imgs.search.brave.com/2gtmko_3ALfgcarn1cBiTSOGKaK408tbHFcQ0yJwXro/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzEzLzgzLzE3Lzc0/LzM2MF9GXzEzODMx/Nzc0NjdfbGxLMmNS/UEZOTTdVNGl4SDAy/TEhEUHRpQnJSaVpu/SkIuanBn" />
      <Card Details="Side bag" price="2200" Discount="2000" image="https://imgs.search.brave.com/O2m4TMyvTKm-16bBD8cW6L7UqpAZN81xWlz1D1oolNg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9wcmV2/aWV3LnJlZGQuaXQv/Y3VzdG9tLXRhYmJ5/LWlzLWhlcmUtdjAt/NDlnZWprM2czMnZj/MS5qcGVnP3dpZHRo/PTY0MCZjcm9wPXNt/YXJ0JmF1dG89d2Vi/cCZzPTIxMDdlMGJj/MzE3OGY5ZTc0NzBi/MTBlNzZlOWYxMDRi/MTg1Yjg3NzM" />
      <Card Details="shoe" price="1500" Discount="1200" image="https://imgs.search.brave.com/xnXet4pogjy8ZRoBRgQiSwWXmvEQQpr7AU9aUUAl8_o/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sYXVn/aGluZ3NxdWlkLmNv/bS93cC1jb250ZW50/L3VwbG9hZHMvbWFy/ay1tY25haXJ5LWZ1/Y2stb2ZmLWNvbGxl/Y3Rpb24tMC5qcGc" />
      <Card Details="shoes" price="200" Discount="150" image="https://imgs.search.brave.com/0KQEkbVqVuZr3nTfGHKpNgSU7GYJNXyHMzCpnLlu7oA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFaVXpxTVhNQUwu/anBn" />
      <Card Details="White shoes" price="2500" Discount="2000" image="https://imgs.search.brave.com/65Mk3pahSiu2H9kENmRNsa6T0GQL9ZYdDEqu_eCnNms/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTgv/MjkzLzU0Ny9zbWFs/bC90d28td2hpdGUt/c2hvZXMtYXJlLW9u/LWEtd2hpdGUtc3Vy/ZmFjZS1waG90by5q/cGc" />
      <Card Details="Protein" price="25000" Discount="20000" image="https://imgs.search.brave.com/0lI3Q6PJ4Q40HlNgqb8UnzDfMcnjxUYBzAYp8a3hFtE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS1waG90by9w/cm90ZWluLWd5bV8y/My0yMTUxOTgwMDU4/LmpwZz9zZW10PWFp/c19oeWJyaWQmdz03/NDA" />
      <Card Details="iphone cover x" price="500" Discount="300" image="https://imgs.search.brave.com/9lD2uez7x6sDvee1lAC50yQYhuZoJIu4RQOq_sE51kQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODFGd0Q3Rm9YaUwu/anBn" />
      <Card Details="HP Laptop" price="125000" Discount="120000" image="https://imgs.search.brave.com/DvDdGLcP_OfdYW1q2g7ozeAC-i3OhIiMtUQacuywedM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA3LzgxLzE1LzE0/LzM2MF9GXzc4MTE1/MTQ2NV9DWW42QjhI/S2piaTZMSktoU3li/U1YwN0Q0M0YzV2E5/dy5qcGc" />
      <Card Details="LED setup" price="2500" Discount="2200" image="https://imgs.search.brave.com/R3FTRFwcbQ_mTmal1pce9RFYISWmb03-0kcQZhmHaag/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzc3L2Jj/LzgxLzc3YmM4MWE5/NzE3ZTY2MDU0YTFk/ZGQwNGVhNTA3YTgy/LmpwZw" />
      <Card Details="play station" price="25000" Discount="22000" image="https://imgs.search.brave.com/phMCknAFqB2UVIiabvloKk8SFA8c6E_aMAw6SjTlris/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bGlmZXdpcmUuY29t/L3RobWIvVXJNUF9i/SVJ0T29odmxRY3Uy/eGt2UEhuUzFvPS8z/NjB4MjQwL2ZpbHRl/cnM6bm9fdXBzY2Fs/ZSgpOm1heF9ieXRl/cygxNTAwMDApOnN0/cmlwX2ljYygpL1BT/NS1TbGltLVdpZGUt/ZmUyZjYzZTNiMWNm/NDQzYTgxZmVkNzFm/MTA5YWFjZDAuanBn" />
      <Card Details="iphone 17" price="222500" Discount="222000" image="https://imgs.search.brave.com/YOMglxn315Bymu-73uN-3yETSt49JgL01t9dcMuO_-w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/bW9zLmNtcy5mdXR1/cmVjZG4ubmV0L2hV/QjhHd2dFWGV4bXhq/NWZOd3JXV1cuanBn" />
      <Card Details="Collage bag" price="2500" Discount="2200" image="https://imgs.search.brave.com/NQ5wfsfNAwJ1jHEEkHbwN0L4ePe61Lf1nGNz_tyUQ1I/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODFnVVEwK1JKb0wu/anBn" />
      <Card Details="books" price="500" Discount="200" image="https://imgs.search.brave.com/E2ao1Wx8ks0S5LSlam-s_AEfOn7OntVjPVTywI7cpLY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zb2Np/YWxwcmludHN0dWRp/by5jb20vY2RuL3No/b3AvY29sbGVjdGlv/bnMvcGhvdG8tYm9v/ay1oZXJvLmpwZz92/PTE3NTI3ODM1Mjcm/d2lkdGg9NzUw" />
      <Card Details="T-shirt" price="2000" Discount="1000" image="https://imgs.search.brave.com/AOfvzZ-3HiV22YDjX2paN9Fi68Nh76lYa0H0popnkZY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA2LzYyLzQ4LzY3/LzM2MF9GXzY2MjQ4/NjczNF8yb0xuWktm/QmtsQmw3SlQ5cTdv/Z29id21JdmJKM0ZO/Ry5qcGc" />
      <Card Details="Phone screen" price="25000" Discount="20000" image="https://imgs.search.brave.com/bAa9DjeoBkIqGl2Tdbi-yOmbWMPwQMd49drGAQiv82E/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pNS53/YWxtYXJ0aW1hZ2Vz/LmNvbS9zZW8vb25u/LUNvcm5pbmctR2xh/c3MtU2NyZWVuLVBy/b3RlY3Rvci1mb3It/QXBwbGUtaVBob25l/LTExLWFuZC1pUGhv/bmUtWFJfMDUyZTgw/NzctZDk0MS00YzJl/LWEwNjAtZDZkZDc5/Zjc5NWE4LjYzMWIw/ZTNiZDMwNzU1NmFl/MzdkOTMxYmZlMDEx/NTZhLmpwZWc_b2Ru/SGVpZ2h0PTU4MCZv/ZG5XaWR0aD01ODAm/b2RuQmc9RkZGRkZG" />
      <Card Details="Bag" price="2500" Discount="1000" image="https://imgs.search.brave.com/fDB2ycF0rFQb1O9TZn9HsV8t3s5FQk2XTywKIZt6uAE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9odHRw/Mi5tbHN0YXRpYy5j/b20vRF9RX05QXzJY/XzczMTU1My1NTEI4/Nzk0NTE5OTg2N18w/NzIwMjUtRS1ib2xz/YS1zYWNvbGEtc2hv/cHBpbmctYmFnLWdy/YW5kZS1hbGNhLXRp/cmFjb2xvLW9tYnJv/LWx1eG8ud2VicA" />
      <Card Details="cycle" price="25000" Discount="20000" image="https://imgs.search.brave.com/oxCXfLmgBsI4m-21JWjYBGqz9gLtRx5kW5LsXMV2aCo/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly93d3cu/aGVyb2N5Y2xlcy5j/b20vZHcvaW1hZ2Uv/djIvQkdRSF9QUkQv/b24vZGVtYW5kd2Fy/ZS5zdGF0aWMvLS9T/aXRlcy1jeWNsZXMt/bWFzdGVyL2RlZmF1/bHQvZHcwMDcyNGYx/MC9Qcm9kdWN0cy9T/bGluZ3Nob3QvQkNT/TFMyNkJLR04wMDEv/TWVkaXVtJTIwKDEp/LnBuZz9zaD0xNjAm/c2ZybT1wbmc" />
      <Card Details="earing" price="1500" Discount="1200" image="https://imgs.search.brave.com/2j9VGGnvGaQNk6YwIBJh8Lx6FsHR3bxlHb3u-bWEmm4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA3LzA0LzExLzI2/LzM2MF9GXzcwNDEx/MjYyOF9CUU9ZcXRt/SmRQTnBhRVFhcWpH/R1hCbmwwWXpTejl6/Qy5qcGc" />

      <Card Details="bat" price="2500" Discount="2000" image="https://imgs.search.brave.com/bCr2Ig0OCydlMkxNpLOMhSIkpEkW1I0MquNFSzdul_c/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNTM1/OTg1ODQxL3Bob3Rv/L2NyaWNrZXQtYmF0/LWFuZC1iYWxsLmpw/Zz9zPTYxMng2MTIm/dz0wJms9MjAmYz1a/Z0Z5cXRjTDZUc1Fm/MW9rY1JtQ3pTdG15/bmlhbDBVMXB2Z1dw/NVVNRTdBPQ" />
       <Card Details="shirt Cotton Sari" price="2500" Discount="2000" image="https://imgs.search.brave.com/phzYrcKxs6E1m9xi_Wv1BdjjJhDMze_ethiJ3aHAA0U/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9rYXRp/bnVzYS5jb20vY2Ru/L3Nob3AvZmlsZXMv/S0FUSU4tQkFMQU5D/RS1TSElSVC1BVExB/TlRJQy1HUkVFTi0w/MV8yMDAweC5qcGc_/dj0xNzM4Nzk4OTY1" /> */}



        {/* {Movies.map((item, i) => {
          return <Card 
          title={item.title}  
          release={item.release}
          director={item.director}
          image={item.image}/>;
        })} */}

{/* <CompA data="this is data from component1"/> */}


      // </div>

// {/* <Conditional /> */}
// {/* <Props title="Lumbini city college" /> */}




    // </>
//   );
// }

// export default App;















// import './App.css';
// // import Props from './components/Props';
// import Card from './components/card';
// // import Conditional from './components/conditional';
// import Navbar from './components/Navbar';
// import Movies from '.data/movies';
// function App() {
//   // return(
//   {Movies.map((item,i) =>{
//     return <Card/>
  
//   }
// );
// }
// }

// export default App;

  //    <Navbar/>
  //    {<div className="app-container">  
//       <Card
//  title ="Avengers " director="Roshani" release="2003" image="https://m.media-amazon.com/images/I/91-UCbbhoiL.jpg">
//       </Card>
//         <Card  title ="Jawan" director="Roshani" release="2003" image="https://images.news18.com/ibnlive/uploads/2022/06/srk-1.jpg"></Card>
      
//         <Card  title ="Sikandar" director="Aasna and Dheeraj" release="2025" image="https://upload.wikimedia.org/wikipedia/en/4/4a/Sikandar_2025_film_poster.jpg">
//         </Card>
        
//         <Card  title ="Train to busan" director="Jimin" release="2020" image="https://variety.com/wp-content/uploads/2016/05/train-to-busan-2.jpg"/>


//         <Card title ="alice in boderland" director="Deepa" release="2025" image="https://resizing.flixster.com/Umubfp25u4Neqq2gSgyHUgEjfBY=/fit-in/705x460/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p18829068_b_h9_aa.jpg"/>

//         <Card title ="the ex morning" director="Deepa" release="2025" image="https://i1.sndcdn.com/artworks-NWOxLbXkgwMSyqng-VRbZmQ-t500x500.png"/>

//         <Card title ="Together" director="Deepa" release="2025" image="https://i1.sndcdn.com/artworks-000808913533-gcow4h-t1080x1080.jpg"/>

//         <Card title ="your name" director="Deepa" release="2025" image="https://upload.wikimedia.org/wikipedia/en/thumb/0/0b/Your_Name_poster.png/250px-Your_Name_poster.png"/>

//         <Card title ="jujutsu kaisen " director="Deepa" release="2025" image="https://upload.wikimedia.org/wikipedia/en/4/46/Jujutsu_kaisen.jpg"/>

// <Card title ="Black clover" director="Deepa" release="2025" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkVxhmqhrhLqIKdSzdjf0KWwh0sULG75lj0Q&s"/>

//  <Card title ="mr perfect " director="Deepa and Sandesh" release="2025" image="https://preview.redd.it/eiiyt22y6l691.jpg?width=1080&crop=smart&auto=webp&s=de16421843ffb65733b69020baa35982e6df18fa"/>

//   <Card title ="sanam teri kasam" director="Roshani and Mohan" release="2025" image="https://filminformation.com/wp-content/uploads/2025/02/sanam-teri-kasam-66ee9038390ae12cbe3991a4_1726911124514_aa-1.jpg"/>
//      </div> 
//      }
// {/* <Conditional /> */}
//       {/* <Props title="Lumbini city college"/> */}
// </>
//   );
// }

// export default App;
// import './App.css';
// import Card from './components/Card';
// import Conditional from './components/conditional';
// import Navbar from './components/Navbar';
// import Props from './components/Props';

// function App() {


//   return (
//     <>
//       <Navbar />
//       <div className='app-container'>


//         <Card Details="Sari" price="25000" Discount="2000" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6gm9Se-mFvOc53CXP-ydW9CvOlWXgK66FsA&s"></Card>
//         <Card Details="suits" price="3500" Discount="3300" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlR10Dp65A3ato23e9-q6LyaD34LdX4347AQ&s"/>
//         <Card Details="Bag" price="4500" Discount="3200" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMR5axhx8xycWPl7X4lAr80LCmVP7QE2Jomg&s" />
//         <Card Details="shocks" price="1500" Discount="1200" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKgKcaQj9kwnAeeOFFjnY8LsD9azjXlQtTuA&s" />
//         <Card Details="shoes" price="200" Discount="150" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoI0sj3y_KQqeRUaM0RMpuJv-fqlZnBESQAA&s" />
//         <Card Details="White shoes" price="2500" Discount="2000" image="https://m.media-amazon.com/images/I/717L3wBHjfL._UY300_.jpg" />
//         <Card Details="Chia seeds" price="25000" Discount="20000" image="https://sewapoint.com/image-categories/image-1733236707106-chia-seeds.jpg" />
//         <Card Details="iphone cover" price="5000" Discount="300" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5Gm1dIkYaUae6pP_i1RsDpoXTQf1CuaTZMw&s" />
//         <Card Details="LED tv" price="25000" Discount="22000" image="https://i5.walmartimages.com/seo/SAMSUNG-32-Class-N5300-Series-Full-HD-1080P-LED-Smart-Television-UN32N5300AFXZA_2b2943fd-73d6-4d7b-9c54-e22db0c660f1_4.e79d68ec3a718064170de6cbd82e6030.jpeg" />
//         <Card Details="PS5" price="25000" Discount="22000" image="https://cdn.mos.cms.futurecdn.net/HkdMToxijoHfz4JwUgfh3G.jpg" />
//         <Card Details="samsung s25" price="222500" Discount="222000" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4x7j6Yx2ZQN1QmjvY2_GsOh1S_PDJ8Qhh-w&s" />
//         <Card Details="Collage bag" price="2500" Discount="2200" image="https://imgs.search.brave.com/NQ5wfsfNAwJ1jHEEkHbwN0L4ePe61Lf1nGNz_tyUQ1I/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/ODFnVVEwK1JKb0wu/anBn" />
//         <Card Details="books" price="500" Discount="200" image="https://imgs.search.brave.com/E2ao1Wx8ks0S5LSlam-s_AEfOn7OntVjPVTywI7cpLY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zb2Np/YWxwcmludHN0dWRp/by5jb20vY2RuL3No/b3AvY29sbGVjdGlv/bnMvcGhvdG8tYm9v/ay1oZXJvLmpwZz92/PTE3NTI3ODM1Mjcm/d2lkdGg9NzUw" />
//         <Card Details="T-shirt" price="2000" Discount="1000" image="https://imgs.search.brave.com/AOfvzZ-3HiV22YDjX2paN9Fi68Nh76lYa0H0popnkZY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA2LzYyLzQ4LzY3/LzM2MF9GXzY2MjQ4/NjczNF8yb0xuWktm/QmtsQmw3SlQ5cTdv/Z29id21JdmJKM0ZO/Ry5qcGc" />
//         <Card Details="Phone screen" price="25000" Discount="20000" image="https://imgs.search.brave.com/bAa9DjeoBkIqGl2Tdbi-yOmbWMPwQMd49drGAQiv82E/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pNS53/YWxtYXJ0aW1hZ2Vz/LmNvbS9zZW8vb25u/LUNvcm5pbmctR2xh/c3MtU2NyZWVuLVBy/b3RlY3Rvci1mb3It/QXBwbGUtaVBob25l/LTExLWFuZC1pUGhv/bmUtWFJfMDUyZTgw/NzctZDk0MS00YzJl/LWEwNjAtZDZkZDc5/Zjc5NWE4LjYzMWIw/ZTNiZDMwNzU1NmFl/MzdkOTMxYmZlMDEx/NTZhLmpwZWc_b2Ru/SGVpZ2h0PTU4MCZv/ZG5XaWR0aD01ODAm/b2RuQmc9RkZGRkZG" />
//         <Card Details="Bag" price="2500" Discount="1000" image="https://imgs.search.brave.com/fDB2ycF0rFQb1O9TZn9HsV8t3s5FQk2XTywKIZt6uAE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9odHRw/Mi5tbHN0YXRpYy5j/b20vRF9RX05QXzJY/XzczMTU1My1NTEI4/Nzk0NTE5OTg2N18w/NzIwMjUtRS1ib2xz/YS1zYWNvbGEtc2hv/cHBpbmctYmFnLWdy/YW5kZS1hbGNhLXRp/cmFjb2xvLW9tYnJv/LWx1eG8ud2VicA" />
//         <Card Details="cycle" price="25000" Discount="20000" image="https://imgs.search.brave.com/oxCXfLmgBsI4m-21JWjYBGqz9gLtRx5kW5LsXMV2aCo/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly93d3cu/aGVyb2N5Y2xlcy5j/b20vZHcvaW1hZ2Uv/djIvQkdRSF9QUkQv/b24vZGVtYW5kd2Fy/ZS5zdGF0aWMvLS9T/aXRlcy1jeWNsZXMt/bWFzdGVyL2RlZmF1/bHQvZHcwMDcyNGYx/MC9Qcm9kdWN0cy9T/bGluZ3Nob3QvQkNT/TFMyNkJLR04wMDEv/TWVkaXVtJTIwKDEp/LnBuZz9zaD0xNjAm/c2ZybT1wbmc" />
//         <Card Details="earing" price="1500" Discount="1200" image="https://imgs.search.brave.com/2j9VGGnvGaQNk6YwIBJh8Lx6FsHR3bxlHb3u-bWEmm4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA3LzA0LzExLzI2/LzM2MF9GXzcwNDEx/MjYyOF9CUU9ZcXRt/SmRQTnBhRVFhcWpH/R1hCbmwwWXpTejl6/Qy5qcGc" />

//         <Card Details="bat" price="2500" Discount="2000" image="https://imgs.search.brave.com/bCr2Ig0OCydlMkxNpLOMhSIkpEkW1I0MquNFSzdul_c/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNTM1/OTg1ODQxL3Bob3Rv/L2NyaWNrZXQtYmF0/LWFuZC1iYWxsLmpw/Zz9zPTYxMng2MTIm/dz0wJms9MjAmYz1a/Z0Z5cXRjTDZUc1Fm/MW9rY1JtQ3pTdG15/bmlhbDBVMXB2Z1dw/NVVNRTdBPQ" />



//         <Card Details="shirt Cotton Sari" price="2500" Discount="2000" image="https://imgs.search.brave.com/phzYrcKxs6E1m9xi_Wv1BdjjJhDMze_ethiJ3aHAA0U/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9rYXRp/bnVzYS5jb20vY2Ru/L3Nob3AvZmlsZXMv/S0FUSU4tQkFMQU5D/RS1TSElSVC1BVExB/TlRJQy1HUkVFTi0w/MV8yMDAweC5qcGc_/dj0xNzM4Nzk4OTY1" />








//       </div>

//       // {/* <Conditional /> */}
//       // {/* <Props title="Lumbini city college" /> */}

// }

// export default App;

// import React from "react";
// import { useFormik } from "formik";
// import "./App.css";

// function App() {
//   const formik = useFormik({
//     initialValues: {
//       username: "",
//       password: "",
//       photo: null
//     },
//     onSubmit: (values) => {
//       console.log("Form data", values);
//       alert("Login submitted!");
//     }
//   });

//   const handlePhotoChange = (e) => {
//     formik.setFieldValue("photo", e.currentTarget.files[0]);
//   };

//   return (
//     <div className="container">
//       <form onSubmit={formik.handleSubmit} className="login-form">
//         <h2>Login</h2>

//         <div className="photo-upload">
//           <label htmlFor="photo">
//             {formik.values.photo ? (
//               <img
//                 src={URL.createObjectURL(formik.values.photo)}
//                 alt="preview"
//                 className="preview"
//               />
//             ) : (
//               <div className="placeholder">Upload Photo</div>
//             )}
//           </label>
//           <input
//             id="photo"
//             name="photo"
//             type="file"
//             accept="image/*"
//             onChange={handlePhotoChange}
//             style={{ display: "none" }}
//           />
//         </div>

//         <input
//           name="username"
//           placeholder="Username"
//           onChange={formik.handleChange}
//           value={formik.values.username}
//         />
//         <input
//           name="password"
//           type="password"
//           placeholder="Password"
//           onChange={formik.handleChange}
//           value={formik.values.password}
//         />
//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// }

// export default App;
