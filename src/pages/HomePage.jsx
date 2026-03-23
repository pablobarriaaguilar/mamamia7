import Header from "../components/Header"
import CardPizza from "../components/CardPizza";
import pizzaBanner from "../assets/images/banner.jpg";
import { consultarApi } from "../pizzas";
import { useState, useEffect } from "react";


const HomePage = () => {
const [info, setInfo] = useState([])

const getData = async () => {
            const data = await consultarApi();
            setInfo(data); 
        };

useEffect(() =>{
    getData();
},[])
    return (
        <>

            <Header image={pizzaBanner} />
            <div className="container my-5">

                <div className="row g-4"> 

{info.map(el => (

  <div className="col-12 col-md-4" key={el.id}> 
      <CardPizza
            id={el.id}
          name={el.name}
          price={el.price}
          ingredients={el.ingredients}
          img={el.img}
          descripcion={el.desc}
          
      />
  </div>
))}

                </div>



            </div>



        </>
    )
}

export default HomePage;