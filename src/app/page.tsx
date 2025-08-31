"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [prod, setProd] = useState([]);
  const url: string = "https://dummyjson.com/products";
  useEffect(() => {
    async function fetchProduct() {
      const response = await fetch(url);
      const data = await response.json();

      const { products } = data;
      setProd(products);
    }
    fetchProduct();
  },[]);

  return (
    <div>
      <div className="flex flex-wrap items-center content-center m-auto w-[1350px]">
        {prod.map((value, index) => {
          return (
            <>
              <Link href={`/${value.id}`}>
                <div
                  key={index}
                  className="flex flex-col items-center content-center bg-blue-100 m-2.5 p-2 w-[300] rounded-md  cursor-pointer"
                >
                  <div>
                    <Image
                      src={value.thumbnail}
                      alt={`${value.title} image`}
                      width={350}
                      height={350}
                      className="w-[200px]"
                    />
                  </div>
                  <div className="flex flex-col items-center content-center">
                    <div className="text-black font-sans w-60 text-center ">
                      {value.title}
                    </div>
                    <div className="text-black font-sans w-60 text-center ">
                      ${value.price}
                    </div>
                  </div>
                </div>
              </Link>
            </>
          );
        })}
      </div>
    </div>
  );
}
