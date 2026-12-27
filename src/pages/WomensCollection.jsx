import CollectionLayout from "../components/CollectionLayout";
import ProductSection from "../components/ProductSection";
import { womenProducts } from "../components/AllProducts";

function WomenCollection() {
    return (

        <CollectionLayout
            title="WOMEN's Collection"
            description="Discover timeless essentials and contemporary styles."
        >
            <ProductSection
                title="Explore Women's Fashion"
                description="Designed for everyday elegance."
                products={womenProducts}
                viewLink="/women"
            />
        </CollectionLayout>
    )

}
export default WomenCollection;