import CollectionLayout from "../components/CollectionLayout";
import ProductSection from "../components/ProductSection";
import { menProducts } from "../components/AllProducts";

function MenCollection() {
    return (

        <CollectionLayout
            title="MEN's Collection"
            description="Discover timeless essentials and contemporary styles."
        >
            <ProductSection
                title="Explore Men's Fashion"
                description="Designed for everyday elegance."
                products={menProducts}
                viewLink="/men"
            />
        </CollectionLayout>
    )

}
export default MenCollection;