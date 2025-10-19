import FullImage from "@/components/FullImage";
import Slider from "@/components/Slider";
import { getAllProducts } from "../lib/datocms";

export const dynamic = "force-dynamic";

export default async function Home() {
    const products = await getAllProducts();
    return (
        <main>
            <FullImage
                url="/home-1.jpg"
                alt="Mike's Bikes Home Image One"
                priority
            />
            <Slider products={products} />
            <FullImage url="/home-2.jpg" alt="Mike's Bikes Home Image Two" />
        </main>
    );
}
