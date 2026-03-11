import { Link } from 'react-router-dom';
const NotFoundPage = () => {
    return(
        <>
        La Página no existe!!! debes volver!

       
<button>

    <Link to= "/"
                      className='nav-link border button'>
                      Volver a Home
                      </Link>
</button>
            
       
        </>
    )
}

export default NotFoundPage;