import PDP from "@/components/PDP";
import { getProductBySlug } from "@/lib/datocms";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";

export default async function ProductPage({ params }) {
    const { product: productSlug } = await params;

    const product = await getProductBySlug(productSlug);

    if (!product) {
        notFound();
    }

    return (
        <main className="m-20">
            <Breadcrumbs product={product} />
            <PDP product={product} />
        </main>
    );
}
