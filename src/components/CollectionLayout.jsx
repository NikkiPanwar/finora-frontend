import ProductFilterSidebar from "./ProductFilterSidebar";
import "../global-css-file/CollectionLayout.css";


function CollectionLayout({title,description,children}) {


    return(

        <main className="collection-page">
            <div className="collection-heading">
                <p className="collection-breadcrumb">Home/Collection</p>
                <h1>{title}</h1>
                <p className="collection-description">{description}</p>
            </div>

            <div className="collection-content">
                <section className="collection-products">{children}</section>

                <ProductFilterSidebar/>
            </div>
        </main>
    );

}

export default CollectionLayout;

