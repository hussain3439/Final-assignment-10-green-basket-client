
const ProductDetailPage = async({params}:{params: Promise<{ id: string }>}) => {
    const productId = await params
    console.log(productId)
    return (
        <div>
            product Detail page
        </div>
    );
};

export default ProductDetailPage;