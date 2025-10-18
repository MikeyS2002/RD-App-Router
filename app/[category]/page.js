import { getProductsByCategory } from "@/lib/datocms";
import { notFound } from "next/navigation";
import Category from "@/components/Category";

export default async function CategoryPage({ params }) {
    const { category: categorySlug } = await params;

    const category = await getProductsByCategory(categorySlug);

    if (!category) {
        notFound();
    }

    return (
        <main>
            <Category category={category} />
        </main>
    );
}
