import CollectionLayout from "../components/CollectionLayout";
import ProductSection from "../components/ProductSection";
import { otherProducts } from "../components/AllProducts";

function OthersCollection() {
    return (
        <CollectionLayout
            title="Other's Collection"
            description="Discover everyday essentials and more."
        >
            <ProductSection
                title="Explore Other Products"
                description="Cute styles for loved ones."
                products={otherProducts}
                viewLink="/other"
            />
        </CollectionLayout>
    );
}

export default OthersCollection;
