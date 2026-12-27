import CollectionLayout from "../components/CollectionLayout";
import ProductSection from "../components/ProductSection";
import { kidsProducts } from "../components/AllProducts";

function KidsCollection() {
    return (

        <CollectionLayout
            title="KID's Collection"
            description="Discover timeless essentials and contemporary styles."
        >
            <ProductSection
                title="Explore kid's Fashion"
                description="Designed for everyday elegance."
                products={kidsProducts}
                viewLink="/kid"
            />
        </CollectionLayout>
    )

}
export default KidsCollection;