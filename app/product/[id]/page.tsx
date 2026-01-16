 'use client';



import { useEffect, useState } from 'react';

import { useParams } from 'next/navigation';

import { api } from '@/lib/api';

import { Product } from '@/types/product';



export default function ProductDetailPage() {

  const { id } = useParams();

  const [product, setProduct] = useState<Product | null>(null);



  useEffect(() => {

    api.get(`/products/${id}`).then(res => setProduct(res.data));

  }, [id]);



  if (!product) return <p>Loading...</p>;



  return (

    <div style={{ padding: 20 }}>

      <h1>{product.name}</h1>

      <p>ราคา: {product.price}</p>

      <p>{product.description}</p>

    </div>

  );

}