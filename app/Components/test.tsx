"use client";

import { useEffect } from "react";

export default async function Test() {
  useEffect(() => {
    // fetch("https:/psondpo")
    //   .then((data) => console.log(data))
    //   .then()
    //   .catch();
  });
  const res = await fetch("https:/psondpo");
  const data = res.json

  return <>{data}</>;
}
