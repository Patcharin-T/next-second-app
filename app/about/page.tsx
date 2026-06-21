import NavBarMain from "@/components/NavBarMain";
import Image from "next/image";

export default function Page() {
    return (
        <div>
            <NavBarMain/>
            <Image src="https://images.pexels.com/photos/29122139/pexels-photo-29122139.jpeg" alt="cc" width={150} height={150}/>
            <Image src="https://cdn-icons-png.flaticon.com/128/326/326338.png" alt="cc" width={150} height={150}/>
            About Page
            </div>
    );
}