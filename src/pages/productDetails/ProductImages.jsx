function ProductImages({ product }) {
  return (
    <div className="images-item">
      <div className="bg-img">
        <img id="big-img" src={product.images[0]} alt="ss" />
      </div>
      <div className="sm-img">
        {product.images.map((img, index) => {
          return (
            <img
              key={index}
              src={img}
              alt=""
              onClick={() => (document.getElementById("big-img").src = img)}
            />
          );
        })}
      </div>
    </div>
  );
}

export default ProductImages;
