"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useState } from "react";
import { useEffect } from "react";

function Page({ params }) {
  const { productId } = params;
  const [prod, setProd] = useState([]);

  const url: string = "https://dummyjson.com/products";
  useEffect(() => {
    async function fetchProduct() {
      const response = await fetch(url);
      const data = await response.json();

      const { products } = data;
      setProd(products);
      console.log(products);
    }
    fetchProduct();
  }, []);

  return (
    <div className=" m-auto w-[1350px]">
      <Link
        href="/"
        className="flex items-center justify-center w-[100px] text-blue-600 bg-white rounded-2xl font-bold font-sans p-[10px] text-black"
      >
        Home
      </Link>
      <div className="flex flex-wrap items-center content-center">
        {prod
          .filter((value) => value.id == productId)
          .map((value) => (
            <div key={value.id} className="flex">
              <div className="w-[400px] h-[100vh] flex items-center justify-center">
                {" "}
                <Image
                  className="bg-blue-100  rounded-2xl"
                  src={value.thumbnail}
                  alt={`${value.title} Image`}
                  width={200}
                  height={200}
                ></Image>
              </div>
              <div className="w-[600px] h-[100vh] flex flex-col items-start justify-center">
                <div className="font-sans text-white font-semibold text-3xl">
                  {value.title}
                </div>
                <div className="font-sans text-red-500 font-semibold text-3xl">
                  ${value.price}
                </div>
                <div className="font-sans text-white text-1xl">
                  {value.description}
                </div>
                <div className="font-sans text-white font-semibold ">
                  {value.rating}
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Page;
