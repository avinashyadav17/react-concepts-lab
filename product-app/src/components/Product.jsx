function Product({name, price, onIncrease, onDecrease, onReset}){

    return(
        <div style={{
            border:"2px solid gray",
            padding:"15px",
            width:"220px",
            textAlign:"center"
        }}>
            <h2>{name}</h2>
            <h3>Price: ${price}</h3>

            <button onClick={onIncrease}>+10</button>

            <button 
              onClick={onDecrease}
              style={{marginLeft:"5px"}}
            >
                -10
            </button>

            <button 
              onClick={onReset}
              style={{marginLeft:"5px"}}
            >
                Reset
            </button>
        </div>
    )
}

export default Product;
