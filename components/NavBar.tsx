import Link from "next/link";
import Image from "next/image";

export default function NavBar() {
     return (
          <>
              <header>
                 <nav>
                    <Link href="/">
                      <Image src="/icons/logo.png" alt="logo" width={24} height={24} />
                      <p>Dev Event</p>
                    </Link>
                    <ul>
                      <Link href="/">Home</Link>
                      <Link href="/">Event</Link>
                      <Link href="/">Create Event</Link>
                    </ul>
                 </nav>
              </header>
          </>
     );
}